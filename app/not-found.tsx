import Link from "next/link";
export default function NotFound() { return <main className="not-found"><p className="eyebrow">Lost at sea</p><h1>This product has sailed away.</h1><p>The page you asked for does not exist in the Shipyard catalog.</p><Link href="/">Return to the catalog →</Link></main>; }
