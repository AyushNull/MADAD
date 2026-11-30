import type { Metadata, Viewport } from "next";
import "./globals.css";
import FloatingSOS from "@/components/FloatingSOS";
import BottomNav from "@/components/BottomNav";
import PWARegister from "@/components/PWARegister";

export const metadata: Metadata = {
  title: "MADAD — LPU Emergency Assistance",
  description:
    "Mobile-first life-saving emergency assistance app for Lovely Professional University (LPU) hostellers. One tap. Right person. No delay.",
  manifest: "/manifest.json",
  applicationName: "MADAD",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MADAD",
  },
  icons: {
    icon: [
      { url: "/icons/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0d13",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="bg-graphite-900 text-soft-white min-h-screen flex flex-col antialiased selection:bg-emergency selection:text-white pb-24">
        <PWARegister />
        <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-4 sm:py-6">
          {children}
        </main>
        <FloatingSOS />
        <BottomNav />
      </body>
    </html>
  );
}

