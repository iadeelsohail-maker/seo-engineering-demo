import type { Metadata } from "next";
import Nav from "@/components/Nav";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  // Makes relative canonical URLs absolute. Each page sets its own canonical;
  // none is set here, so pages never inherit the home page's canonical.
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Pixelnest Academy",
    default: "Pixelnest Academy: Live Coding and AI Classes for Kids",
  },
  description:
    "Live online coding and AI classes for kids and teens aged 6 to 17, in 1:1 and small-group formats.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="container">{children}</main>
        <footer className="footer">
          Pixelnest Academy is a fictional brand made for an SEO engineering
          demo.
        </footer>
      </body>
    </html>
  );
}
