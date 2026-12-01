import { ExternalLink, Wrench } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { toolCategories, tools } from "@/content/tools";
import { pageMetadata } from "@/lib/site";

const description = "Find tools for inspecting HTTP responses, checking search visibility, and measuring page performance.";

export const metadata = pageMetadata({ title: "Developer tools", description, path: "/tools" });

export default function ToolsPage() {
  return (
    <div className="shell guide-page tools-page">
      <Breadcrumbs items={[{ label: "Tools", path: "/tools" }]} />
      <header className="page-heading">
        <span className="topic-icon"><Wrench size={24} aria-hidden="true" /></span>
        <h1>Developer tools</h1>
        <p className="page-intro">{description}</p>
      </header>
      {toolCategories.map((category) => (
        <section className="tool-section" key={category}>
          <h2>{category}</h2>
          <ul className="tools-grid">
            {Object.values(tools).filter((tool) => tool.category === category).map((tool) => (
              <li key={tool.name}>
                <a className="panel tool-card pressable-card" href={tool.url}>
                  <h3>{tool.name}<ExternalLink size={17} aria-hidden="true" /></h3>
                  <p>{tool.description}</p>
                  <span className="card-open" aria-hidden="true">Open tool</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
