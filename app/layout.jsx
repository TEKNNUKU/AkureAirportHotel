import './globals.css';

export const metadata = {
  title: 'Akure Airport Hotel | Your stay begins here',
  description: 'Rooms, celebrations and events close to Akure Airport. Ask about your dates on WhatsApp.',
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#06130e' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=DM+Sans:wght@400;500;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
