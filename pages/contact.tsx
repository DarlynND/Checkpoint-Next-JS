import Layout from "@/components/Layout";

export default function Contact() {
  return (
    <Layout title="Contact – My Portfolio" description="Contact me">
      <section className="card">
        <h2>Contact</h2>
        <p>Email: <a href="mailto:you@example.com">you@example.com</a></p>
        <p>LinkedIn: <a href="https://linkedin.com/in/your-handle" target="_blank" rel="noreferrer">your-handle</a></p>
      </section>
    </Layout>
  );
}
