export const projects =[
  {
    slug: 'ngoconnect',
    title: 'NGOConnect — NGO discovery & recommendation platform',
    summary: 'An end-to-end platform that scrapes, structures, and surfaces 1,685+ NGO profiles across Maharashtra through a content-based recommendation engine.',
    cover: '/images/ngo-connect.png',
    coverAlt: 'NGOConnect application screenshot',
    tech: ['Python', 'Flask', 'MySQL (TiDB Cloud)', 'Scikit-learn', 'BeautifulSoup', 'TF-IDF'],
    category: 'ml-data',
    github: 'https://github.com/HarshPal2022/ngo-resource-finder',
    demo: 'https://ngoconnect-ai.onrender.com',
    featured: true,
    order: 2,
    description: [
      "NGOConnect started as a way to make it easier to discover NGOs across Maharashtra by mission and focus area, rather than relying on scattered directory listings. The project covers the full pipeline: data collection, cleaning, a recommendation engine, and a deployed API.",
      "The scraping layer uses a two-stage pipeline built with Requests and BeautifulSoup, with custom parsing logic that extracts and standardizes fields like contact details, mission statements, and purpose from semi-structured webpages across 36 districts. That structured data feeds a TF-IDF and cosine-similarity based recommendation engine, which matches user search queries to relevant NGOs by mission and purpose.",
      "On the backend, a Flask REST API exposes keyword search, district filtering, pagination, and AI-powered recommendations, backed by a cloud-hosted TiDB database over a secure TLS connection. The full application is deployed on Render."
    ],
    features: [
      'Two-stage scraping pipeline collecting 1,685+ NGO profiles across 36 districts of Maharashtra',
      'Custom parsing logic standardizing 11 structured fields (contact, mission, purpose) from semi-structured pages',
      'Content-based recommendation engine using TF-IDF vectorization and cosine similarity',
      'Flask REST API supporting keyword search, district filtering, pagination, and AI-powered recommendations',
      'Cloud-hosted TiDB database with secure TLS connectivity'
    ],
    challenges: [
      'NGO listing pages had inconsistent, semi-structured layouts, which made a single universal parser unreliable — required custom extraction logic per field to standardize data cleanly.',
      'Balancing recommendation relevance against sparse or incomplete mission/purpose text for smaller NGOs.'
    ],
    learnings: [
      'How to design a scraping and cleaning pipeline that scales to thousands of records with minimal code changes.',
      'Practical experience turning unstructured text into a usable similarity-search feature with TF-IDF and cosine similarity.'
    ]
  },
  {
    slug: 'ml-data-pipeline',
    title: 'Machine learning data pipeline',
    summary: 'An end-to-end ML pipeline on a student performance dataset — cleaning, feature engineering, and a cross-validated Random Forest model.',
    cover: '/images/stud-performance.png',
    coverAlt: 'Student performance machine learning project screenshot',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    category: 'ml-data',
    featured: true,
    order: 3,
    description: [
      "This project builds a complete pipeline around a student performance dataset — 1,000 records across 8 features — covering cleaning, transformation, and feature engineering ahead of model training.",
      "Exploratory data analysis was used to identify trends and handle outliers, and the resulting engineered features improved downstream model performance. A Random Forest model was trained and validated using 5-fold cross-validation, reaching 83% accuracy on held-out data, with the top predictive features identified and reported."
    ],
    features: [
      'End-to-end pipeline on a 1,000-record, 8-feature student performance dataset',
      'Exploratory data analysis to identify trends and handle outliers',
      'Engineered features that measurably improved model performance',
      'Random Forest model trained and validated with 5-fold cross-validation, reaching 83% on held-out data',
      'Identified and reported the top predictive features'
    ],
    challenges: [
      'Choosing which engineered features actually improved held-out performance rather than just fitting noise in cross-validation.'
    ],
    learnings: [
      'How feature engineering choices affect model performance more than model choice, on a small tabular dataset.',
      'Practical workflow for honest baseline comparison using k-fold cross-validation.'
    ]
  },
  {
    slug: 'credit-risk-analytics',
    title: 'Credit Risk — Data Quality Audit & Default Segmentation',
    summary: 'Audited a synthetic 15,000-row loan portfolio, built a reproducible cleaning pipeline, and analyzed default risk with DuckDB SQL and an interactive Streamlit dashboard.',
    cover: '/images/credit-risk.png',
    coverAlt: 'Credit risk project visualization comparing synthetic loan default rates for grades A and G',
    tech: ['Python', 'Pandas', 'DuckDB', 'SQL', 'Streamlit', 'Plotly'],
    category: 'ml-data',
    github: 'https://github.com/HarshPal2022/credit-risk-analytics',
    demo: 'https://credit-risk-analytics-gg.streamlit.app/',
    featured: true,
    order: 1,
    description: [
      'This project explores a loan portfolio using a synthetic dataset of 15,000 rows designed to reflect common lending-data quality issues. The workflow starts with source-data auditing and documents cleaning decisions before any segmentation or dashboarding.',
      'The reproducible Pandas pipeline handles duplicate records, missing values, inconsistent categorical labels, employment-length text, and mixed date formats. DuckDB SQL uses CTEs and window functions to analyze default rates and portfolio exposure.',
      'An interactive Streamlit and Plotly dashboard presents the findings. In this synthetic dataset, default rates rise from 3.2% for Grade A loans to 46.3% for Grade G loans. Higher debt-to-income ratios show elevated default rates, while missing employment history has nearly the same default rate as complete records (15.0% versus 14.9%).'
    ],
    features: [
      'Synthetic 15,000-row loan dataset with realistic data defects, including about 120 duplicates',
      'Reproducible, documented Pandas data cleaning and quality audit',
      'DuckDB SQL segmentation using CTEs, RANK, LAG and SUM window functions',
      'Interactive Streamlit and Plotly dashboard for default risk and portfolio exposure',
      'Transparent reporting of both positive and negative findings'
    ],
    challenges: [
      'Standardizing inconsistent categories and multiple date formats without obscuring data quality issues.',
      'Separating meaningful risk patterns from missingness and other artifacts in a synthetic dataset.'
    ],
    learnings: [
      'Data quality and reproducible cleaning are essential foundations for trustworthy analytics.',
      'SQL window functions and transparent segmentation make risk patterns easier to explain and audit.'
    ]
  }
];
