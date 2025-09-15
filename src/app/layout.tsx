// app/layout.tsx
import "./globals.css";
import RootClient from "./RootClient";

export const metadata = {
  title: "Next.js E-commerce App",
  description: "Full-featured e-commerce app with categories and cart",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <RootClient>{children}</RootClient>
      </body>
    </html>
  );
}
