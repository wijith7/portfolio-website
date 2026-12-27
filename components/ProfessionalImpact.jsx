import React from 'react'

const cases = [
  { title: 'Cloud telemetry & data quality', challenge: 'Turn incoming monitoring readings into consistent, usable engineering information.', contribution: 'Contributed to Azure-based ingestion, SQL transformation, data quality checks and historical data recovery.', outcome: 'Supports repeatable access to curated time-series data for monitoring and reporting.', tools: 'Azure Data Factory · Azure SQL · Python · APIs' },
  { title: 'Automated engineering reporting', challenge: 'Provide consistent reports across monitoring locations without repetitive manual preparation.', contribution: 'Developed parameter-driven reporting workflows with monitoring trends, rainfall and instrument visualisations.', outcome: 'Enables repeatable report generation and clearer presentation of engineering information.', tools: 'Power BI · Report Builder · SQL' },
  { title: 'Remote monitoring & instrumentation', challenge: 'Understand whether missing readings originate in software, communications or field equipment.', contribution: 'Worked with data loggers, cameras, telemetry, communication systems and automated availability monitoring.', outcome: 'Supports troubleshooting and visibility of interruptions in remote monitoring systems.', tools: 'IoT · Telemetry · Cloud APIs · Data loggers' }
];

export function Highlights() {
  return <section aria-label="Selected highlights" className="w-11/12 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 mb-4">
    {[
      ['Digital engineering', 'Water, renewable energy & mining', '#impact'],
      ['ANCOLD 2026', 'Conference paper co-author', '#publications'],
      ['Academic recognition', 'Chancellor’s Commendation · Flinders', '#achievements']
    ].map(([title, detail, href]) => <a key={title} href={href} className="border border-gray-400 dark:border-white/30 rounded-xl p-5 text-center hover:bg-lightHover dark:hover:bg-darkHover/50 transition-colors"><h2 className="font-Ovo text-xl">{title}</h2><p className="text-sm text-gray-600 dark:text-white/80">{detail}</p></a>)}
  </section>
}

export default function ProfessionalImpact() {
  return <section id="impact" className="w-full px-6 sm:px-[12%] py-10 scroll-mt-20">
    <p className="text-center mb-2 text-lg font-Ovo">Selected engineering contributions</p>
    <h2 className="text-center text-3xl sm:text-5xl font-Ovo">Professional impact</h2>
    <p className="text-center max-w-2xl mx-auto mt-5 mb-10 font-Ovo">Practical examples of connecting software, data and field systems. Descriptions are intentionally general to protect client confidentiality.</p>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {cases.map(item => <article key={item.title} className="border border-gray-400 dark:border-white/30 rounded-xl p-6 hover:bg-lightHover dark:hover:bg-darkHover/50 transition-colors">
        <h3 className="font-Ovo text-xl mb-4">{item.title}</h3>
        {[['Challenge',item.challenge],['My contribution',item.contribution],['Outcome',item.outcome]].map(([label,detail]) => <div key={label} className="mb-3"><h4 className="font-semibold text-sm">{label}</h4><p className="text-sm leading-relaxed text-gray-600 dark:text-white/80">{detail}</p></div>)}
        <p className="text-xs leading-relaxed border-t border-gray-300 dark:border-white/20 pt-3 mt-4">{item.tools}</p>
      </article>)}
    </div>
    <article id="design" className="scroll-mt-28 max-w-4xl mx-auto mt-10 border-t border-zinc-500/20 pt-7">
      <h3 className="font-Ovo text-2xl sm:text-3xl">How I apply UI/UX design</h3>
      <div className="grid gap-6 sm:grid-cols-2 mt-5 text-sm leading-relaxed text-gray-600 dark:text-white/80">
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Engineering reports</h4>
          <p>When an instrument reading changes, an engineer may want to check what happened to rainfall over the same period. In Power BI, I place those charts together and let readers choose the site and date range. I keep the layout consistent across sites and format the report for A4 printing.</p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Portfolio and AI guide</h4>
          <p>I designed the chat around two ways visitors explore my work. A recruiter can paste role requirements, while someone curious about fieldwork can start with a suggested question. I keep the résumé and case studies one click away and hide the animated trail for visitors who prefer reduced motion.</p>
        </div>
      </div>
    </article>
  </section>
}

export function Publication() {
  return <section id="publications" className="w-full px-6 sm:px-[12%] py-10 scroll-mt-20">
    <p className="text-center mb-2 text-lg font-Ovo">Industry research</p>
    <h2 className="text-center text-3xl sm:text-5xl font-Ovo">Publications &amp; insights</h2>
    <article className="max-w-3xl mx-auto mt-8 border border-gray-400 dark:border-white/30 rounded-xl p-6 sm:p-8">
      <p className="text-sm text-gray-600 dark:text-white/80">ANCOLD 2026 · Hobart · Conference paper co-author</p>
      <h3 className="font-Ovo text-2xl my-3">Resilient Digital Architectures for Tailings Dam Monitoring and Risk Management</h3>
      <p className="text-sm leading-relaxed text-gray-600 dark:text-white/80">Contributed to industry research exploring resilient digital monitoring architectures and the integration of monitoring information to support engineering decisions and risk management.</p>
      <a href="https://entura.com.au/ancold2026/" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 underline underline-offset-4">View conference contribution</a>
      <p className="text-sm mt-4 text-gray-600 dark:text-white/80">Professional development: ANCOLD 2026 conference attendance and Campbell Scientific data logger training (2026).</p>
    </article>
  </section>
}
