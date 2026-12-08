import SiteHeader from "@/components/layout/SiteHeader";
import SmoothScroll from "@/components/animations/SmoothScroll";
import { lorem } from "@/data/placeholder-content";

export default async function PlaceholderPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const title = slug
    .split("-")
    .map(word =>
      word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");

  return (
    <>
      <SmoothScroll />
      <SiteHeader />

      <main>
        <section
          style={{
            background: "#eeeeee",
            minHeight: "340px",
            display: "grid",
            placeItems: "center"
          }}
        >
          <h1>{title}</h1>
        </section>

        <section
          className="container"
          style={{
            paddingBlock: "80px",
            minHeight: "500px"
          }}
        >
          <h2>{title}</h2>
          <p style={{ marginTop: "24px" }}>
            {lorem.long}
          </p>
        </section>
      </main>
    </>
  );
}
