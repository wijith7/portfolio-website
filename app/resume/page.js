'use client'
import React, { useRef } from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'

const Resume = () => {
    const resumeRef = useRef();

    const handlePrint = () => {
        window.print();
    }

    const resumeData = {
        name: "Wijith Pathiranage",
        title: "Data & Software Engineer",
        contact: {
            email: "wijith7@gmail.com",
            location: "Adelaide, South Australia",
            linkedin: "linkedin.com/in/wijith7/",
            portfolio: "www.wijith.com",
        },
        summary: "Data and software engineer with a Master of Data Science from Flinders University. Applies UI/UX design to monitoring dashboards and reports across water, renewable energy and mining. Taught neural networks and machine learning at Flinders. Draws on business ownership, digital marketing and social media analytics in client consulting.",
        skills: {
            languages: ["Java", "Python", "SQL", "JavaScript", "R", "C++", "Ballerina"],
            frameworks: ["Spring Boot", "React.js", "Next.js", "Node.js", "Vercel AI SDK", "OpenAI API"],
            cloudData: ["Azure Data Factory", "Azure SQL", "Event Hubs", "Azure Functions", "Power BI", "Report Builder", "Telemetry", "LoggerNet", "PI Vision", "APIs", "Apache Kafka"],
            design: ["Dashboard design", "Visual hierarchy", "Responsive layouts", "Interaction design"],
            devOps: ["CI/CD", "Git/GitHub", "Jenkins", "Docker", "Jira", "Agile/Scrum"]
        },
        experience: [
            {
                company: "Entura",
                role: "Graduate Data Engineer",
                period: "Sep 2025 – Present",
                location: "Australia",
                description: [
                    "Develop Azure-based telemetry pipelines and curated time-series data for engineering monitoring.",
                    "Build Power BI dashboards and automate reporting. Support data quality checks and historical data recovery.",
                    "Group rainfall and instrument charts together in consistent A4 reports. Site and date filters let engineers compare trends over the same period.",
                    "Integrate data loggers, cameras and remote monitoring systems; collaborate with engineers and clients.",
                    "Co-authored an ANCOLD 2026 conference paper on resilient digital monitoring architectures."
                ]
            },
            {
                company: "Flinders University",
                role: "Casual Academic",
                period: "Jul – Sep 2025",
                location: "Adelaide, Australia",
                description: [
                    "Taught undergraduate and postgraduate students core AI concepts through neural networks and machine learning.",
                    "Assisted in research projects and provided mentorship on complex data science topics."
                ]
            },
            {
                company: "WSO2",
                role: "Software Engineer",
                period: "Jun 2018 – Feb 2020",
                location: "Sri Lanka",
                description: [
                    "Developed web applications using ReactJS and Ballerina to showcase API Manager capabilities.",
                    "Engineered the CASQUE Authenticator using Java to enhance system security protocols.",
                    "Implemented a Docs-as-Code framework for Siddhi.io to streamline developer documentation.",
                    "Contributed to open-source stream processing engines and real-time analytics tools."
                ]
            }
        ],
        education: [
            {
                degree: "Master of Data Science (Research)",
                institution: "Flinders University",
                period: "2022 – 2024",
                details: "Distinction. Chancellor's Letter of Commendation. Golden Key invitation. Best Project Award finalist. Studied ArcGIS and cybersecurity. Researched emergency department operations using graph analysis."
            },
            {
                degree: "Bachelor of Science (Special in Computer Science)",
                institution: "Eastern University / Jaffna University",
                period: "2012 – 2018",
                details: "GPA: 3.08/4.0. Specialization in Pure Mathematics, Applied Mathematics, and Computer Science."
            }
        ],
        certifications: [
            "Australian Computer Society Membership",
            "Google Data Analytics Professional Certificate (2024)",
            "Fundamentals of Digital Marketing - Google Digital Garage",
            "Campbell Scientific data logger training (2026)",
            "ANCOLD 2026 conference attendance"
        ]
    };

    return (
        <div className="min-h-screen bg-gray-100 py-10 dark:bg-gray-900 print:bg-white print:p-0">
            {/* Download Button (Hidden in Print) */}
            <div className="max-w-4xl mx-auto mb-6 flex justify-end print:hidden px-4">
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-6 py-2.5 bg-darkHover text-white rounded-full hover:scale-105 transition-transform shadow-md"
                >
                    <span>Download PDF</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                </button>
            </div>

            {/* Resume Page (A4 Aspect Ratio) */}
            <div
                ref={resumeRef}
                className="max-w-[210mm] mx-auto bg-white p-[10mm] md:p-[15mm] shadow-2xl rounded-sm text-gray-800 print:shadow-none print:max-w-full print:p-0 print:m-0"
                style={{ minHeight: '297mm' }}
            >
                {/* Header */}
                <header className="border-b-2 border-slate-800 pb-6 mb-6 flex flex-col md:flex-row justify-between items-start gap-4">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-2 uppercase font-Ovo">{resumeData.name}</h1>
                        <h2 className="text-xl md:text-2xl text-purple-900 font-semibold tracking-wide">{resumeData.title}</h2>
                    </div>
                    <div className="text-sm md:text-base text-gray-600 flex flex-col items-start md:items-end gap-1 font-medium">
                        <p className="flex items-center gap-2">
                            <span>{resumeData.contact.location}</span>
                            <span className="text-purple-700">📍</span>
                        </p>
                        <p className="flex items-center gap-2">
                            <a href={`mailto:${resumeData.contact.email}`} className="hover:text-purple-700">{resumeData.contact.email}</a>
                            <span className="text-purple-700">✉️</span>
                        </p>
                        <p className="flex items-center gap-2"><a href="https://wijith.com" className="hover:text-purple-700">{resumeData.contact.portfolio}</a></p>
                        <p className="flex items-center gap-2">
                            <a href={`https://${resumeData.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-purple-700 break-all">{resumeData.contact.linkedin}</a>
                            <span className="text-purple-700">💼</span>
                        </p>
                    </div>
                </header>

                {/* Summary */}
                <section className="mb-6">
                    <h3 className="text-xl font-bold text-slate-800 uppercase border-b border-gray-300 mb-3 pb-1">Professional Summary</h3>
                    <p className="text-gray-700 leading-relaxed text-justify">
                        {resumeData.summary}
                    </p>
                </section>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Left Column (Experience & Education) */}
                    <div className="md:col-span-2 space-y-6">

                        {/* Experience */}
                        <section>
                            <h3 className="text-xl font-bold text-slate-800 uppercase border-b border-gray-300 mb-4 pb-1">Experience</h3>
                            <div className="space-y-6">
                                {resumeData.experience.map((job, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h4 className="text-lg font-bold text-gray-800">{job.role}</h4>
                                            <span className="text-sm font-semibold text-purple-900 bg-purple-50 px-2 py-0.5 rounded">{job.period}</span>
                                        </div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-base font-semibold text-gray-700">{job.company}</span>
                                            <span className="text-sm text-gray-500 italic">{job.location}</span>
                                        </div>
                                        <ul className="list-disc list-outside ml-4 space-y-1 text-gray-700 text-sm leading-relaxed marker:text-purple-700">
                                            {job.description.map((point, i) => (
                                                <li key={i}>{point}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="break-inside-avoid">
                            <h3 className="text-xl font-bold text-slate-800 uppercase border-b border-gray-300 mb-3 pb-1">Selected project</h3>
                            <h4 className="text-base font-bold text-gray-800">
                                <a href="https://wijith.com/#design" className="underline underline-offset-2">Portfolio and AI guide</a>
                            </h4>
                            <p className="text-sm text-gray-700 leading-relaxed mt-1">
                                Designed a responsive Next.js chat interface with two entry points. Recruiters can paste role requirements to compare them with my experience. Other visitors can explore suggested questions or go straight to case studies and my résumé.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-bold text-slate-800 uppercase border-b border-gray-300 mb-3 pb-1">Publication</h3>
                            <p className="text-sm font-semibold">Resilient Digital Architectures for Tailings Dam Monitoring and Risk Management</p>
                            <p className="text-sm text-gray-600">ANCOLD 2026, Hobart · Co-author</p>
                            <a href="https://entura.com.au/ancold2026/" className="text-sm underline">Conference contribution</a>
                        </section>
                        {/* Education */}
                        <section>
                            <h3 className="text-xl font-bold text-slate-800 uppercase border-b border-gray-300 mb-4 pb-1">Education</h3>
                            <div className="space-y-4">
                                {resumeData.education.map((edu, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between items-baseline">
                                            <h4 className="text-base font-bold text-gray-800">{edu.degree}</h4>
                                            <span className="text-sm font-semibold text-gray-600">{edu.period}</span>
                                        </div>
                                        <div className="text-sm font-semibold text-purple-900 mb-1">{edu.institution}</div>
                                        <p className="text-sm text-gray-600">{edu.details}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>

                    {/* Right Column (Skills & Certifications) */}
                    <div className="space-y-6">

                        {/* Skills */}
                        <section>
                            <h3 className="text-xl font-bold text-slate-800 uppercase border-b border-gray-300 mb-4 pb-1">Technical Skills</h3>

                            <div className="mb-4">
                                <h4 className="text-sm font-bold text-purple-900 mb-2 uppercase">Languages</h4>
                                <div className="flex flex-wrap gap-2">
                                    {resumeData.skills.languages.map(skill => (
                                        <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium">{skill}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-4">
                                <h4 className="text-sm font-bold text-purple-900 mb-2 uppercase">Cloud & Data</h4>
                                <div className="flex flex-wrap gap-2">
                                    {resumeData.skills.cloudData.map(skill => (
                                        <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium">{skill}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-4">
                                <h4 className="text-sm font-bold text-purple-900 mb-2 uppercase">Frameworks &amp; APIs</h4>
                                <div className="flex flex-wrap gap-2">
                                    {resumeData.skills.frameworks.map(skill => (
                                        <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium">{skill}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-4 break-inside-avoid">
                                <h4 className="text-sm font-bold text-purple-900 mb-2 uppercase">UI/UX design</h4>
                                <div className="flex flex-wrap gap-2">
                                    {resumeData.skills.design.map(skill => (
                                        <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium">{skill}</span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 className="text-sm font-bold text-purple-900 mb-2 uppercase">DevOps & Tools</h4>
                                <div className="flex flex-wrap gap-2">
                                    {resumeData.skills.devOps.map(skill => (
                                        <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Certifications */}
                        <section>
                            <h3 className="text-xl font-bold text-slate-800 uppercase border-b border-gray-300 mb-4 pb-1">Credentials &amp; membership</h3>
                            <ul className="space-y-3">
                                {resumeData.certifications.map((cert, index) => (
                                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                                        <span className="text-purple-700 mt-1">🏆</span>
                                        <span>{cert}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Awards Highlight */}
                        <section className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                            <h3 className="text-sm font-bold text-purple-900 uppercase mb-2">Recognition &amp; awards</h3>
                            <p className="text-xs text-gray-700 leading-relaxed">
                                <strong>Best Revenue App Award (2021)</strong> - Dialog Axiata. Recognised for leading the team that delivered the award-winning application.
                            </p>
                            <p className="text-xs mt-2">Chancellor’s Commendation · Best Project Award finalist · Golden Key invitation (Flinders University).</p>
                            <p className="text-xs mt-2">Entura All About Our Customer award category — team nomination.</p>
                        </section>

                    </div>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-200 text-center text-xs text-gray-400 print:mt-auto print:pt-4">
                    <p>Designed and built by Wijith Pathiranage | References available upon request</p>
                </div>
            </div>
        </div>
    )
}

export default Resume
