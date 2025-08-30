import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'รวยทันใจ - หวยออนไลน์ เล่นง่าย จ่ายจริง',
  description: 'เว็บหวยออนไลน์อันดับหนึ่ง เล่นง่าย จ่ายจริง ปลอดภัย 100% สมัครเลย!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
