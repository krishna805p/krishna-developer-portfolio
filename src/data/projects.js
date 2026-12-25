export const PROJECTS = [
  {
    slug: 'docsensei',
    number: '01',
    title: 'DocSensei',
    shortTitle: 'DocSensei',
    category: 'AI & RAG',
    categoryLabel: 'AI · RAG · Document Intelligence',
    status: 'Live',
    tagline: 'AI-powered document question-answering application using Retrieval-Augmented Generation',
    description:
      'AI-powered document question-answering application using RAG, LangChain, Gemini and ChromaDB.',
    overview:
      'DocSensei is an AI-powered document question-answering application built on Retrieval-Augmented Generation (RAG). Users can upload PDF and DOCX documents, index their content locally in ChromaDB, and ask natural-language questions through a Streamlit interface. Instead of relying solely on a language model’s general training knowledge, DocSensei retrieves the most relevant chunks from the uploaded files and passes them as grounded context to Google Gemini so answers stay tied to the source material with page citations.',
    problemStatement:
      'Searching through long PDFs, lecture notes, manuals, and DOCX reports manually is slow and error-prone. Standard chat models also hallucinate or lack access to private, document-specific content when asked questions directly.',
    objectives: [
      'Allow users to upload and process PDF and DOCX documents locally through a clean web interface.',
      'Convert extracted text into searchable vector embeddings indexed in ChromaDB.',
      'Retrieve only the most relevant chunks for a given question to ground Gemini responses.',
      'Display clear source document and page citations alongside every generated answer.',
    ],
    whoBenefits:
      'Students reviewing lecture notes and research papers, researchers querying reference documents, and anyone who needs fast, cited answers from private PDF or DOCX files.',
    features: [
      {
        title: 'Document Upload',
        description:
          'Users upload one or more PDF or DOCX files from the sidebar. Uploaded files are saved locally in data/uploads before ingestion, with a sidebar reset option to clear files.',
        component: 'ui/sidebar.py · core/file_manager.py',
        status: 'Developed',
        technologies: ['Streamlit', 'Python'],
      },
      {
        title: 'Text Extraction',
        description:
          'Converts uploaded PDF and DOCX files into LangChain Document objects with page metadata preserved so citations can point back to the original source.',
        component: 'core/document_loader.py',
        status: 'Developed',
        technologies: ['PyMuPDF', 'docx2txt', 'LangChain'],
      },
      {
        title: 'Text Chunking',
        description:
          'Splits long documents into smaller, retrieval-friendly chunks so embedding vectors represent focused concepts instead of entire chapters.',
        component: 'core/text_splitter.py',
        status: 'Developed',
        technologies: ['LangChain Text Splitters'],
      },
      {
        title: 'Embedding Generation',
        description:
          'Transforms each document chunk into a dense numerical vector representation using Google Gemini embeddings (models/gemini-embedding-2).',
        component: 'core/embeddings.py',
        status: 'Developed',
        technologies: ['Google Gemini', 'LangChain Google GenAI'],
      },
      {
        title: 'Vector Storage',
        description:
          'Persists generated embeddings and their associated text chunks locally inside data/chroma_db, with a UI control to clear stale vector data when needed.',
        component: 'core/vector_store.py',
        status: 'Developed',
        technologies: ['ChromaDB', 'LangChain Chroma'],
      },
      {
        title: 'Semantic Retrieval',
        description:
          'When a user asks a question, ChromaDB performs similarity search against the indexed chunks to retrieve the most contextually relevant passages.',
        component: 'core/rag_chain.py',
        status: 'Developed',
        technologies: ['ChromaDB', 'LangChain'],
      },
      {
        title: 'Grounded Response Generation',
        description:
          'Passes the retrieved passages and user query to Google Gemini (gemini-2.5-flash), instructing the model to answer using only the retrieved document context.',
        component: 'core/rag_chain.py · ui/chat_view.py',
        status: 'Developed',
        technologies: ['Google Gemini', 'LangChain'],
      },
      {
        title: 'Source Citations',
        description:
          'Displays the document filename and page references behind each generated answer so users can verify responses directly against their uploaded material.',
        component: 'ui/chat_view.py',
        status: 'Developed',
        technologies: ['Streamlit', 'LangChain'],
      },
    ],
    workflowPipelines: [
      {
        label: 'Ingestion Pipeline',
        accent: '#9270FF',
        steps: [
          { title: 'Document Upload', detail: 'PDF/DOCX uploaded via Streamlit sidebar and saved to data/uploads.' },
          { title: 'Document Loading', detail: 'core/document_loader.py parses files into LangChain Document objects.' },
          { title: 'Text Extraction', detail: 'PyMuPDF and docx2txt extract clean text while retaining page metadata.' },
          { title: 'Text Splitting', detail: 'Long documents are divided into focused, retrieval-friendly chunks.' },
          { title: 'Gemini Embeddings', detail: 'Chunks are converted to vector embeddings via models/gemini-embedding-2.' },
          { title: 'ChromaDB Storage', detail: 'Embeddings and text chunks are persisted locally in data/chroma_db.' },
        ],
      },
      {
        label: 'Question-Answering Pipeline',
        accent: '#55C7FF',
        steps: [
          { title: 'User Question', detail: 'Natural-language query submitted through ui/chat_view.py.' },
          { title: 'Similarity Retrieval', detail: 'ChromaDB matches the query embedding to the top relevant chunks.' },
          { title: 'Relevant Context', detail: 'Retrieved passages are assembled into a grounded prompt.' },
          { title: 'Gemini Generation', detail: 'gemini-2.5-flash synthesizes an answer using only retrieved context.' },
          { title: 'Answer & Citations', detail: 'Streamlit renders the response with document and page references.' },
        ],
      },
    ],
    techStack: [
      {
        category: 'Programming Languages',
        items: [
          {
            name: 'Python',
            role: 'Core Application Language',
            usage: 'Implements document ingestion, chunking, embedding pipelines, retrieval chains, and Streamlit UI orchestration.',
            component: 'app.py · core/ · ui/',
          },
        ],
      },
      {
        category: 'Frontend & UI',
        items: [
          {
            name: 'Streamlit',
            role: 'Interactive Web Interface',
            usage: 'Provides sidebar file uploads, document processing controls, database reset buttons, and the Q&A chat interface.',
            component: 'app.py · ui/',
          },
        ],
      },
      {
        category: 'AI & LLM Orchestration',
        items: [
          {
            name: 'LangChain',
            role: 'RAG Application Framework',
            usage: 'Coordinates document loaders, text splitting, embedding integration, vector retrieval, and LLM prompt chains.',
            component: 'core/rag_chain.py · core/text_splitter.py',
          },
          {
            name: 'Google Gemini',
            role: 'Embeddings & Chat Model',
            usage: 'Generates vector embeddings (gemini-embedding-2) and synthesizes grounded answers (gemini-2.5-flash) from retrieved context.',
            component: 'core/embeddings.py · core/rag_chain.py',
          },
          {
            name: 'RAG Architecture',
            role: 'System Design Pattern',
            usage: 'Combines semantic vector retrieval with generative reasoning to reduce hallucinations on private documents.',
            component: 'core/',
          },
        ],
      },
      {
        category: 'Document Processing & Storage',
        items: [
          {
            name: 'ChromaDB',
            role: 'Local Vector Database',
            usage: 'Stores document embeddings and text chunks on disk and runs similarity search for user questions.',
            component: 'core/vector_store.py',
          },
          {
            name: 'PyMuPDF',
            role: 'PDF Text Extraction',
            usage: 'Extracts text and page metadata from uploaded PDF documents for indexing and citations.',
            component: 'core/document_loader.py',
          },
          {
            name: 'docx2txt',
            role: 'DOCX Text Extraction',
            usage: 'Extracts readable text content from Microsoft Word (.docx) files during document ingestion.',
            component: 'core/document_loader.py',
          },
        ],
      },
      {
        category: 'Configuration',
        items: [
          {
            name: 'python-dotenv',
            role: 'Environment Configuration',
            usage: 'Loads GEMINI_API_KEY, LLM_MODEL, and EMBEDDING_MODEL settings cleanly from a local .env file.',
            component: 'config/',
          },
        ],
      },
    ],
    implementationNotes: [
      {
        title: 'Modular Architecture',
        detail:
          'Code is separated into app.py (orchestration), core/ (loaders, splitter, embeddings, vector store, RAG chain), ui/ (sidebar, upload view, chat view), and config/ (centralized settings).',
      },
      {
        title: 'Grounded Context Prompting',
        detail:
          'Retrieved chunks are passed as explicit context to Gemini with instructions to rely strictly on the uploaded document material rather than unsupported general knowledge.',
      },
      {
        title: 'Local Data Lifecycle Controls',
        detail:
          'The sidebar includes explicit actions to clear uploaded files (data/uploads) and clear ChromaDB (data/chroma_db) so stale indexes can be reset cleanly.',
      },
    ],
    challenges: [
      {
        title: 'Keeping Ingestion & Retrieval Modular',
        detail:
          'Splitting loading, chunking, embedding, and ChromaDB persistence into dedicated core/ modules kept the Streamlit UI clean and easier to debug.',
      },
      {
        title: 'Preserving Verifiable Citations',
        detail:
          'Retaining source filenames and page numbers across text extraction and chunking ensures answers can point users back to the exact document context.',
      },
      {
        title: 'Handling Stale Vector Indexes',
        detail:
          'Local vector persistence can accumulate outdated chunks across test uploads, which motivated adding one-click Clear Vector Database and Clear Uploaded Files controls.',
      },
    ],
    technologies: ['Python', 'Streamlit', 'LangChain', 'Gemini', 'ChromaDB', 'PyMuPDF', 'docx2txt', 'RAG'],
    github: 'https://github.com/krishna805p/Docsensei',
    liveUrl: 'https://docsensei-krishna.streamlit.app/',
    theme: {
      accent: '#9270FF',
      secondary: '#6366F1',
      spotlight: 'rgba(146, 112, 255, 0.22)',
      badgeBg: 'rgba(146, 112, 255, 0.12)',
      badgeBorder: 'rgba(146, 112, 255, 0.3)',
      diagramType: 'rag',
    },
  },
  {
    slug: 'ai-food-navigator',
    number: '02',
    title: 'AI Food Navigator',
    shortTitle: 'AI Food Navigator',
    category: 'Machine Learning',
    categoryLabel: 'Machine Learning · Location-Based Recommendations',
    status: 'Open Source',
    tagline: 'Campus food discovery and recommendation web app using Leaflet maps, KNN, and Decision Trees',
    description:
      'Campus food discovery and recommendation application using location, maps, weather-based Decision Tree recommendations and KNN.',
    overview:
      'AI Food Navigator is a web application built to help students locate nearby campus food stalls and receive contextual food recommendations. It pairs a Flask backend and CSV dataset with interactive Leaflet.js mapping, K-Nearest Neighbours (KNN) distance-based stall discovery, and a Scikit-learn Decision Tree classifier that adapts food suggestions to current weather conditions.',
    problemStatement:
      'On a large campus, students often spend time figuring out which nearby food stalls are closest to their current location and what type of food or drink fits the current weather conditions.',
    objectives: [
      'Help students discover nearby food stalls based on their geographic location.',
      'Visualize stall locations and routes clearly on an interactive map.',
      'Suggest context-aware food categories based on weather conditions using a Decision Tree classifier.',
      'Identify the nearest stalls accurately using distance-based KNN lookup.',
    ],
    whoBenefits:
      'University students and campus visitors looking for nearby food options and quick weather-matched recommendations without switching between separate map and menu apps.',
    features: [
      {
        title: 'Nearby Food Discovery',
        description:
          'Uses the user’s geographic location and distance calculations against the campus CSV dataset to surface nearby food stalls.',
        component: 'app.py · dataset.csv',
        status: 'Developed',
        technologies: ['Python', 'Flask', 'Pandas'],
      },
      {
        title: 'Interactive Map',
        description:
          'Displays the user’s position and nearby campus food stalls using Leaflet.js location markers for intuitive spatial browsing.',
        component: 'templates/ · static/',
        status: 'Developed',
        technologies: ['Leaflet.js', 'JavaScript', 'HTML', 'CSS'],
      },
      {
        title: 'Route Visualization',
        description:
          'Shows the route from the user’s location directly to a selected food stall on the interactive map.',
        component: 'Leaflet.js Frontend',
        status: 'Developed',
        technologies: ['Leaflet.js', 'JavaScript'],
      },
      {
        title: 'Weather-Based Recommendations',
        description:
          'Matches food suggestions to weather context—for example, recommending cold drinks during hot weather and hot food during cold weather.',
        component: 'app.py',
        status: 'Developed',
        technologies: ['Python', 'Scikit-learn'],
      },
      {
        title: 'Decision Tree Classifier',
        description:
          'Uses an interpretable Scikit-learn Decision Tree model to classify weather-related input conditions into suitable food recommendations.',
        component: 'app.py',
        status: 'Developed',
        technologies: ['Scikit-learn', 'Decision Tree'],
      },
      {
        title: 'K-Nearest Neighbours (KNN)',
        description:
          'Computes location proximity to identify the nearest food stalls relative to the student’s current coordinates.',
        component: 'app.py',
        status: 'Developed',
        technologies: ['Scikit-learn', 'KNN'],
      },
    ],
    workflowPipelines: [
      {
        label: 'Location & Nearest-Stall Workflow',
        accent: '#55C7FF',
        steps: [
          { title: 'User Location', detail: 'Coordinates captured from the browser interface.' },
          { title: 'Nearby Stall Search', detail: 'Location request sent to the Flask backend.' },
          { title: 'CSV Dataset', detail: 'Food stall records loaded from dataset.csv via Pandas.' },
          { title: 'Distance & KNN', detail: 'KNN identifies the closest stalls using coordinate distance.' },
          { title: 'Interactive Map', detail: 'Leaflet.js renders markers and displays the route to a selected stall.' },
        ],
      },
      {
        label: 'Weather Recommendation Workflow',
        accent: '#9270FF',
        steps: [
          { title: 'Weather Information', detail: 'Current weather condition input gathered for the request.' },
          { title: 'Condition Processing', detail: 'Weather input formatted into model-ready features.' },
          { title: 'Decision Tree Classifier', detail: 'Scikit-learn Decision Tree predicts the matching food category.' },
          { title: 'Recommendation Display', detail: 'Suggested items (e.g., cold drinks or hot food) shown in the UI.' },
        ],
      },
    ],
    techStack: [
      {
        category: 'Programming Languages',
        items: [
          {
            name: 'Python',
            role: 'Backend & ML Language',
            usage: 'Powers the Flask server, dataset loading, KNN proximity logic, and Decision Tree classification.',
            component: 'app.py',
          },
          {
            name: 'JavaScript',
            role: 'Frontend Interactivity',
            usage: 'Handles map interactions, location updates, stall selection, and requests to Flask routes.',
            component: 'static/',
          },
        ],
      },
      {
        category: 'Backend & Web',
        items: [
          {
            name: 'Flask',
            role: 'Python Web Framework',
            usage: 'Handles backend routing, serves templates, processes location/weather inputs, and returns recommendations.',
            component: 'app.py',
          },
          {
            name: 'HTML & CSS',
            role: 'Frontend Structure & Styling',
            usage: 'Structures the application pages and styles the responsive layout around the interactive map.',
            component: 'templates/ · static/',
          },
          {
            name: 'Leaflet.js',
            role: 'Interactive Mapping Library',
            usage: 'Displays nearby campus food stalls with markers and renders routes to selected stalls.',
            component: 'static/',
          },
        ],
      },
      {
        category: 'Machine Learning & Data',
        items: [
          {
            name: 'Scikit-learn',
            role: 'ML Toolkit',
            usage: 'Provides the Decision Tree Classifier and KNN algorithm used for recommendations and stall lookup.',
            component: 'app.py',
          },
          {
            name: 'Decision Tree Classifier',
            role: 'Weather Recommendation Model',
            usage: 'Maps weather conditions to appropriate food categories (hot weather → cold drinks, cold weather → hot food).',
            component: 'app.py',
          },
          {
            name: 'K-Nearest Neighbours (KNN)',
            role: 'Proximity Search Algorithm',
            usage: 'Finds the nearest campus food stalls based on geographic distance.',
            component: 'app.py',
          },
          {
            name: 'Pandas / CSV Dataset',
            role: 'Structured Data Handling',
            usage: 'Reads and filters food stall records and attributes stored in dataset.csv.',
            component: 'dataset.csv · app.py',
          },
        ],
      },
      {
        category: 'Server & Tooling',
        items: [
          {
            name: 'flask-cors & requests',
            role: 'HTTP & Cross-Origin Support',
            usage: 'Supports cross-origin frontend/backend requests and outbound HTTP calls in Python.',
            component: 'requirements.txt',
          },
          {
            name: 'Gunicorn',
            role: 'WSGI Server',
            usage: 'Included in requirements.txt for production-style serving of the Flask application.',
            component: 'requirements.txt',
          },
        ],
      },
    ],
    implementationNotes: [
      {
        title: 'Dual Contextual Signals',
        detail:
          'Separates spatial discovery (KNN over stall coordinates) from contextual preference prediction (Decision Tree over weather conditions) so each algorithm handles a clear task.',
      },
      {
        title: 'Lightweight CSV Persistence',
        detail:
          'Uses a structured dataset.csv file loaded via Pandas, keeping the campus stall catalog straightforward to inspect, update, and run locally without database setup.',
      },
      {
        title: 'No Fabricated Deployment Link',
        detail:
          'A live hosted URL is not currently published for this project, so the Go to Website button is intentionally hidden while the full GitHub source remains accessible.',
      },
    ],
    challenges: [
      {
        title: 'Combining Map UX with ML Logic',
        detail:
          'Synchronizing browser geolocation, Leaflet.js markers, and route display with backend KNN and Decision Tree responses required clear data contracts between Flask and JavaScript.',
      },
      {
        title: 'Keeping Recommendations Interpretable',
        detail:
          'Choosing a Decision Tree Classifier made weather-based recommendations transparent and easy to trace directly to intuitive conditions.',
      },
    ],
    technologies: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'Decision Tree', 'KNN', 'Leaflet.js', 'JavaScript'],
    github: 'https://github.com/krishna805p/Campus_Food_Navigator',
    liveUrl: null,
    theme: {
      accent: '#55C7FF',
      secondary: '#38BDF8',
      spotlight: 'rgba(85, 199, 255, 0.20)',
      badgeBg: 'rgba(85, 199, 255, 0.12)',
      badgeBorder: 'rgba(85, 199, 255, 0.3)',
      diagramType: 'tree',
    },
  },
  {
    slug: 'cybercrime-detection-system',
    number: '03',
    title: 'AI Cybercrime Detection System (ThreatLens AI)',
    shortTitle: 'ThreatLens AI',
    category: 'Security & APIs',
    categoryLabel: 'AI Security · Threat Detection',
    status: 'Live',
    tagline: 'Multi-source cybersecurity detection system for emails, URLs, and SMS messages',
    description:
      'Multi-source cybersecurity application that analyzes URLs, emails and SMS messages using machine learning and risk-based detection.',
    overview:
      'ThreatLens AI is a multi-source AI-based cybersecurity detection system designed to analyze suspicious digital communications across three channels: email content, URLs, and SMS messages. It combines trained machine-learning classifiers (models/detector.pkl), engineered URL structure features, and rule-based risk signals to classify each input as Safe or Threat while outputting threat probability, risk level, and interpretable explanations for why an item was flagged.',
    problemStatement:
      'Phishing and scam attempts frequently arrive across multiple channels—suspicious emails, obfuscated links, and urgent SMS messages. Reviewing each input manually lacks consistent risk scoring and transparent explanations.',
    objectives: [
      'Unify email, URL, and SMS threat screening into one multi-source detection pipeline.',
      'Combine machine-learning classifiers with rule-based risk signals for clearer verdicts.',
      'Provide threat probability, risk level, and human-readable explanations for every prediction.',
      'Support both single-input screening and batch CSV analysis through a dashboard.',
    ],
    whoBenefits:
      'Students, security learners, and everyday users who want a transparent early-screening tool for suspicious emails, URLs, and SMS messages.',
    features: [
      {
        title: 'Email Threat Detection',
        description:
          'Classifies email content using a model trained on phishing and ham email datasets, returning Safe/Threat predictions with probability estimates.',
        component: 'nlp_detector.py · predictor.py',
        status: 'Developed',
        technologies: ['Python', 'Scikit-learn', 'NLP'],
      },
      {
        title: 'URL Threat Detection',
        description:
          'Parses URLs (including domain components via tldextract) and extracts engineered URL structure features to detect suspicious link patterns.',
        component: 'feature_extraction.py · predictor.py',
        status: 'Developed',
        technologies: ['Python', 'tldextract', 'Scikit-learn'],
      },
      {
        title: 'SMS Threat Detection',
        description:
          'Analyzes SMS message text trained on bundled sample SMS fraud data to identify urgent, deceptive, or OTP-solicitation threats.',
        component: 'nlp_engine.py · predictor.py',
        status: 'Developed',
        technologies: ['Python', 'Scikit-learn'],
      },
      {
        title: 'Threat Scoring & Risk Levels',
        description:
          'Combines ML prediction probabilities with rule-based risk signals to produce an overall risk score and clear risk level classification.',
        component: 'scoring_engine.py · rule_engine.py',
        status: 'Developed',
        technologies: ['Python', 'XGBoost', 'Scikit-learn'],
      },
      {
        title: 'Explanation System',
        description:
          'Surfaces interpretable reasons explaining why an email, URL, or SMS was flagged so users understand the risk rather than seeing only a binary label.',
        component: 'dashboard.py · rule_engine.py',
        status: 'Developed',
        technologies: ['Streamlit', 'Python'],
      },
      {
        title: 'Batch CSV Analysis',
        description:
          'Processes multiple records from an uploaded CSV containing source and content columns for project demonstrations and bulk screening.',
        component: 'app.py · dashboard.py',
        status: 'Developed',
        technologies: ['Pandas', 'Streamlit'],
      },
      {
        title: 'Streamlit Monitoring Dashboard',
        description:
          'Main interactive dashboard supporting single-input checks, batch CSV uploads, Plotly visualizations, and scan explanation panels.',
        component: 'app.py · main.py · dashboard.py',
        status: 'Developed',
        technologies: ['Streamlit', 'Plotly'],
      },
      {
        title: 'FastAPI Backend Service',
        description:
          'Separate FastAPI API entry point (backend_api.py) provided for programmatic access alongside the Streamlit dashboard.',
        component: 'backend_api.py',
        status: 'Developed',
        technologies: ['FastAPI', 'Uvicorn'],
      },
      {
        title: 'Browser Extension & Clipboard Agent',
        description:
          'Companion chrome_extension/ and local Windows protection_agent/ (pystray, pyperclip, plyer, win10toast) extend screening to browser and clipboard workflows.',
        component: 'chrome_extension/ · protection_agent/',
        status: 'Developed',
        technologies: ['JavaScript', 'Python', 'pyperclip'],
      },
    ],
    workflowPipelines: [
      {
        label: 'Core Detection Pipeline',
        accent: '#818CF8',
        steps: [
          { title: 'Input Sources', detail: 'Email text, URLs, SMS messages, or CSV batch uploads (source,content).' },
          { title: 'Input Processing', detail: 'Normalization, cleaning, source identification, and URL feature extraction.' },
          { title: 'Detection Engines', detail: 'Email, URL, and SMS ML classifiers combined with rule_engine.py risk signals.' },
          { title: 'Threat Analysis', detail: 'Safe / Threat class, threat probability, risk level, and explanations.' },
          { title: 'Streamlit Dashboard', detail: 'Interactive results, Plotly visuals, and explanation panel.' },
        ],
      },
      {
        label: 'Related Integrations & Optional Modules',
        accent: '#55C7FF',
        steps: [
          { title: 'FastAPI Backend', detail: 'Optional local API entry point (backend_api.py) with shared dependencies.' },
          { title: 'Browser Extension', detail: 'Standalone chrome_extension/ integration for browser-side workflows.' },
          { title: 'Windows Clipboard Agent', detail: 'Separate local protection_agent/ using requirements-agent.txt.' },
          { title: 'Optional External APIs', detail: 'Configurable VirusTotal, Google Safe Browsing, Gemini assistant, and local Gmail OAuth (disabled unless keys are set).' },
        ],
      },
    ],
    techStack: [
      {
        category: 'Core Language & Data',
        items: [
          {
            name: 'Python',
            role: 'Core Implementation Language',
            usage: 'Implements preprocessing, feature extraction, ML inference, scoring rules, Streamlit UI, FastAPI backend, and local agent.',
            component: 'app.py · predictor.py · backend_api.py',
          },
          {
            name: 'Pandas & NumPy',
            role: 'Data & CSV Processing',
            usage: 'Handles batch CSV uploads, tabular feature matrices, and numeric scoring operations.',
            component: 'feature_extraction.py · dashboard.py',
          },
        ],
      },
      {
        category: 'Machine Learning & Detection',
        items: [
          {
            name: 'Scikit-learn & XGBoost',
            role: 'Classification Models',
            usage: 'Powers the trained multi-source detection pipeline saved in models/detector.pkl.',
            component: 'models/detector.pkl · model_training.py',
          },
          {
            name: 'Feature Engineering & tldextract',
            role: 'URL Structure Analysis',
            usage: 'Extracts domain, subdomain, and lexical structure indicators from suspicious URLs.',
            component: 'feature_extraction.py',
          },
          {
            name: 'NLP & Rule Engine',
            role: 'Text Analysis & Risk Signals',
            usage: 'Analyzes email/SMS text alongside interpretable rule-based risk signals.',
            component: 'nlp_detector.py · rule_engine.py · scoring_engine.py',
          },
        ],
      },
      {
        category: 'Interface & Backend API',
        items: [
          {
            name: 'Streamlit & Plotly',
            role: 'Monitoring Dashboard',
            usage: 'Provides single-input analysis, batch CSV uploads, charts, and explanation panels.',
            component: 'app.py · dashboard.py',
          },
          {
            name: 'FastAPI & Uvicorn',
            role: 'API Backend Service',
            usage: 'Provides an optional HTTP API layer decoupled from Streamlit Community Cloud.',
            component: 'backend_api.py',
          },
        ],
      },
      {
        category: 'Companion & Optional Integrations',
        items: [
          {
            name: 'Chrome Extension',
            role: 'Browser Integration',
            usage: 'Companion extension directory supporting browser-related security workflows.',
            component: 'chrome_extension/',
          },
          {
            name: 'Windows Clipboard Agent',
            role: 'Local Protection Agent',
            usage: 'Separate local agent using pyperclip, pystray, plyer, and win10toast (isolated in requirements-agent.txt).',
            component: 'protection_agent/',
          },
          {
            name: 'Optional APIs (Env-Configured)',
            role: 'Safe Browsing, VirusTotal, Gemini & Gmail',
            usage: 'Optional integrations configured via .env / Secrets—only active when API credentials or local OAuth tokens are provided.',
            component: 'api_checker.py · gemini_assistant.py · integrations/',
          },
        ],
      },
    ],
    implementationNotes: [
      {
        title: 'Separated Deployment Dependencies',
        detail:
          'Windows desktop dependencies (pystray, win10toast, pyperclip) live in requirements-agent.txt so the Streamlit Community Cloud dashboard deploys cleanly with root requirements.txt.',
      },
      {
        title: 'Trusted-Domain Configuration',
        detail:
          'Uses an editable config/trusted_domains.csv allowlist alongside ML scoring and rule signals to help reduce false positives on known domains.',
      },
      {
        title: 'Optional Integrations Kept Honest',
        detail:
          'VirusTotal, Google Safe Browsing, Gemini AI Assistant, and local read-only Gmail OAuth are optional and require explicit credentials—they are never assumed active without configuration.',
      },
    ],
    challenges: [
      {
        title: 'Module Compatibility for Saved Models',
        detail:
          'Root prediction modules are intentionally retained at the top level because the serialized detector.pkl references those module names when unpickling.',
      },
      {
        title: 'Isolating Cloud vs Local Dependencies',
        detail:
          'Keeping the FastAPI service and Windows clipboard agent decoupled from the main Streamlit dashboard prevented OS-specific packages from breaking cloud deployment.',
      },
      {
        title: 'Interpretable Risk Explanations',
        detail:
          'Combining ML probabilities with explicit rule-based signals helped translate raw model scores into clear reasons inside the dashboard.',
      },
    ],
    technologies: ['Python', 'FastAPI', 'Scikit-learn', 'XGBoost', 'Streamlit', 'Plotly', 'Browser Extension', 'NLP'],
    github: 'https://github.com/krishna805p/AI-Cybercrime-Detection-System',
    liveUrl: 'https://threatlens-ai-ten.vercel.app/dashboard',
    theme: {
      accent: '#818CF8',
      secondary: '#55C7FF',
      spotlight: 'rgba(129, 140, 248, 0.22)',
      badgeBg: 'rgba(129, 140, 248, 0.12)',
      badgeBorder: 'rgba(129, 140, 248, 0.3)',
      diagramType: 'security',
    },
  },
  {
    slug: 'smart-attendance-system',
    number: '04',
    title: 'Smart Attendance System',
    shortTitle: 'Smart Attendance',
    category: 'Computer Vision',
    categoryLabel: 'Computer Vision · AI · Full-Stack Development',
    status: 'In Progress',
    tagline: 'Geofenced student & teacher attendance platform with face recognition in development',
    description:
      'A smart attendance management system designed to combine face recognition and location verification for student attendance.',
    overview:
      'Smart Attendance System is an ongoing full-stack and computer-vision project designed to pair location verification with automated identity checks for campus attendance. The foundational platform—separate student and teacher frontends, FastAPI backend APIs, MySQL schema, password hashing, and LPU Block 33 geofence configuration (150-metre radius)—is developed, while the end-to-end webcam face-recognition pipeline (RetinaFace + MobileFaceNet) is actively in progress and classroom-background verification is planned.',
    problemStatement:
      'Traditional manual roll calls consume class time and are vulnerable to proxy attendance. Combining location-based geofencing with face verification aims to make attendance faster and more trustworthy.',
    objectives: [
      'Provide dedicated, authenticated portals for students and teachers backed by FastAPI and MySQL.',
      'Enforce campus-zone presence using a configured 150-metre geofence around LPU Block 33.',
      'Develop a lightweight webcam face-recognition pipeline using RetinaFace and MobileFaceNet.',
      'Explore classroom-background verification as an additional planned validation signal.',
    ],
    whoBenefits:
      'Faculty managing classroom attendance monitoring and students tracking their own attendance records across subjects.',
    features: [
      {
        title: 'Student Authentication',
        description:
          'Student login backed by FastAPI and MySQL students table with hashed password storage (argon2-cffi).',
        component: 'index.html · login.js · Backend/main.py',
        status: 'Developed',
        technologies: ['FastAPI', 'MySQL', 'argon2-cffi'],
      },
      {
        title: 'Teacher Authentication',
        description:
          'Separate teacher login authenticating against the dedicated teachers table with PBKDF2-SHA256 encoded password support.',
        component: 'Teacher_Frontend/ · Backend/main.py',
        status: 'Developed',
        technologies: ['FastAPI', 'MySQL'],
      },
      {
        title: 'Student Dashboard',
        description:
          'Web interface displaying student profile details and attendance history fetched from backend APIs.',
        component: 'Student_Frontend/',
        status: 'Developed',
        technologies: ['HTML', 'CSS', 'JavaScript'],
      },
      {
        title: 'Teacher Monitoring Dashboard',
        description:
          'Interface for viewing student lists and monitoring attendance records backed by indexed date and status columns in MySQL.',
        component: 'Teacher_Frontend/',
        status: 'Developed',
        technologies: ['HTML', 'CSS', 'JavaScript', 'FastAPI'],
      },
      {
        title: 'MySQL Database Management',
        description:
          'Normalized MySQL 8.x schema (schema.sql, aiven_schema.sql) with students, teachers, and attendance tables plus a unique per-student-per-day constraint and face embedding migration.',
        component: 'schema.sql · Backend/database.py · migrations/',
        status: 'Developed',
        technologies: ['MySQL', 'mysql-connector-python'],
      },
      {
        title: 'Location Verification & Geofencing',
        description:
          'Geolocation validation configured for LPU Block 33 with a 150-metre attendance zone radius; latitude and longitude are stored with each attendance record.',
        component: 'Student_Frontend/ · Backend/main.py',
        status: 'Developed',
        technologies: ['Geolocation', 'JavaScript', 'FastAPI'],
      },
      {
        title: 'Webcam Face Recognition (RetinaFace + MobileFaceNet)',
        description:
          'Modular face_system/ scaffolding using OpenCV and ONNX Runtime for face detection (RetinaFace) and lightweight embedding extraction/matching (MobileFaceNet). End-to-end validation is still underway.',
        component: 'Backend/face_system/',
        status: 'In Progress',
        technologies: ['RetinaFace', 'MobileFaceNet', 'ONNX Runtime', 'OpenCV'],
      },
      {
        title: 'Classroom Background Verification',
        description:
          'Planned additional verification signal intended to confirm the captured scene matches the classroom environment.',
        component: 'Planned Verification Module',
        status: 'Planned',
        technologies: ['Computer Vision'],
      },
      {
        title: 'Automated Attendance Workflow',
        description:
          'Connecting live webcam verification, geofence checks, and automatic MySQL attendance marking into one seamless flow.',
        component: 'Backend/main.py · Backend/face_system/',
        status: 'In Progress',
        technologies: ['FastAPI', 'MySQL', 'ONNX Runtime'],
      },
    ],
    workflowPipelines: [
      {
        label: 'Student Attendance Flow (Current + In Progress)',
        accent: '#38BDF8',
        steps: [
          { title: 'Student Frontend', detail: 'Login, profile view, attendance history, webcam & location access.' },
          { title: 'FastAPI Backend', detail: 'Authentication, student profile APIs, and attendance endpoints.' },
          { title: 'Geofence Validation', detail: 'Checks student coordinates against the 150m LPU Block 33 zone (Developed).' },
          { title: 'Face Detection & Matching', detail: 'RetinaFace detection & MobileFaceNet matching (In Progress).' },
          { title: 'Background Verification', detail: 'Classroom environment verification (Planned).' },
          { title: 'MySQL Database', detail: 'Records validated status (Present/Absent/Late) in attendance table.' },
        ],
      },
      {
        label: 'Teacher Monitoring Flow',
        accent: '#9270FF',
        steps: [
          { title: 'Teacher Frontend', detail: 'Dedicated faculty login and monitoring portal.' },
          { title: 'FastAPI Backend', detail: 'Role-separated authentication and attendance query APIs.' },
          { title: 'Attendance Records', detail: 'Indexed lookups by student_id, date, and status in MySQL.' },
          { title: 'Monitoring Dashboard', detail: 'Faculty reviews student attendance statuses and history.' },
        ],
      },
    ],
    techStack: [
      {
        category: 'Backend & Security',
        items: [
          {
            name: 'Python',
            role: 'Backend & CV Language',
            usage: 'Implements the FastAPI server, MySQL connector layer, and face_system/ computer-vision modules.',
            component: 'Backend/',
          },
          {
            name: 'FastAPI & Uvicorn',
            role: 'REST API Framework',
            usage: 'Exposes student/teacher login, profile, and attendance endpoints with multipart upload support.',
            component: 'Backend/main.py',
          },
          {
            name: 'argon2-cffi & cryptography',
            role: 'Credential Security',
            usage: 'Provides password hashing and cryptographic primitives for authentication flows.',
            component: 'requirements.txt · Backend/',
          },
        ],
      },
      {
        category: 'Database & Persistence',
        items: [
          {
            name: 'MySQL 8.x',
            role: 'Relational Database',
            usage: 'Stores students, teachers, and attendance tables with foreign keys, date/status indexes, and a one-record-per-day constraint.',
            component: 'schema.sql · aiven_schema.sql · Backend/database.py',
          },
          {
            name: '001_student_face_embeddings.sql',
            role: 'Embedding Storage Migration',
            usage: 'Schema migration prepared to persist student face embedding vectors for future matching.',
            component: 'Backend/migrations/',
          },
        ],
      },
      {
        category: 'Frontend Interfaces',
        items: [
          {
            name: 'HTML, CSS & JavaScript',
            role: 'Student & Teacher Portals',
            usage: 'Builds the root login screen, Student_Frontend/, and Teacher_Frontend/ connected to FastAPI via runtime-config.js.',
            component: 'index.html · Student_Frontend/ · Teacher_Frontend/',
          },
          {
            name: 'Geolocation & Geofencing',
            role: 'Location Verification',
            usage: 'Validates browser coordinates against the configured LPU Block 33 zone (150-metre radius).',
            component: 'Student_Frontend/ · Backend/main.py',
          },
        ],
      },
      {
        category: 'Computer Vision (In Progress)',
        items: [
          {
            name: 'RetinaFace',
            role: 'Face Detection (In Progress)',
            usage: 'Selected to detect and locate faces from laptop webcam frames before recognition.',
            component: 'Backend/face_system/detector.py',
          },
          {
            name: 'MobileFaceNet',
            role: 'Face Matching (In Progress)',
            usage: 'Selected as a lightweight face-embedding model for identity matching against enrolled vectors.',
            component: 'Backend/face_system/recognizer.py',
          },
          {
            name: 'OpenCV & ONNX Runtime',
            role: 'Vision & Inference Runtime',
            usage: 'Included in requirements.txt (opencv-python-headless, onnxruntime) to process frames and execute models.',
            component: 'requirements.txt · Backend/face_system/',
          },
        ],
      },
    ],
    implementationNotes: [
      {
        title: 'Strict Role Separation in Schema',
        detail:
          'students and teachers live in separate MySQL tables so authentication flows, roles, and access checks remain cleanly isolated.',
      },
      {
        title: 'Duplicate-Attendance Prevention',
        detail:
          'The attendance table enforces UNIQUE (student_id, date) alongside indexes on student_id, date, and status for reliable daily records and fast teacher queries.',
      },
      {
        title: 'Honest Development Status',
        detail:
          'The backend, database connectivity, core APIs, geofence config, and frontends are developed. The full camera-based face-matching pipeline and classroom-background verification are NOT yet production-ready.',
      },
    ],
    challenges: [
      {
        title: 'Building Reliable Verification Foundations',
        detail:
          'Ensuring the database schema, password hashing, and FastAPI contracts are stable before wiring live camera recognition prevents fragile end-to-end coupling.',
      },
      {
        title: 'Evaluating Lightweight Vision Models',
        detail:
          'Choosing RetinaFace and MobileFaceNet with ONNX Runtime aims to balance recognition accuracy with practical CPU inference speed; evaluation scripts exist in Backend/face_system/ for ongoing testing.',
      },
    ],
    technologies: [
      'Python',
      'FastAPI',
      'MySQL',
      'HTML',
      'CSS',
      'JavaScript',
      'RetinaFace',
      'MobileFaceNet',
      'Geolocation',
    ],
    github: 'https://github.com/krishna805p/Smart-Attendance',
    liveUrl: 'https://smart-attendance-frontend-mu-two.vercel.app/',
    theme: {
      accent: '#38BDF8',
      secondary: '#55C7FF',
      spotlight: 'rgba(56, 189, 248, 0.22)',
      badgeBg: 'rgba(56, 189, 248, 0.12)',
      badgeBorder: 'rgba(56, 189, 248, 0.35)',
      diagramType: 'vision',
    },
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI & RAG',
  'Machine Learning',
  'Security & APIs',
  'Computer Vision',
];
