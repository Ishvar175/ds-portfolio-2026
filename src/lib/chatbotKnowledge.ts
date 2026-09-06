import { PORTFOLIO_DATA } from "@/data/portfolioData";

export interface BotMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  quickPrompts?: string[];
  actionLink?: {
    label: string;
    url: string;
    isExternal?: boolean;
  };
}

export const INITIAL_BOT_MESSAGE: BotMessage = {
  id: "welcome",
  sender: "bot",
  text: `👋 **Hi there! I'm Ishvar's AI Assistant.**\n\nAsk me anything about Ishvar's Machine Learning projects (**Project FORESIGHT**, **Green Energy AI Grid**, **Diwali Sales EDA**), Data Science Internships (**Zidio Development**, **Edunet Foundation**), BE Mechanical with Data Science Honours degree (**8.86 GPA**), technical write-ups, or how to get in touch!\n\nWhat would you like to explore?`,
  timestamp: "Just now",
  quickPrompts: [
    "Tell me about Project FORESIGHT",
    "Internship at Zidio Development",
    "Download Resume (PDF)",
    "Mechanical Engineering Pivot",
    "What is Ishvar's ML Tech Stack?",
    "Edunet Foundation Experience",
    "How to contact Ishvar?",
  ],
};

export function answerIshvarQuestion(rawQuery: string): {
  text: string;
  quickPrompts?: string[];
  actionLink?: { label: string; url: string; isExternal?: boolean };
} {
  const query = rawQuery.toLowerCase().trim();

  // 0. Resume & CV Download
  if (
    query.includes("resume") ||
    query.includes("cv") ||
    query.includes("pdf") ||
    query.includes("download") ||
    query.includes("biodata")
  ) {
    return {
      text: `📄 **Ishvar Awchar — Official Data Science Resume (PDF)**\n\nYou can view and download Ishvar's complete professional resume covering:\n\n• **Experience:** Data Science & Analytics Intern at Zidio Development (Aug 2026 – Present) & Edunet Foundation (Jan – Feb 2026).\n• **Flagship Projects:** Project FORESIGHT (14.87% WAPE, ₹2.52 Cr risk scored), AI Green Energy Sharing Grid, Diwali Sales EDA.\n• **Tech Stack:** Python, XGBoost, Prophet, TensorFlow, Scikit-learn, SQL, FastAPI, Streamlit, PowerBI, Tableau, R.\n• **Education:** BE in Mechanical Engineering with Honours in Data Science from Savitribai Phule Pune University (8.86 / 10.0 GPA).\n\nClick below to download the official PDF:`,
      quickPrompts: ["Project FORESIGHT", "Zidio Development Role", "Tech Stack", "Contact Ishvar"],
      actionLink: {
        label: "📥 Download Ishvar Awchar Resume (PDF)",
        url: "/Ishvar_Awchar_Resume.pdf",
        isExternal: true,
      },
    };
  }

  // 1. Project FORESIGHT
  if (
    query.includes("foresight") ||
    query.includes("wape") ||
    query.includes("inventory") ||
    query.includes("forecast") ||
    query.includes("render") ||
    query.includes("streamlit")
  ) {
    return {
      text: `🚀 **Project FORESIGHT: Demand & Inventory Intelligence Platform**\n\nIshvar architected an end-to-end forecasting and risk management solution:\n\n• **Multi-Model Ensemble Engine:** Combines **XGBoost, Prophet, and LSTM Neural Networks** achieving **14.87% WAPE** (outperforming Seasonal-Naive baseline by 24.3%).\n• **Financial Risk Scoring:** Automated inventory risk classification scoring **₹2.52 Cr** in at-risk stock exposure across 200 SKUs.\n• **Production API:** Deployed high-speed **FastAPI REST backend** on Render with OpenAPI/Swagger docs.\n• **Live Web Dashboard:** Interactive glassmorphic dashboard built in **Streamlit** deployed on Streamlit Cloud with real-time scenario simulation filters.\n• **Automated CI/CD:** Integrated GitHub Actions keep-alive workflow.`,
      quickPrompts: ["Open Live Streamlit App", "Zidio Development Role", "Tech Stack", "Download Resume"],
      actionLink: {
        label: "🌐 Open Project FORESIGHT Live App",
        url: "https://project-foresight-vnvyg5ovjcdqx96tsktb26.streamlit.app",
        isExternal: true,
      },
    };
  }

  // 2. Zidio Development Internship
  if (
    query.includes("zidio") ||
    query.includes("current") ||
    query.includes("internship") ||
    query.includes("bengaluru") ||
    query.includes("remote")
  ) {
    return {
      text: `💼 **Data Science & Analytics Intern at Zidio Development (Aug 2026 – Present | Bengaluru Remote)**\n\nIshvar's key responsibilities and work include:\n\n• **Data Preprocessing Pipelines:** Building end-to-end data collection, missing value cleaning, and feature scaling workflows.\n• **Predictive ML Models:** Designing and evaluating machine learning classification & regression models to support business strategy.\n• **Data Visualizations & Dashboards:** Creating interactive dashboards and executive reports using Python, SQL, and R.\n• **Hypothesis Testing:** Conducting statistical analysis to drive operational decision-making.`,
      quickPrompts: ["Project FORESIGHT", "Edunet Foundation Role", "Download Resume", "Contact Ishvar"],
    };
  }

  // 3. Edunet Foundation Internship
  if (
    query.includes("edunet") ||
    query.includes("malfunction") ||
    query.includes("accuracy") ||
    query.includes("recommendation")
  ) {
    return {
      text: `📊 **Data Scientist Intern at Edunet Foundation (Jan 2026 – Feb 2026)**\n\n• **Hardware Malfunction Prediction:** Designed ML predictive maintenance system predicting hardware failure with **82.6% accuracy (F1-Score: 0.81)** using Random Forest, XGBoost, and sensor feature engineering.\n• **Algorithm Optimization:** Improved customer recommendation engine efficiency by **33%** through algorithmic tuning.\n• **Student Performance Model:** Achieved **84.3% classification accuracy** for course recommendations.\n• **Stakeholder Analytics:** Built real-time dashboards using Python (Matplotlib/Seaborn), Tableau, and SAS.`,
      quickPrompts: ["Zidio Development Role", "Project FORESIGHT", "Tech Stack", "Contact Ishvar"],
    };
  }

  // 4. Green Energy AI Grid Project
  if (
    query.includes("green energy") ||
    query.includes("solar") ||
    query.includes("wind") ||
    query.includes("arima") ||
    query.includes("grid")
  ) {
    return {
      text: `⚡ **AI-Based Green Energy Sources Sharing Platform**\n\n• **Renewable Energy Forecasting:** Built ML solution predicting solar and wind energy generation.\n• **Models Used:** Integrated **ARIMA** and **LSTM Deep Learning** time series algorithms to model complex seasonal weather variations.\n• **Mechanical & Physics Crossover:** Combined physical thermodynamic solar yield metrics to address grid management challenges.`,
      quickPrompts: ["Project FORESIGHT", "Diwali Sales EDA", "Tech Stack"],
    };
  }

  // 5. Mechanical Engineering Pivot
  if (
    query.includes("mechanical") ||
    query.includes("pivot") ||
    query.includes("engineering") ||
    query.includes("physics") ||
    query.includes("sensor")
  ) {
    return {
      text: `⚙️ **Mechanical Engineering to Data Science Pivot:**\n\nIshvar combines Mechanical Engineering physical domain knowledge (thermodynamics, fluid dynamics, stress analysis, IoT sensors) with modern Data Science & ML:\n\n• **Predictive Maintenance:** Leveraging sensor vibration and thermal load data to predict equipment failure with **82.6% accuracy**.\n• **Energy Grid Analytics:** Applying physics-informed models to predict solar/wind generation dynamics.\n• **Rigorous Problem Solving:** Mathematical modeling rigor applied directly to statistical ML pipelines.`,
      quickPrompts: ["Download Resume", "Edunet Foundation Role", "Tech Stack"],
    };
  }

  // 6. Diwali Sales EDA Project
  if (
    query.includes("diwali") ||
    query.includes("sales") ||
    query.includes("eda") ||
    query.includes("retail") ||
    query.includes("customer")
  ) {
    return {
      text: `🛒 **Diwali Sales Data Analysis & Business Intelligence**\n\n• **Customer Purchasing Insights:** Analyzed large retail datasets to identify demographic trends and seasonal behavior across product categories.\n• **Data Cleaning & EDA:** Executed missing value imputation, outlier detection, and statistical visualizations in Pandas & Seaborn.\n• **Business Impact:** Generated stockpiling and promotional strategy recommendations for festive sale events.`,
      quickPrompts: ["Project FORESIGHT", "Green Energy AI Grid", "Contact Ishvar"],
    };
  }

  // 7. Tech Stack & Skills
  if (
    query.includes("skill") ||
    query.includes("tech") ||
    query.includes("python") ||
    query.includes("xgboost") ||
    query.includes("sql") ||
    query.includes("fastapi") ||
    query.includes("powerbi") ||
    query.includes("tableau")
  ) {
    return {
      text: `🛠️ **Ishvar Awchar's Data Science Tech Stack:**\n\n• **Languages:** Python (Core Stack), SQL, R, Excel\n• **Machine Learning & AI:** XGBoost, Scikit-learn, TensorFlow/Keras, Random Forest, Regression, Classification, Hyperparameter Tuning\n• **Time Series & Deep Learning:** Prophet, ARIMA, LSTM Neural Networks\n• **Data Manipulation:** Pandas, NumPy, Data Cleaning, Feature Engineering, ETL\n• **Visualization & BI:** PowerBI, Tableau, Matplotlib, Seaborn, SAS, Streamlit\n• **Backend & Tools:** FastAPI REST APIs, MongoDB, SQL Server, Git/GitHub, Jupyter Notebook`,
      quickPrompts: ["Download Resume", "Project FORESIGHT", "Contact Ishvar"],
    };
  }

  // 8. Education & GPA
  if (
    query.includes("education") ||
    query.includes("degree") ||
    query.includes("gpa") ||
    query.includes("college") ||
    query.includes("university") ||
    query.includes("honours")
  ) {
    return {
      text: `🎓 **Academic Education & Specialization:**\n\n• **Degree:** Bachelor of Engineering in Mechanical Engineering with Honours in Data Science\n• **University:** Savitribai Phule Pune University (SPPU)\n• **GPA Score:** **8.86 / 10.0**\n• **Period:** 2023 – 2027\n• **Coursework:** Machine Learning, Statistical Analysis, Data Structures & Algorithms, Database Management, Linear Algebra, Data Mining, Thermodynamics Data Modeling.`,
      quickPrompts: ["Zidio Development Role", "Download Resume", "Contact Ishvar"],
    };
  }

  // 9. Contact & Email
  if (
    query.includes("contact") ||
    query.includes("email") ||
    query.includes("phone") ||
    query.includes("hire") ||
    query.includes("reach") ||
    query.includes("gmail")
  ) {
    return {
      text: `📬 **Get in Touch with Ishvar Awchar:**\n\n• **Email:** **ishvarawchar175@gmail.com**\n• **Phone:** **+91 9699545282**\n• **Location:** Pune, India\n• **GitHub:** github.com/Ishvar175\n• **LinkedIn:** linkedin.com/in/ishvar-awchar-a38a862867\n\nYou can also send a message using the Contact section on this website!`,
      quickPrompts: ["Download Resume", "Project FORESIGHT", "Zidio Development Role"],
      actionLink: {
        label: "✉️ Email Ishvar Directly",
        url: "mailto:ishvarawchar175@gmail.com",
        isExternal: true,
      },
    };
  }

  // Default Fallback
  return {
    text: `I'm happy to help! Ishvar is a **Data Scientist & Mechanical Engineer (Honours in Data Science, 8.86 GPA)** with experience as a **Data Science & Analytics Intern** at **Zidio Development** and **Edunet Foundation**. He architected **Project FORESIGHT** (14.87% WAPE forecasting platform).\n\nWhat topic would you like to know more about?`,
    quickPrompts: [
      "Project FORESIGHT",
      "Zidio Development Role",
      "Mechanical Engineering Pivot",
      "Download Resume (PDF)",
      "What is Ishvar's tech stack?",
      "Contact Ishvar",
    ],
  };
}

