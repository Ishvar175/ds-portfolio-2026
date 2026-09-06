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
  skills: { name: string; level: number; iconName?: string; highlight?: boolean }[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Ishvar Awchar",
    shortName: "Ishvar Awchar",
    role: "Data Scientist | Mechanical Engineer",
    tagline: "Building predictive ML models, time-series forecasting pipelines, and intelligent data systems.",
    bio: "Results-driven Data Scientist and Mechanical Engineering student with strong analytical foundation and hands-on expertise in statistical modeling, machine learning, and data analysis. Proficient in Python, SQL, Pandas, NumPy, Scikit-learn, TensorFlow, and visualization tools (PowerBI, Tableau). Demonstrated success building predictive models with 80%+ accuracy and optimizing analytics systems for 33% efficiency improvement.",
    email: "ishvarawchar175@gmail.com",
    phone: "+91 9699545282",
    rawPhone: "+919699545282",
    location: "Pune, India",
    city: "Pune, India",
    linkedin: "https://linkedin.com/in/ishvar-awchar-a38a862867",
    github: "https://github.com/Ishvar175",
    status: "Data Science Intern @ Zidio Development | Open for ML Roles",
    languages: ["English", "Hindi", "Marathi"],
    hobbies: ["Data Modeling & AI Research", "Predictive Analytics", "Competitive Problem Solving"],
  },

  stats: [
    { label: "MODEL ACCURACY ACHIEVED", value: "80%+", detail: "Random Forest & XGBoost Models" },
    { label: "ANALYTICS EFFICIENCY GAIN", value: "33%", detail: "Hyperparameter & Algorithm Optimization" },
    { label: "INVENTORY EXPOSURE SCORED", value: "₹2.52 Cr", detail: "Project FORESIGHT Risk Engine" },
    { label: "WAPE ERROR SCORE", value: "14.87%", detail: "Time-Series Multi-Model Ensemble" },
  ],

  education: {
    degree: "Bachelor of Engineering in Mechanical Engineering with Honours in Data Science",
    institution: "Savitribai Phule Pune University",
    period: "2023 - 2027",
    cgpa: "8.86 / 10.0",
    status: "Pursuing (Honours in Data Science)",
    highlights: [
      "Honours specialization in Data Science & Machine Learning",
      "Relevant Coursework: Data Structures & Algorithms, Machine Learning, Statistical Analysis, Database Management, Linear Algebra, Data Mining",
      "Strong foundation in mathematics and engineering for data-driven problem solving",
    ],
  },

  experiences: [
    {
      id: "zidio-internship",
      role: "Data Scientist Intern",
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
        "Designed machine learning system predicting hardware malfunction with 80%+ accuracy using Random Forest, XGBoost, and feature engineering.",
        "Improved customer recommendation analytics engine efficiency by 33% through algorithm optimization and hyperparameter tuning.",
        "Created real-time dashboards and analytics reports using Python (Matplotlib/Seaborn), Tableau, and SAS for stakeholders.",
        "Developed predictive models for student performance and course recommendations achieving 80%+ accuracy.",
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
      period: "2025",
      description:
        "Built ML solution predicting solar and wind energy production using regression algorithms, time series forecasting (ARIMA, LSTM), and ensemble methods. Enabled data-driven grid management strategies addressing intermittent renewable energy production challenges.",
      highlights: [
        "Built ML prediction algorithms for solar & wind energy output forecasting",
        "Applied ARIMA and LSTM deep learning models to capture complex seasonal patterns",
        "Designed data-driven energy allocation strategies for smart grid management",
        "Evaluated model metrics across varying weather and temporal dynamics",
      ],
      tags: ["Python", "Scikit-learn", "ARIMA", "LSTM", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Time Series"],
      githubUrl: "https://github.com/Ishvar175",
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
      githubUrl: "https://github.com/Ishvar175",
      featured: true,
      metrics: [
        { label: "Focus", value: "Customer Analytics" },
        { label: "Tech", value: "Pandas & Seaborn" },
      ],
    },
  ] as ProjectItem[],

  skills: [
    {
      title: "Machine Learning & AI",
      description: "Supervised & Unsupervised Learning, Time Series, Deep Learning",
      skills: [
        { name: "Scikit-learn", level: 90, highlight: true },
        { name: "TensorFlow / Keras", level: 82, highlight: true },
        { name: "XGBoost & Random Forest", level: 92, highlight: true },
        { name: "Time Series (ARIMA / Prophet / LSTM)", level: 88, highlight: true },
        { name: "Regression & Classification", level: 90 },
        { name: "Feature Engineering & Tuning", level: 88 },
        { name: "NLP", level: 75 },
      ],
    },
    {
      title: "Programming & Languages",
      description: "Core languages for Data Engineering & Machine Learning",
      skills: [
        { name: "Python", level: 95, highlight: true },
        { name: "SQL", level: 88, highlight: true },
        { name: "Excel (Advanced / Macros)", level: 85 },
      ],
    },
    {
      title: "Data Analysis & Processing",
      description: "Data manipulation, ETL pipelines, and statistical analysis",
      skills: [
        { name: "Pandas", level: 95, highlight: true },
        { name: "NumPy", level: 92, highlight: true },
        { name: "Exploratory Data Analysis (EDA)", level: 95, highlight: true },
        { name: "Statistical Analysis & Hypothesis Testing", level: 86 },
        { name: "Data Cleaning & ETL", level: 90 },
      ],
    },
    {
      title: "Visualization & BI Tools",
      description: "Interactive dashboards and stakeholder visual communication",
      skills: [
        { name: "PowerBI", level: 85, highlight: true },
        { name: "Tableau", level: 84, highlight: true },
        { name: "Matplotlib & Seaborn", level: 92, highlight: true },
        { name: "SAS", level: 75 },
        { name: "Interactive Dashboards", level: 88 },
      ],
    },
    {
      title: "Databases & Tools",
      description: "Data storage, version control, and development environments",
      skills: [
        { name: "MongoDB", level: 80 },
        { name: "SQL Server", level: 82 },
        { name: "Git & GitHub", level: 88, highlight: true },
        { name: "Jupyter Notebook", level: 95 },
        { name: "FastAPI / REST API", level: 84, highlight: true },
        { name: "Streamlit", level: 90, highlight: true },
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
