import Link from "next/link";
import { type TopicTag, tags } from "@/content/tags";

export function TopicLinks({ topics }: { topics: TopicTag[] }) {
  return (
    <ul className="topic-links" aria-label="Topics">
      {topics.map((topic) => (
        <li key={topic}><Link href={`/guides?tag=${topic}`}>{tags[topic]}</Link></li>
      ))}
    </ul>
  );
}
