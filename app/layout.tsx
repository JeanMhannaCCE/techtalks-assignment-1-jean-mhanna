import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar"; 
import Footer from "./components/Footer"; 

export const metadata: Metadata = {
  title: "DevMinds - Developer Community",
  description: "Assignment 1 Submission",
};

// 🌟 MAKE SURE THIS LINE SAYS EXACTLY: export default function RootLayout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="bg-gray-900 text-gray-100 h-full flex flex-col antialiased">
        
        <Navbar />

        <main className="flex-1 p-8 max-w-5xl w-full mx-auto">
          {children}
        </main>

        <Footer />
        
      </body>
    </html>
  );
}
