
import "./globals.css";

export const metadata = {
  title: "Amila Rahman — Full-Stack Web Developer",
  description: "Portfolio of Jannat Amila Rahman, Full-Stack Web Developer building thoughtful, robust, and scalable digital products.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Amila Rahman — Full-Stack Web Developer",
    description: "Full-Stack Web Developer building thoughtful, robust, and scalable digital products.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amila Rahman — Full-Stack Web Developer",
    description: "Full-Stack Web Developer building thoughtful, robust, and scalable digital products.",
  },
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground selection:bg-primary/20 selection:text-primary min-h-screen">
        {children}
      </body>
    </html>
  );
}

