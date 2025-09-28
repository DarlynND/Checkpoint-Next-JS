import Image from "next/image";
import Layout from "@/components/Layout";
import type { GetServerSideProps } from "next";

type Project = { id: string; title: string; excerpt: string; image: string; url?: string; tags: string[] };

type Props = { projects: Project[] };

export default function Projects({ projects }: Props) {
  return (
    <Layout title="Projects – My Portfolio" description="Selected work">
      <h2 style={{marginBottom:12}}>Projects</h2>
      <div className="grid" style={{gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))"}}>
        {projects.map(p => (
          <article key={p.id} className="card">
            <div style={{borderRadius:12,overflow:"hidden"}}>
              <Image src={p.image} alt={p.title} width={800} height={600}/>
            </div>
            <h3 style={{margin:"12px 0 6px"}}>{p.title}</h3>
            <p style={{color:"var(--muted)"}}>{p.excerpt}</p>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:8}}>
              {p.tags.map(t => <span key={t} className="badge">{t}</span>)}
            </div>
            {p.url && <p style={{marginTop:12}}><a className="btn" href={p.url} target="_blank" rel="noreferrer">View</a></p>}
          </article>
        ))}
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  const projects: Project[] = [
    {
      id: "p1",
      title: "E-commerce UI Revamp",
      excerpt: "Redesigned flows and built a blazing-fast storefront.",
      image: "/projects/proj1.svg",
      url: "https://example.com",
      tags: ["Next.js","UX","A11y"]
    },
    {
      id: "p2",
      title: "Travel App Concept",
      excerpt: "End-to-end prototype with interactive maps.",
      image: "/projects/proj2.svg",
      tags: ["Prototype","Maps","Design System"]
    }
  ];
  return { props: { projects } };
};
