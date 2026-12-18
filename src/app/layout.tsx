import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./globals.css";

const title = "Attaat Ahmad Sherwani | Commercial Leader & Advisor";
const description =
  "Explore Attaat Ahmad Sherwani’s career in IT distribution, commercial leadership and market entry advisory for technology brands in Pakistan.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Attaat Ahmad Sherwani" }],
  openGraph: { title, description, type: "profile", firstName: "Attaat Ahmad", lastName: "Sherwani" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
