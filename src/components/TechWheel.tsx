"use client";

import React, { useState, useEffect } from "react";
import {
  Code2,
  Database,
  Cpu,
  LineChart,
  Layers,
  Sparkles,
  Server,
  Terminal,
  Play,
  Pause,
  RotateCw,
  Zap,
  Brain,
  BarChart3,
  Activity,
  Globe,
} from "lucide-react";

export interface DataScienceTechItem {
  id: string;
  name: string;
  category: string;
  level: number;
  usage: string;
  iconType: string;
}

const DATA_SCIENCE_TECH_ITEMS: DataScienceTechItem[] = [
  {
    id: "python",
    name: "Python",
    category: "Core Data Language",
    level: 95,
    usage: "Primary language for ML modeling, EDA, Pandas, NumPy & FastAPI services",
    iconType: "terminal",
  },
  {
    id: "xgboost",
    name: "XGBoost",
    category: "Ensemble Machine Learning",
    level: 92,
    usage: "Engineered hardware malfunction prediction & FORESIGHT ensemble forecaster",
    iconType: "brain",
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    category: "Deep Learning & Neural Networks",
    level: 85,
    usage: "Built deep neural network architectures & LSTM sequential prediction models",
    iconType: "cpu",
  },
  {
    id: "scikit-learn",
    name: "Scikit-Learn",
    category: "Statistical Machine Learning",
    level: 90,
    usage: "Model selection, hyperparameter cross-validation tuning & classification",
    iconType: "brain",
  },
  {
    id: "sql",
    name: "SQL",
    category: "Database & ETL",
    level: 88,
    usage: "Complex analytical queries, table joins, data cleaning & aggregation",
    iconType: "database",
  },
  {
    id: "prophet",
    name: "Prophet",
    category: "Time Series Forecasting",
    level: 88,
    usage: "Additive time-series models for trend & seasonal retail demand forecasting",
    iconType: "linechart",
  },
  {
    id: "pandas",
    name: "Pandas",
    category: "Data Wrangling & Processing",
    level: 95,
    usage: "Data cleaning, feature engineering, missing value imputation & merging",
    iconType: "layers",
  },
  {
    id: "numpy",
    name: "NumPy",
    category: "Numerical Computing",
    level: 92,
    usage: "Matrix operations, linear algebra computations & vectorized algorithms",
    iconType: "code",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "REST API Microservices",
    level: 86,
    usage: "High-performance Python backend REST engine for live model inference",
    iconType: "server",
  },
  {
    id: "streamlit",
    name: "Streamlit",
    category: "ML Web Dashboarding",
    level: 90,
    usage: "Deployed Project FORESIGHT interactive glassmorphic web dashboard live",
    iconType: "globe",
  },
  {
    id: "powerbi",
    name: "PowerBI",
    category: "Business Intelligence",
    level: 85,
    usage: "Executive BI dashboards, KPI tracking & interactive reporting visualizers",
    iconType: "barchart",
  },
  {
    id: "tableau",
    name: "Tableau",
    category: "Data Visualization",
    level: 84,
    usage: "Built stakeholder reporting dashboards at Edunet Foundation",
    iconType: "activity",
  },
  {
    id: "lstm",
    name: "LSTM Nets",
    category: "Deep Recurrent Models",
    level: 86,
    usage: "Capturing long-term sequential dependencies in renewable energy & demand",
    iconType: "sparkles",
  },
  {
    id: "github-actions",
    name: "GitHub Actions",
    category: "CI/CD & Keep-Alive",
    level: 88,
    usage: "Automated workflow testing, cron keep-alive pings & deployment pipelines",
    iconType: "code",
  },
];

