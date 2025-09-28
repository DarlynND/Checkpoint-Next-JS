import Layout from "@/components/Layout";

export default function About() {
  return (
    <Layout title="About – My Portfolio" description="About me">
      <div className="grid">
        <section className="card">
          <h2>About</h2>
          <p>I’m a designer/developer focused on accessible, performant UIs.</p>
        </section>
        <section className="card">
          <h3>Skills</h3>
          <ul>
            <li>Next.js, React, TypeScript</li>
            <li>UI/UX, Prototyping, Design Systems</li>
            <li>Node.js, REST/JSON, basic DevOps</li>
          </ul>
        </section>
      </div>
    </Layout>
  );
}
