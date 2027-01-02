import { Dosis } from "next/font/google";
import "@/public/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "@/public/css/globals.css";
import "@/public/css/header.css";
import "@/public/css/homepage.css";
import "@/public/css/blog.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";
import formal from "@/public/images/formal.jpg"

const dosis = Dosis({
  variable: "--font-dosis",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://arafatrony.com"),
  title: {
    default: "Home - Arafat Rony",
    template: "%s | Arafat Rony",
  },
  description:
    "Welcome to the world of Arafat Rony, a full-time banker and a passionate part-time full-stack web developer.",
  keywords: ["arafat", "arafat rony", "arafatrony", "rony", "sayeed arafat rony", "sayeed", "sayeed arafat"," web developer", "full stack developer", "front end developer", 'back end developer', "javascript", "react", "web development", "software engineer", "software development", "portfolio", "banker and web developer", "city bank", "arafat rony city bank", "arafat city bank", "rony city bank"],
  authors: [{ name: "Arafat Rony", url: "https://arafatrony.com" }],
  creator: "Arafat Rony",
  themeColor: "#F06233",

  // Open Graph (Facebook, LinkedIn, WhatsApp, etc.)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://arafatrony.com",
    siteName: "ARAFAT RONY",
    title: "ARAFAT RONY - Full Stack Web Developer & Banker",
    description:
      "Welcome to the world of Arafat Rony, a full-time banker and a passionate part-time full-stack web developer.",
    images: [
      {
        url: formal.src,
        alt: "Home - Arafat Rony",
      },
    ],
    siteName: "ARAFAT RONY"
  },

  // Twitter Cards
  twitter: {
    card: 'summary_large_image',
    site: "https://arafatrony.com",
    creator: "Arafat Rony",
    title: "Home - Arafat Rony",
    description:
      "Welcome to the world of Arafat Rony, a full-time banker and a passionate part-time full-stack web developer.",
    images: [formal.src],
  },

  // Robots and indexing
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  // Canonical URL
  // alternates: {
  //   canonical: "https://arafatrony.com",
  // },
};

export const viewport = {
  themeColor: "#F06233",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${dosis.variable} antialiased`} >
        <ToastContainer />
        <Header />


        {children}



        <Footer />
      </body>
    </html>
  );
}