export default function TechWheel() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [activeTech, setActiveTech] = useState<DataScienceTechItem | null>(DATA_SCIENCE_TECH_ITEMS[0]);
  const [radius, setRadius] = useState<number>(175);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined") {
        if (window.innerWidth < 380) {
          setRadius(90);
        } else if (window.innerWidth < 480) {
          setRadius(110);
        } else if (window.innerWidth < 640) {
          setRadius(140);
        } else {
          setRadius(175);
        }
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    const animate = () => {
      if (isPlaying) {
        setRotationAngle((prev) => (prev + 0.25 * speed) % 360);
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, speed]);

  const getTechIcon = (type: string) => {
    switch (type) {
      case "terminal":
        return <Terminal className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 shrink-0" />;
      case "brain":
        return <Brain className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-400 shrink-0" />;
      case "cpu":
        return <Cpu className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400 shrink-0" />;
      case "database":
        return <Database className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 shrink-0" />;
      case "linechart":
        return <LineChart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-500 shrink-0" />;
      case "layers":
        return <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-400 shrink-0" />;
      case "server":
        return <Server className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 shrink-0" />;
      case "globe":
        return <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400 shrink-0" />;
      case "barchart":
        return <BarChart3 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 shrink-0" />;
      case "activity":
        return <Activity className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400 shrink-0" />;
      case "sparkles":
        return <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-400 shrink-0" />;
      default:
        return <Code2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 shrink-0" />;
    }
  };

  const total = DATA_SCIENCE_TECH_ITEMS.length;

  return (
    <div className="w-full flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[520px] overflow-hidden">
      
      {/* Red & Black Badge Header */}
      <div className="z-20 mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0c0914] border border-red-900/40 text-xs font-mono shadow-md">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
        <span className="text-red-400 font-bold">DS Orbit</span>
        <span className="text-slate-600">|</span>
        <span className="text-slate-300 font-mono font-medium">{total} Core Skills</span>
      </div>

      {/* Orbit Container */}
      <div className="relative w-full max-w-[500px] h-[360px] sm:h-[440px] flex items-center justify-center">
        
        {/* Outer Red Dashed Orbit Ring */}
        <div
          className="absolute rounded-full border border-dashed border-red-600/30 pointer-events-none transition-all duration-300"
          style={{ width: radius * 2 + 10, height: radius * 2 + 10 }}
        />

        {/* Inner Red Glow Ring */}
        <div className="absolute w-32 h-32 sm:w-44 sm:h-44 rounded-full border border-red-900/50 pointer-events-none shadow-[inset_0_0_30px_rgba(239,68,68,0.1)]" />

        {/* Center Core Badge */}
        <div className="absolute z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#08070e] border border-red-600/50 p-1.5 sm:p-2 flex flex-col items-center justify-center text-center shadow-2xl shadow-red-600/30">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/50 mb-0.5 sm:mb-1 relative">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-emerald-400 border-2 border-[#08070e]" />
          </div>
          <span className="text-[8px] sm:text-[9px] text-red-400 font-mono font-bold tracking-widest uppercase">TECH STACK</span>
          <h4 className="text-[11px] sm:text-xs font-extrabold text-white leading-tight">Ishvar Awchar</h4>
          <span className="text-[8px] sm:text-[9px] text-slate-400 font-mono hidden sm:inline">Data Science Core</span>
        </div>

        {/* Orbiting Skill Badges in Red & Black */}
        {DATA_SCIENCE_TECH_ITEMS.map((item, index) => {
          const angleDeg = (index / total) * 360 + rotationAngle;
          const angleRad = (angleDeg * Math.PI) / 180;
          const x = Math.cos(angleRad) * radius;
          const y = Math.sin(angleRad) * radius;

          const isSelected = activeTech?.id === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTech(item)}
              className={`absolute z-20 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold font-mono flex items-center gap-1 sm:gap-1.5 transition-transform duration-150 cursor-pointer shadow-md ${
                isSelected
                  ? "bg-red-600 text-white scale-110 shadow-red-600/50 ring-2 ring-red-400 border border-red-400"
                  : "bg-[#0c0914] text-slate-200 hover:text-white border border-red-900/40 hover:border-red-500/60 hover:scale-105"
              }`}
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
            >
              {getTechIcon(item.iconType)}
              <span className="truncate max-w-[80px] sm:max-w-none">{item.name}</span>
            </button>
          );
        })}

      </div>

      {/* Orbit Controls (Play/Pause, Speed) */}
      <div className="mt-4 flex items-center gap-3 z-20">
        <div className="px-3 py-1.5 rounded-xl bg-[#0c0914] border border-red-900/30 text-xs font-mono text-slate-400">
          Tap skill to inspect
        </div>

        <button
          onClick={() => setRotationAngle(0)}
          className="p-2 rounded-xl bg-[#0c0914] text-slate-300 hover:text-white border border-red-900/30 transition-colors"
          title="Reset Orbit"
        >
          <RotateCw className="w-4 h-4 text-slate-400" />
        </button>

        <button
          onClick={() => setSpeed(speed === 1 ? 2 : 1)}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-colors ${
            speed === 2
              ? "bg-red-600 text-white border-red-400"
              : "bg-[#0c0914] text-slate-400 border-red-900/30 hover:text-white"
          }`}
        >
          ⚡ {speed}x
        </button>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 rounded-xl bg-red-600 text-white shadow-md shadow-red-600/30 hover:bg-red-500 transition-colors"
          title={isPlaying ? "Pause Rotation" : "Play Rotation"}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
      </div>

    </div>
  );
}
