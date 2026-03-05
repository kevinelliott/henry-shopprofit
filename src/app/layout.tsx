import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopProfit — Job Profitability Intelligence for Auto Repair Shops",
  description: "Know which jobs make you money. Stop losing $30K+/yr to labor leaks and parts markup gaps. Intelligence for independent auto repair shops.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-950 text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
