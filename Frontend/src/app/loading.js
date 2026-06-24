import PageLoading from "@/components/layouts/PageLoading";

/** Shown while a route segment resolves; keeps footer hidden until content is ready. */
export default function RootLoading() {
  return <PageLoading />;
}
