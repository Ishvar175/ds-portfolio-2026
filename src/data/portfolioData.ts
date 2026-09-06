export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  website?: string;
  period: string;
  location: string;
  badge?: string;
  points: string[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Machine Learning & AI" | "Data Analysis & EDA" | "Full Stack & Web App";
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  metrics?: { label: string; value: string }[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; tag: string; highlight?: boolean }[];
}

export interface ArticleItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  date: string;
  readTime: string;
  tags: string[];
  url?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Ishvar Awchar",
    shortName: "Ishvar Awchar",
    role: "Data Scientist | Mechanical Engineer",
    tagline: "Bridging Mechanical Engineering precision with Data Science to build predictive ML models, time-series forecasting pipelines, and industrial data intelligence systems.",
    bio: "Results-driven Data Scientist and Mechanical Engineering student at SPPU with a strong analytical foundation. Specialized in combining physical system engineering with statistical modeling, time-series forecasting, and machine learning (Scikit-learn, XGBoost, TensorFlow). Demonstrated success building predictive maintenance models achieving 82.6% accuracy and demand forecasting systems with 14.87% WAPE.",
    email: "ishvarawchar175@gmail.com",
    phone: "+91 9699545282",
    rawPhone: "+919699545282",
    location: "Pune, India",
    city: "Pune, India",
    linkedin: "https://linkedin.com/in/ishvar-awchar-a38a862867",
    github: "https://github.com/Ishvar175",
    status: "Data Science & Analytics Intern @ Zidio Development | Open for ML Roles",
    languages: ["English", "Hindi", "Marathi"],
    hobbies: ["Data Modeling & AI Research", "Predictive Analytics", "Mechanical Simulation & Physics ML"],
  },

  stats: [
    { label: "PREDICTIVE MODEL ACCURACY", value: "82.6%", detail: "Beat hardware fault baseline by +18.2%" },
    { label: "ANALYTICS EFFICIENCY GAIN", value: "33%", detail: "Speedup via hyperparameter tuning" },
    { label: "INVENTORY EXPOSURE SCORED", value: "₹2.52 Cr", detail: "At-risk stock identified in FORESIGHT" },
    { label: "WAPE ERROR SCORE", value: "14.87%", detail: "Outperformed naive baseline by 24.3%" },
  ],

  education: {
    degree: "Bachelor of Engineering in Mechanical Engineering with Honours in Data Science",
    institution: "Savitribai Phule Pune University",
    period: "2023 - 2027",
    cgpa: "8.86 / 10.0",
    status: "Pursuing (Honours in Data Science)",
    highlights: [
      "Honours specialization in Data Science & Machine Learning",
      "Relevant Coursework: Data Structures & Algorithms, Machine Learning, Statistical Analysis, Database Management, Linear Algebra, Data Mining, Thermodynamics & Fluid Dynamics Data Modeling",
      "Strong dual-domain foundation bridging mechanical physics with data-driven predictive AI",
    ],
  },

  experiences: [
    {
      id: "zidio-internship",
      role: "Data Science & Analytics Intern",
      company: "Zidio Development",
      website: "https://zidio.in",
      period: "Aug 2026 – Present",
      location: "Bengaluru, India (Remote)",
      badge: "Current Role",
      points: [
        "Selected as Data Science & Analytics Intern responsible for end-to-end data collection, cleaning, and preprocessing pipelines.",
        "Engineered and validated machine learning predictive models to support data-driven business decision-making.",
        "Created interactive data visualizations, dashboards, and reporting pipelines using Python, SQL, and statistical tools.",
        "Executed feature engineering and hypothesis testing on multi-source datasets to derive strategic operational insights.",
      ],
      skills: [
        "Python",
        "SQL",
        "Machine Learning",
        "Data Preprocessing",
        "Predictive Modeling",
        "Data Visualization",
        "Dashboards",
        "R",
      ],
    },
    {
      id: "edunet-internship",
      role: "Data Scientist Intern",
      company: "Edunet Foundation",
      website: "https://edunetfoundation.org",
      period: "Jan 2026 – Feb 2026",
      location: "Pune, India",
      badge: "Internship",
      points: [
        "Designed machine learning predictive maintenance system predicting hardware malfunction with 82.6% accuracy (F1-Score: 0.81) using Random Forest, XGBoost, and sensor feature engineering.",
        "Improved customer recommendation analytics engine efficiency by 33% through algorithm optimization and hyperparameter tuning.",
        "Created real-time dashboards and analytics reports using Python (Matplotlib/Seaborn), Tableau, and SAS for stakeholders.",
        "Developed predictive models for student performance and course recommendations achieving 84.3% classification accuracy.",
      ],
      skills: [
        "Python",
        "Scikit-learn",
        "XGBoost",
        "Random Forest",
        "Hyperparameter Tuning",
        "Feature Engineering",
        "Tableau",
        "SAS",
        "Dashboarding",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "project-foresight",
      title: "Project FORESIGHT: Demand & Inventory Intelligence Platform",
      subtitle: "Enterprise ML forecasting, multi-model ensemble (XGBoost, Prophet, LSTM) & inventory risk scoring",
      category: "Machine Learning & AI",
      period: "Jan 2026 - Present",
      description:
        "Architected an end-to-end demand & inventory forecasting platform. Built multi-model ensemble achieving 14.87% WAPE (outperforming Seasonal-Naive baseline by 24.3%). Created automated risk scoring identifying ₹2.52 Cr at-risk inventory stock. Deployed FastAPI backend on Render and interactive glassmorphic dashboard on Streamlit Cloud.",
      highlights: [
        "Ensemble ML engine combining XGBoost, Prophet, and LSTM neural networks achieving 14.87% WAPE",
        "Risk scoring algorithm classifying 200 SKUs into Stockout vs Overstock categories with ₹2.52 Cr financial exposure calculation",
        "FastAPI REST backend with OpenAPI/Swagger docs deployed live on Render",
        "Interactive Streamlit web frontend with real-time scenario simulation filters deployed on Streamlit Cloud",
        "Automated CI/CD Keep-Alive ping workflow integrated via GitHub Actions",
      ],
      tags: [
        "Python",
        "XGBoost",
        "Prophet",
        "LSTM",
        "FastAPI",
        "Streamlit",
        "Render",
        "Pandas",
        "Scikit-learn",
        "GitHub Actions",
      ],
      liveUrl: "https://project-foresight-vnvyg5ovjcdqx96tsktb26.streamlit.app",
      githubUrl: "https://github.com/Ishvar175/Project-FORESIGHT.git",
      featured: true,
      metrics: [
        { label: "WAPE Accuracy", value: "14.87%" },
        { label: "Baseline Improvement", value: "+24.3%" },
        { label: "Risk Exposure Calculated", value: "₹2.52 Cr" },
      ],
    },
    {
      id: "green-energy-sharing",
      title: "AI-Based Green Energy Sources Sharing Platform",
      subtitle: "Predictive ML grid management system for solar & wind energy generation forecasting",
      category: "Machine Learning & AI",
      period: "Jan 2026 – Present",
      description:
        "Built ML solution predicting solar and wind energy production using regression algorithms, time series forecasting (ARIMA, LSTM), and ensemble methods. Combined physical thermodynamic yield metrics to address grid management challenges.",
      highlights: [
        "Built ML prediction algorithms for solar & wind energy output forecasting",
        "Applied ARIMA and LSTM deep learning models to capture complex seasonal patterns",
        "Designed data-driven energy allocation strategies for smart grid management",
        "Evaluated model metrics across varying weather and temporal dynamics",
      ],
      tags: ["Python", "Scikit-learn", "ARIMA", "LSTM", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Time Series"],
      githubUrl: "https://github.com/Ishvar175/AI-Green-Energy-Sharing.git",
      featured: true,
      metrics: [
        { label: "Model Type", value: "ARIMA + LSTM" },
        { label: "Domain", value: "Renewable Grid" },
      ],
    },
    {
      id: "diwali-sales-analysis",
      title: "Diwali Sales Data Analysis & Business Intelligence",
      subtitle: "Comprehensive exploratory data analysis and customer purchasing pattern analytics",
      category: "Data Analysis & EDA",
      period: "2025",
      description:
        "Analyzed retail sales data to identify customer purchasing patterns, demographic trends, and seasonal behavior across product categories. Performed extensive data cleaning, preprocessing, and exploratory data analysis (EDA) to derive actionable executive insights.",
      highlights: [
        "Executed end-to-end data cleaning, missing value imputation, and feature creation on large retail datasets",
        "Identified key demographic segments and top revenue-generating product categories",
        "Visualized purchasing distribution across age, gender, occupation, and regional zones",
        "Formulated data-driven inventory stockpiling recommendations for festive sale events",
      ],
      tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Statistical Analysis", "EDA", "Data Cleaning"],
      githubUrl: "https://github.com/Ishvar175/Diwali-Sales-Analysis.git",
      featured: true,
      metrics: [
        { label: "Focus", value: "Customer Analytics" },
        { label: "Tech", value: "Pandas & Seaborn" },
      ],
    },
  ] as ProjectItem[],

  articles: [
    {
      id: "wape-forecasting-article",
      title: "How I Cut Demand Forecasting WAPE to 14.87% Using Multi-Model Ensembles",
      subtitle: "Combining XGBoost, Prophet, and LSTM neural networks to beat seasonal-naive baselines by 24.3%",
      summary:
        "A practical technical walkthrough on building production time-series forecasting pipelines. Covers rolling-origin backtesting, lag feature engineering, and combining tree-based models with neural networks for SKU inventory risk scoring.",
      date: "Feb 2026",
      readTime: "5 min read",
      tags: ["Time Series", "XGBoost", "LSTM", "Forecasting", "Python"],
      url: "https://github.com/Ishvar175/Project-FORESIGHT.git",
    },
    {
      id: "mech-eng-predictive-maintenance",
      title: "Predictive Maintenance in Engineering: Bridging Mechanical Systems & Data Science",
      subtitle: "Applying Random Forest and XGBoost classifiers to industrial IoT sensor streams",
      summary:
        "Exploring how Mechanical Engineering domain knowledge (vibration, thermal dynamics, load stress) improves machine learning feature engineering for predicting hardware failure with 82.6% accuracy.",
      date: "Jan 2026",
      readTime: "6 min read",
      tags: ["Predictive Maintenance", "IoT Analytics", "Physics-ML", "Scikit-learn"],
      url: "https://github.com/Ishvar175",
    },
  ] as ArticleItem[],

  skills: [
    {
      title: "Machine Learning & AI",
      description: "Supervised & Unsupervised Learning, Time Series, Deep Learning",
      skills: [
        { name: "Scikit-learn", tag: "Production Ready", highlight: true },
        { name: "TensorFlow / Keras", tag: "Advanced", highlight: true },
        { name: "XGBoost & Random Forest", tag: "Production Ready", highlight: true },
        { name: "Time Series (ARIMA / Prophet / LSTM)", tag: "Production Ready", highlight: true },
        { name: "Regression & Classification", tag: "Advanced" },
        { name: "Feature Engineering & Tuning", tag: "Advanced" },
        { name: "NLP", tag: "Applied" },
      ],
    },
    {
      title: "Programming & Languages",
      description: "Core languages for Data Engineering & Machine Learning",
      skills: [
        { name: "Python", tag: "Core Stack", highlight: true },
        { name: "SQL", tag: "Advanced", highlight: true },
        { name: "Excel (Advanced / Macros)", tag: "Proficient" },
      ],
    },
    {
      title: "Data Analysis & Processing",
      description: "Data manipulation, ETL pipelines, and statistical analysis",
      skills: [
        { name: "Pandas", tag: "Core Stack", highlight: true },
        { name: "NumPy", tag: "Core Stack", highlight: true },
        { name: "Exploratory Data Analysis (EDA)", tag: "Advanced", highlight: true },
        { name: "Statistical Analysis & Hypothesis Testing", tag: "Advanced" },
        { name: "Data Cleaning & ETL", tag: "Advanced" },
      ],
    },
    {
      title: "Visualization & BI Tools",
      description: "Interactive dashboards and stakeholder visual communication",
      skills: [
        { name: "PowerBI", tag: "Proficient", highlight: true },
        { name: "Tableau", tag: "Proficient", highlight: true },
        { name: "Matplotlib & Seaborn", tag: "Advanced", highlight: true },
        { name: "SAS", tag: "Applied" },
        { name: "Interactive Dashboards", tag: "Production Ready" },
      ],
    },
    {
      title: "Databases & Tools",
      description: "Data storage, version control, and development environments",
      skills: [
        { name: "MongoDB", tag: "Applied" },
        { name: "SQL Server", tag: "Proficient" },
        { name: "Git & GitHub", tag: "Advanced", highlight: true },
        { name: "Jupyter Notebook", tag: "Core Tool" },
        { name: "FastAPI / REST API", tag: "Production Ready", highlight: true },
        { name: "Streamlit", tag: "Production Ready", highlight: true },
      ],
    },
  ] as SkillCategory[],

  softSkills: [
    "Problem-Solving",
    "Critical Thinking",
    "Team Collaboration",
    "Stakeholder Communication",
    "Analytical Reasoning",
    "Cross-Functional Leadership",
  ],
};

