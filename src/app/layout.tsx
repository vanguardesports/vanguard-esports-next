import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Vanguard Esports — More Than A Team",
  description: "Official website of Vanguard Esports",
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body><div className="site-shell"><Header/><main>{children}</main><Footer/></div></body></html>;
}
