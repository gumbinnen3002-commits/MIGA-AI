import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MIGA AI",
  description: "Your MIGA AI assistant",
  manifest: "/manifest.webmanifest",
  applicationName: "MIGA AI",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "MIGA" },
  icons: { icon: "/miga-icon.svg", apple: "/miga-icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}<script dangerouslySetInnerHTML={{__html:"if ('serviceWorker' in navigator) { window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {})); }"}} /></body></html>;
}
