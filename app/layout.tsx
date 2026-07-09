import "./globals.css";

export const metadata = {
  title: "LashOS | The Lash Academy",
  description: "A premium bilingual learning platform for lash education."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
