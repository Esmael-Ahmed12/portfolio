import { PortfolioShell } from "@/components/PortfolioShell";
import { buildPersonJsonLd } from "@/data/portfolio";

export default function HomePage() {
  const jsonLd = buildPersonJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioShell />
    </>
  );
}
