"use client";

import { useState, Suspense } from "react";
import "./globals.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Toast from "../components/Toast";

export default function RootLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <html lang="en">
      <body className="bg-black text-white antialiased selection:bg-red-600/30">
        <div className="flex">
          {/* 1. Sidebar */}
          <Suspense fallback={null}>
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
          </Suspense>

          {/* 2. Main Area - lg:ml-64 creates the space for the sidebar */}
          <div className="flex-1 lg:ml-64 min-h-screen flex flex-col transition-all duration-300">
            
            {/* 3. Header */}
            <Suspense fallback={null}>
              <Header onMenuClick={() => setIsSidebarOpen(true)} />
            </Suspense>

            {/* 4. Page Content with proper padding */}
            <main className="pt-28 pb-10 px-6 md:px-12 max-w-[1600px] mx-auto w-full">
              {children}
            </main>
          </div>
        </div>

        {/* 5. Notifications */}
        <Toast />
      </body>
    </html>
  );
}