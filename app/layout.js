import { Outfit, Ovo } from "next/font/google"
import "./globals.css"
import ChatWidget from '@/components/Chat/ChatWidget'

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
})

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"]
})

export const metadata = {
  metadataBase: new URL('https://wijith.com'),
  title: {
    default: "Wijith Pathiranage | Software & Data Engineer in Australia",
    template: "%s | Wijith Pathiranage"
  },
  description:
    "Portfolio of Wijith Pathiranage, a Software and Data Engineer in Australia working across cloud data platforms, telemetry, real-time monitoring, digital engineering, analytics and engineering consulting.",
  keywords: [
    "Wijith Pathiranage",
    "Software Engineer Australia",
    "Data Engineer Australia",
    "Digital Engineering",
    "Azure Data Engineering",
    "Telemetry",
    "Real-Time Monitoring",
    "Power BI",
    "Engineering Consulting",
    "Cloud Data Platforms",
    "Field Instrumentation"
  ],
  authors: [{ name: "Wijith Pathiranage", url: "https://wijith.com" }],
  creator: "Wijith Pathiranage",
  publisher: "Wijith Pathiranage",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Wijith Pathiranage | Software & Data Engineer",
    description:
      "Software, data, cloud and digital engineering — connecting field systems and telemetry to reliable data platforms, analytics and engineering decisions.",
    url: "https://wijith.com",
    siteName: "Wijith Pathiranage",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/profile-img.png",
        width: 800,
        height: 800,
        alt: "Wijith Pathiranage"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Wijith Pathiranage | Software & Data Engineer",
    description:
      "Software, data, cloud and digital engineering in Australia.",
    images: ["/profile-img.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Wijith Pathiranage",
  url: "https://wijith.com",
  jobTitle: "Software & Data Engineer",
  address: {
    "@type": "PostalAddress",
    addressCountry: "AU"
  },
  sameAs: [
    "https://www.linkedin.com/in/wijith-pathiranage-5034ab106",
    "https://github.com/wijith7",
    "https://medium.com/@wijithpathiranage"
  ],
  knowsAbout: [
    "Software Engineering",
    "Data Engineering",
    "Azure",
    "Telemetry",
    "Real-Time Monitoring",
    "Digital Engineering",
    "Power BI",
    "Field Instrumentation"
  ]
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${outfit.className} ${ovo.className} antialiased leading-8 overflow-x-hidden dark:bg-darkTheme dark:text-white`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ChatWidget />
        {children}
      </body>
    </html>
  )
}
