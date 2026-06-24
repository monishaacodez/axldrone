import { Suspense } from "react";
import Footer from "@/components/layouts/Footer";
import FooterGate from "@/components/layouts/Footer/FooterGate";
import PageLoading from "@/components/layouts/PageLoading";

/**
 * Waits for the active route slot before emitting the footer.
 *
 * Without `await children`, the footer is a sync Server Component sibling of
 * `{children}`. React/Next can stream/commit `#site-footer` while the async
 * page (e.g. `/about/overview`) is still fetching — the footer paints first.
 */
async function PageAndFooter({ children, global }) {
  const page = await children;

  return (
    <>
      {page}
      <FooterGate>
        <Footer global={global} />
      </FooterGate>
    </>
  );
}

/**
 * @param {{ children: React.ReactNode, global: Record<string, unknown> }} props
 */
export default function SitePageFrame({ children, global }) {
  return (
    <Suspense fallback={<PageLoading />}>
      <PageAndFooter global={global}>{children}</PageAndFooter>
    </Suspense>
  );
}
