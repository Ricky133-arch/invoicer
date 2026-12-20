import './globals.css';

export const metadata = {
  title: 'Invoicer: invoices for small businesses',
  description: 'Create and share professional invoices in naira.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}