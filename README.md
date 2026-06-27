# Enterprise AI Assistant

Assistant IA d'entreprise développé avec FastAPI, LangChain et OpenAI. Conçu pour répondre aux besoins des équipes internes : recherche documentaire, automatisation et support intelligent.

---

## Aperçu

Ce projet présente la conception d'un assistant IA d'entreprise combinant :

* un agent conversationnel avec mémoire de session
* un système de Tool Calling (outils en temps réel)
* un assistant basé sur RAG (Retrieval-Augmented Generation)
* une API REST professionnelle documentée

L'objectif est de fournir aux équipes internes un assistant intelligent capable de répondre à des questions, d'effectuer des calculs et de rechercher dans la documentation d'entreprise.

---

## Énoncé du problème

Les entreprises font face à des défis récurrents :

* les employés perdent du temps à chercher des informations dans des documents internes
* les réponses aux questions RH et techniques sont souvent incohérentes
* les chatbots classiques produisent des réponses peu fiables et sans source

Ce projet propose une approche basée sur les agents IA pour résoudre ces problématiques.

---

## Solution proposée

**Agent conversationnel**

* Mémoire de conversation par session utilisateur
* Historique de contexte injecté automatiquement
* Support multi-utilisateurs simultanés

**Tool Calling**

* Calculatrice avec résultat garanti
* Date et heure en temps réel
* Extensible à n'importe quel outil ou API externe

**Assistant basé sur RAG**

* Recherche sémantique dans les documents internes
* Génération de réponses basées sur des sources réelles
* Réduction des hallucinations des modèles de langage
* Chunking avec chevauchement pour préserver le contexte

---

## Compétences démontrées

* Développement d'agents IA avec LangChain
* Conception d'API REST avec FastAPI
* Retrieval-Augmented Generation (RAG)
* Tool Calling et orchestration d'outils
* Gestion de bases de données vectorielles (ChromaDB)
* Bonnes pratiques de développement Python (structure modulaire, configuration centralisée, variables d'environnement)

---

## Stack technique

* Python
* FastAPI + Uvicorn
* LangChain + LangChain-OpenAI
* OpenAI GPT-4.1
* ChromaDB
* OpenAI Embeddings
* Pydantic Settings

---

## Structure du projet

enterprise-ai-assistant/

├── app/

│   ├── api/

│   │   └── routes.py          # Endpoints FastAPI

│   ├── services/

│   │   └── openai_client.py   # Client OpenAI

│   ├── config/

│   │   ├── settings.py        # Configuration centralisée

│   │   └── prompts.py         # System prompt

│   ├── tools/

│   │   └── basic_tools.py     # Outils (calculatrice, date, RAG)

│   ├── rag/

│   │   └── rag_service.py     # Service RAG + ChromaDB

│   ├── memory/

│   │   └── memory.py          # Gestion mémoire de session

│   └── main.py                # Point d'entrée

├── data/

│   └── politique_entreprise.txt

├── tests/

├── docs/

├── .env.example

├── requirements.txt

└── README.md

---

## Installation

**1. Cloner le projet**
```bash
git clone https://github.com/TareqOuedraogo/enterprise-ai-assistant.git
cd enterprise-ai-assistant
```

**2. Créer l'environnement virtuel**
```bash
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**3. Installer les dépendances**
```bash
pip install -r requirements.txt
```

**4. Configurer les variables d'environnement**
```bash
cp .env.example .env
# Ajouter ta clé OpenAI dans .env
```

**5. Lancer le serveur**
```bash
uvicorn app.main:app --reload
```

**6. Accéder à la documentation**

http://127.0.0.1:8000/docs

---

## Utilisation

**Chat simple**
```bash
curl -X POST http://127.0.0.1:8000/api/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Bonjour, qui es-tu ?", "session_id": "user-001"}'
```

**Question sur les documents internes**
```bash
curl -X POST http://127.0.0.1:8000/api/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Combien de jours de vacances ai-je droit ?", "session_id": "user-001"}'
```

---

## Résultats

* Réponses contextuelles basées sur les documents internes réels
* Calculs exacts via outil dédié (zéro hallucination)
* Mémoire de session fonctionnelle par utilisateur
* API documentée et prête pour l'intégration

---

## Améliorations prévues

- [ ] Support PDF natif
- [ ] Authentification JWT
- [ ] Interface web (React)
- [ ] Déploiement Docker
- [ ] Pipeline CI/CD
- [ ] Tests unitaires
- [ ] Monitoring et logs

---

## Profil

Diplômé en Intelligence Artificielle (Collège La Cité, 2026) avec une approche orientée projets :

* expérience en NLP, vision par ordinateur et systèmes agents
* développement de solutions complètes de bout en bout
* intérêt particulier pour les agents IA et les applications concrètes en entreprise

Actuellement à la recherche d'opportunités en IA et automatisation intelligente.

---

## Contact

**Tareq Ouedraogo**
Email : tareqouedraogo2@gmail.com
LinkedIn : https://www.linkedin.com/in/tareq-ouedraogo-b9373b365/
GitHub : https://github.com/TareqOuedraogo