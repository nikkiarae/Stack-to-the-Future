import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell reading-page">
      <h1>Page not found</h1>
      <p className="page-intro">This address doesn’t lead to a guide. Head back to see what’s available.</p>
      <Link className="action-link action-link-light" href="/#guides">Browse the guides</Link>
    </div>
  );
}
