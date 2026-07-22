import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Athena's First Birthday | Birthday Invitation",
  description:
    "Join us for a magical celebration as Athena turns one! A beautiful, elegant first birthday party invitation.",
  keywords: ['birthday', 'invitation', 'first birthday', 'celebration'],
  openGraph: {
    title: "Athena's First Birthday",
    description:
      'Join us for a magical celebration as Athena turns one!',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-cream overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}