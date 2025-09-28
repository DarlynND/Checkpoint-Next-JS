import Image from "next/image";
import styles from "@/styles/Home.module.css";
import Layout from "@/components/Layout";

export default function Home() {
  return (
    <Layout title="Home – My Portfolio" description="Welcome to my portfolio">
      <section className={`${styles.hero} card`}>
        <div>
          <span className="badge">Available for work</span>
          <h1 className={styles.h1}>Hi, I’m Your Name</h1>
          <p className={styles.p}>I build delightful digital products—UX, UI, and modern web apps.</p>
          <a className="btn" href="/projects">See Projects</a>
        </div>
        <div className={styles.avatarWrap}>
          <Image src="/avatar.svg" alt="Your portrait" width={200} height={200} priority className={styles.avatar}/>
        </div>
      </section>
    </Layout>
  );
}
