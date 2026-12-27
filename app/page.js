'use client'
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import Recommendations from "@/components/Recommendations";
import Certifications from "@/components/Certifications";
import Gallery from "@/components/Gallery";

export default function Home() {

  const [isDarkMode, setIsDarkMode] = useState(false);

  // Set Theme on system preference
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme:dark)').matches)) {
        setIsDarkMode(true)
      } else {
        setIsDarkMode(false)
      }
    }
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (isDarkMode) {
        document.documentElement.classList.add('dark');
        localStorage.theme = 'dark';
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.theme = '';
      }
    }
  }, [isDarkMode])

  return (
    <>
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Header isDarkMode={isDarkMode} />
      <About isDarkMode={isDarkMode} />
      <Experience isDarkMode={isDarkMode} />
      <section id="impact" className="w-full px-6 sm:px-[12%] py-10 scroll-mt-20">
        <h4 className="text-center mb-2 text-lg font-Ovo">Selected engineering contributions</h4>
        <h2 className="text-center text-3xl sm:text-5xl font-Ovo">Professional Impact</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
          {[
            { title: "Automated engineering reporting", challenge: "Consistent reporting across monitoring locations.", contribution: "Developed parameter-driven reporting workflows using cloud data platforms, SQL and Power BI.", outcome: "Supported repeatable reporting of instrument trends and environmental data." },
            { title: "Cloud telemetry and monitoring", challenge: "Reliable access to data from remote equipment.", contribution: "Contributed to telemetry integration, data quality workflows and camera availability monitoring using APIs and Azure services.", outcome: "Supported operational visibility and identification of data interruptions." },
            { title: "Field instrumentation", challenge: "Connecting physical equipment to digital systems.", contribution: "Worked with data loggers, cameras and communication equipment, including configuration and troubleshooting.", outcome: "Applied field knowledge to diagnosing connectivity and data availability issues." }
          ].map(item => <article key={item.title} className="border border-gray-400 rounded-xl p-6 dark:border-white/30"><h3 className="font-semibold text-xl mb-4">{item.title}</h3><p className="text-sm mb-3"><strong>Challenge:</strong> {item.challenge}</p><p className="text-sm mb-3"><strong>My contribution:</strong> {item.contribution}</p><p className="text-sm"><strong>Outcome:</strong> {item.outcome}</p></article>)}
        </div>
        <p className="text-center text-sm mt-5 text-gray-600 dark:text-white/70">Generalised descriptions of collaborative engineering work; client-specific details are omitted.</p>
      </section>
      <section id="publications" className="w-full px-6 sm:px-[12%] py-10 scroll-mt-20">
        <h2 className="text-center text-3xl sm:text-5xl font-Ovo">Publications &amp; Research</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <article className="border border-gray-400 rounded-xl p-6 dark:border-white/30"><p className="text-sm mb-2">ANCOLD 2026 · Conference paper co-author</p><h3 className="text-xl font-semibold mb-3">Resilient Digital Architectures for Tailings Dam Monitoring and Risk Management</h3><p className="text-sm mb-4">Industry research on digital monitoring architectures and engineering decision support.</p><a className="underline underline-offset-4" href="https://entura.com.au/ancold2026/" target="_blank" rel="noopener noreferrer">Official conference contribution</a></article>
          <article className="border border-gray-400 rounded-xl p-6 dark:border-white/30"><p className="text-sm mb-2">Flinders University · 2024 · Master’s research</p><h3 className="text-xl font-semibold mb-3">An Analysis of Hospital Emergency Department Functionality – A Graph-Based Approach</h3><p className="text-sm mb-4">Graph-based analysis of emergency department functionality; Best Project Award finalist.</p><a className="underline underline-offset-4" href="https://medium.com/@wijithpathiranage/a-finalist-for-the-best-research-award-my-journey-in-analyzing-emergency-department-functionality-dc56cc273272" target="_blank" rel="noopener noreferrer">Read the research reflection</a></article>
        </div>
      </section>
      <Achievements isDarkMode={isDarkMode} />
      <Work isDarkMode={isDarkMode} />
      <Certifications isDarkMode={isDarkMode} />
      <Recommendations isDarkMode={isDarkMode} />
      <Gallery isDarkMode={isDarkMode} />
      <Contact isDarkMode={isDarkMode} />
      <Footer isDarkMode={isDarkMode} />
    </>
  );
}
