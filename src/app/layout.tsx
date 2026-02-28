import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { TaskProvider } from "@/context/task-context";
import { DataProvider } from "@/providers/data-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PharmaWorkspace",
  description: "Plateforme de collaboration pour officines",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-full flex overflow-hidden bg-background text-foreground`}
      >
        <TaskProvider>
          <DataProvider>
            <Sidebar />
            <div className="flex flex-1 flex-col h-full overflow-hidden">
              <Header />
              <main className="flex-1 overflow-auto p-6 bg-secondary/10">
                {children}
              </main>
            </div>
          </DataProvider>
        </TaskProvider>
      </body>
    </html>
  );
}
