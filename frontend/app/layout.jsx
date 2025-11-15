import './globals.css';
import ThemeLayout from '../components/ThemeLayout';

export const metadata = {
  title: 'HoMez Game Shop',
  description: 'ซื้อคีย์เกมดิจิทัลและรับทันที',
  icons: {
    icon: 'https://storage.googleapis.com/fastwork-static/7add0349-f625-42d5-8325-b3bea5eb88a6.jpg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <ThemeLayout>{children}</ThemeLayout>
      </body>
    </html>
  );
}
