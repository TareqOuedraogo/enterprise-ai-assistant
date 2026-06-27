from langchain_core.tools import tool
from datetime import datetime
from app.rag.rag_service import search_company_documents


@tool
def calculator(expression: str) -> str:
    """Calcule une expression mathématique. Utilise cet outil pour tout calcul."""
    try:
        result = eval(expression)
        return f"Résultat : {result}"
    except Exception as e:
        return f"Erreur de calcul : {str(e)}"


@tool
def get_current_datetime() -> str:
    """Retourne la date et l'heure actuelles. Utilise cet outil quand on te demande la date ou l'heure."""
    now = datetime.now()
    return now.strftime("Nous sommes le %d/%m/%Y à %H:%M")


tools = [calculator, get_current_datetime, search_company_documents]