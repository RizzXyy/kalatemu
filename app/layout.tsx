import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kala Temu — Digital Invitation Studio",
  description:
    "Undangan digital elegan, personal, dan penuh makna untuk setiap momen istimewa. Wujudkan undangan impianmu bersama Kala Temu.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Kala Temu — Digital Invitation Studio",
    description:
      "Undangan digital elegan, personal, dan penuh makna untuk setiap momen istimewa.",
    type: "website",
    locale: "id_ID",
  },
};

const themeInitScript = `
(() => {
  try {
    const root = document.documentElement;
    root.classList.add('js');
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = stored ? stored === 'dark' : prefersDark;
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
  } catch {
    document.documentElement.classList.add('js');
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
