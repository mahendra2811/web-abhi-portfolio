import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abhijeetmoond.com"),
  title: "Abhijeet Moond — Creative Professional",
  description:
    "Portfolio of Abhijeet Moond — Tech Enthusiast, Video Editor, Social Media Manager, Videographer, Photo Editor & Gamer. Spreading happiness through creativity.",
  keywords: [
    "Abhijeet Moond",
    "Video Editor",
    "Social Media Manager",
    "Videographer",
    "Photo Editor",
    "Content Creator",
    "Portfolio",
  ],
  authors: [{ name: "Abhijeet Moond" }],
  creator: "Abhijeet Moond",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Abhijeet Moond — Creative Professional",
    description: "Spreading happiness through creativity. Portfolio of Abhijeet Moond.",
    siteName: "Abhijeet Moond Portfolio",
    images: [{ url: "/images/photo-1.jpg", width: 1200, height: 630, alt: "Abhijeet Moond" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhijeet Moond — Creative Professional",
    description: "Spreading happiness through creativity.",
    images: ["/images/photo-1.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050508",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body className="bg-dark text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
