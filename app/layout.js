import { Outfit, Ovo } from "next/font/google";
import "./globals.css";
import ChatWidget from '@/components/Chat/ChatWidget';

const outfit = Outfit({
  subsets: ["latin"], weight: ["400", "500", "600", "700"]
});

const ovo = Ovo({
  subsets: ["latin"], weight: ["400"]
});

export const metadata = {
  title: "Wijith Pathiranage | Data & Software Engineer",
  description: "Wijith Pathiranage, Data & Software Engineer in Adelaide, Australia. Digital engineering, cloud data platforms, telemetry, industrial monitoring and analytics.",
  metadataBase: new URL('https://wijith.com'),
  alternates: { canonical: "/" },
  keywords: ["Software Engineer", "Data Analyst", "Data Engineer", "Australia", "Portfolio", "Wijith Pathiranage", "React", "Next.js"],
  authors: [{ name: "Wijith Pathiranage" }],
  creator: "Wijith Pathiranage",
  publisher: "Wijith Pathiranage",
  openGraph: {
    title: "Wijith Pathiranage | Data & Software Engineer",
    description: "Connecting field instrumentation, cloud data platforms and software to support engineering decisions.",
    url: 'https://wijith.com',
    siteName: 'Wijith Pathiranage Portfolio',
    locale: 'en_AU',
    type: 'website',
    images: [
      {
        url: '/profile-img.png', // Fallback to profile image if no specific OG image
        width: 800,
        height: 600,
        alt: 'Wijith Pathiranage',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Wijith Pathiranage | Data & Software Engineer",
    description: "Data & Software Engineer based in Adelaide, Australia.",
    images: ['/profile-img.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${outfit.className} ${ovo.className}
        antialiased leading-8 overflow-x-hidden dark:bg-darkTheme
        dark:text-white`}
      >
        <ChatWidget />
        {children}
      </body>
    </html>
  );
}
