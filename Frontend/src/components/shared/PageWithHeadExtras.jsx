import PageHeadExtras from "./PageHeadExtras";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";

/**
 * @param {{ id: string, view?: Record<string, unknown> | null, children: import('react').ReactNode }} props
 */
export default function PageWithHeadExtras({ id, view, children }) {
  return (
    <>
      <PageHeadExtras
        id={id}
        customCss={typeof view?.customCss === "string" ? view.customCss : ""}
        extraSeoHead={resolveExtraSeoHeadFromView(view)}
      />
      {children}
    </>
  );
}
