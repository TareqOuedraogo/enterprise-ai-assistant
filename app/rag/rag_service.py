from langchain_community.document_loaders import TextLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_core.tools import tool
from app.config.settings import settings


VECTORSTORE_PATH = "data/vectorstore"
DOCUMENT_PATH = "data/politique_entreprise.txt"

_vectorstore = None


def get_vectorstore():
    global _vectorstore

    if _vectorstore is not None:
        return _vectorstore

    loader = TextLoader(DOCUMENT_PATH, encoding="utf-8")
    documents = loader.load()

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50,
    )
    chunks = splitter.split_documents(documents)

    embeddings = OpenAIEmbeddings(api_key=settings.openai_api_key)

    _vectorstore = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        persist_directory=VECTORSTORE_PATH,
    )

    return _vectorstore


@tool
def search_company_documents(query: str) -> str:
    """Recherche dans les documents internes de l'entreprise. Utilise cet outil pour toute question sur les politiques, procédures, avantages sociaux, congés, télétravail ou formation."""
    vectorstore = get_vectorstore()
    results = vectorstore.similarity_search(query, k=3)

    if not results:
        return "Aucune information trouvée dans les documents internes."

    context = "\n\n---\n\n".join([doc.page_content for doc in results])
    return f"Informations trouvées dans les documents internes :\n\n{context}"