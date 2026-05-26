import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lattice Subsea — The Future of Subsea Robotics",
  description:
    "Lattice Subsea — autonomous undersea robotics, engineered for the world's most demanding environments.",
  openGraph: {
    title: "Lattice Subsea",
    description: "The future of subsea robotics.",
    url: "https://www.latticesubsea.com",
    siteName: "Lattice Subsea",
    type: "website",
  },
  icons: {
    icon: [{ url: "/logos/Lattice Subsea Logo.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Inter+Tight:wght@400;500;600;700;800;900&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-black text-ink-50 font-sans">
        {children}
        <div className="grain" aria-hidden="true" />
        <Analytics />
      </body>
    </html>
  );
}
