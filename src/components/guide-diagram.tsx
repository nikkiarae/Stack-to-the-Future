import { FlowDiagram } from "@/components/flow-diagram";
import { TokenBudget } from "@/components/token-budget";
import { FunnelDemo } from "@/components/funnel-demo";
import { CrawlControls, SearchPreview } from "@/components/lesson-demos";
import { diagrams } from "@/content/diagrams";
import type { DemoId } from "@/content/types";

export function GuideDiagram({ id }: { id: DemoId }) {
  if (id === "token-budget") return <TokenBudget />;
  if (id === "funnel") return <FunnelDemo />;
  if (id === "crawl-controls") return <CrawlControls />;
  if (id === "search-preview") return <SearchPreview />;
  return <FlowDiagram {...diagrams[id]} />;
}
