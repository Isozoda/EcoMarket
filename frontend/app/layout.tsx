import type { Metadata } from 'next';
import './globals.css';
import Providers from '../components/Providers';

export const metadata: Metadata = {
  title: 'Эко Маркет — Маҳсулоти табиӣ барои ҳар як хона',
  description: 'Сабзавот, мева, ширӣ ва дигар маҳсулоти тару тоза бо нархи беҳтарин ва таҳвили зуд дар Душанбе.',
  openGraph: {
    title: 'Эко Маркет — Маҳсулоти табиӣ барои ҳар як хона',
    description: 'Сабзавот, мева, ширӣ ва дигар маҳсулоти тару тоза бо нархи беҳтарин.',
    images: ['/images/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tg">
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
