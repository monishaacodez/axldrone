import { Work_Sans } from "next/font/google";
import "./globals.scss";
import "@/components/shared/CmsUnavailableState/_cms-unavailable-state.scss";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import Header from "@/components/layouts/Header/HeaderServer";
import SitePageFrame from "@/components/layouts/SitePageFrame";
import AppToastProvider from "@/components/UI/AppToastProvider";
import InquiryQuoteModalProvider from "@/components/forms/InquiryQuoteModalProvider";
import WhatsAppFloat from "@/components/layouts/WhatsAppFloat";
import { getSiteMetadataBase } from "@/lib/siteUrl";
/** Time-based ISR for layout shell (Strapi fetch TTL uses isrRevalidate.js). */
export const revalidate = 60;

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-primary",
  display: "swap",
});

const FALLBACK_SITE_NAME = "AxlDrone";
const FALLBACK_DESCRIPTION =
  "Industrial drone systems and software — configure your stack in Strapi and ship with Next.js.";

const metadataBase = getSiteMetadataBase();

/**
 * Synchronous root metadata — always emitted into `<head>` immediately.
 * Strapi-specific overrides merge from route-level `generateMetadata` (e.g. `page.js`).
 */
export const metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: {
    default: FALLBACK_SITE_NAME,
    template: `%s | ${FALLBACK_SITE_NAME}`,
  },
  description: FALLBACK_DESCRIPTION,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    ...(metadataBase ? { url: metadataBase.origin } : {}),
    siteName: FALLBACK_SITE_NAME,
    title: FALLBACK_SITE_NAME,
    description: FALLBACK_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: FALLBACK_SITE_NAME,
    description: FALLBACK_DESCRIPTION,
  },
};

export default async function RootLayout({ children }) {
  const global = await getGlobal();
  const globalData = global?.data ?? normalizeGlobal({ data: {} });

  return (
    <html
      lang="en"
      className={`${workSans.variable} ${workSans.className}`}
      suppressHydrationWarning
    >
      <body className={workSans.className} suppressHydrationWarning>
        <Header global={globalData} />
        <SitePageFrame global={globalData}>{children}</SitePageFrame>
        <AppToastProvider />
        <InquiryQuoteModalProvider />
        <WhatsAppFloat
          phone={
            globalData.whatsappNumber ||
            process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
          }
        />
      </body>
    </html>
  );
}
