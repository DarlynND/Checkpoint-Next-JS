import Link from "next/link";

export default function Nav() {
  return (
    <nav className="container" style={{display:"flex",gap:16,alignItems:"center",justifyContent:"space-between"}}>
      <Link href="/"><strong>MyPortfolio</strong></Link>
      <div style={{display:"flex",gap:16}}>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
