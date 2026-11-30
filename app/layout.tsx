import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arya Jojare — Aspiring Data Analyst",
  description:
    "BCS graduate and aspiring data analyst based in Chhatrapati Sambhajinagar, turning raw datasets into clear dashboards and confident decisions with Excel, SQL, Power BI and Python.",
  openGraph: {
    title: "Arya Jojare — Aspiring Data Analyst",
    description:
      "Turning raw data into clear dashboards and confident decisions.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E8E4E0" },
    { media: "(prefers-color-scheme: dark)", color: "#141211" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${onest.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-svh font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
