import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Tangerine } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const tangerine = Tangerine({
  variable: "--font-tangerine",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Лесной — кафе-бар в Бишкеке | Авторская европейская кухня',
  description:
    'Самый зелёный кафе-бар в Бишкеке. Авторская европейская кухня, уютная атмосфера и сад внутри города. Ибраимова 70.',
  keywords: [
    'Лесной Бишкек',
    'кафе Бишкек',
    'ресторан Бишкек',
    'европейская кухня Бишкек',
    'lesnoy.kg',
  ],
  openGraph: {
    title: 'Лесной — кафе-бар в Бишкеке',
    description:
      'Самый зелёный кафе-бар в Бишкеке. Авторская европейская кухня.',
    type: 'website',
    locale: 'ru_RU',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cormorant.variable} ${inter.variable} ${tangerine.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-cream selection:bg-gold selection:text-deep">
        {children}
      </body>
    </html>
  );
}
