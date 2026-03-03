import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Подключаем наш локальный шрифт
const benzin = localFont({
  src: "./fonts/Benzin-ExtraBold.ttf", // Убедись, что название файла совпадает точь-в-точь!
  variable: "--font-benzin",
});

export const metadata: Metadata = {
  title: "Для Юлии Владимировны",
  description: "Сайт для лучшего преподавателя",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={`${benzin.variable} font-sans bg-white`}>{children}</body>
    </html>
  );
}