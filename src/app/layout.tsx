import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ishvar Awchar | Data Scientist & Mechanical Engineer Portfolio",
  description: "Official portfolio of Ishvar Awchar — Data Scientist, ML Engineer, and Mechanical Engineering student with Honours in Data Science. Featuring Project FORESIGHT, Time Series models, and Edunet Foundation internship.",
  keywords: ["Ishvar Awchar", "Data Scientist", "Machine Learning Engineer", "Pune", "Project FORESIGHT", "Python", "XGBoost", "Time Series Forecasting"],
  authors: [{ name: "Ishvar Awchar" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#0b0f19] text-gray-100 antialiased selection:bg-sky-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
