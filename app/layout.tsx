import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { SiteNav } from "@/components/public/site-nav";

export const metadata: Metadata = {
  title: "Asif Hasan Ansari | Cybersecurity Portfolio",
  description: "Penetration Tester, Bug Bounty Hunter, Cybersecurity Researcher.",
  openGraph: {
    title: "Asif Hasan Ansari",
    description: "Web Security, Recon, Secure Architecture",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SiteNav />
          <main className="min-h-screen">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
