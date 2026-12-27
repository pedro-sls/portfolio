import type { Metadata, Viewport } from "next";
import { profile } from "@/data/profile";
import { getSiteName, getSiteUrl, siteConfig } from "@/data/site";
import { getHtmlLang } from "@/lib/i18n";
import { getPreferredLocale } from "@/lib/locale";
import { rootFontVariables } from "./fonts";
import "./globals.css";

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#10264A",
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getPreferredLocale();
  const metadata = siteConfig.metadata[locale];
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: metadata.title,
      template: `%s | ${profile.name}`,
    },
    description: metadata.description,
    applicationName: getSiteName(),
    authors: [{ name: profile.name, url: profile.links.github }],
    creator: profile.name,
    publisher: profile.name,
    keywords: [...siteConfig.keywords],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      url: "/",
      siteName: getSiteName(),
      title: metadata.title,
      description: metadata.description,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? ["en_US"] : ["pt_BR"],
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.title,
      description: metadata.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getPreferredLocale();

  return (
    <html
      lang={getHtmlLang(locale)}
      className={`${rootFontVariables} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
