import "./globals.css";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";
import Sidebar from "./Sidebar";

export const metadata = {
  metadataBase: new URL("https://finance-tracker-vercel-app.vercel.app"),
  title: "Finance Tracker",
  description: "Track spending, manage budgets, and understand your finances.",
  openGraph: {
    title: "Finance Tracker",
    description: "Track spending, manage budgets, and understand your finances.",
    url: "/",
    siteName: "Finance Tracker",
    images: [
      {
        url: "/finance-tracker-opengraph.png",
        width: 1200,
        height: 630,
        alt: "Finance Tracker",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finance Tracker",
    description: "Track spending, manage budgets, and understand your finances.",
    images: ["/finance-tracker-opengraph.png"],
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="en">
      <body>
        {user ? (
          <div className="layout">
            <Sidebar email={user.email ?? ""} />
            <div className="content">{children}</div>
          </div>
        ) : (
          <div className="content" style={{ maxWidth: 480, margin: "0 auto" }}>
            {children}
          </div>
        )}
      </body>
    </html>
  );
}
