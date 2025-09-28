import Head from "next/head";
import Nav from "./Nav";

type Props = { title?: string; description?: string; children: React.ReactNode };

export default function Layout({ title="My Portfolio", description="Designer & Developer", children }: Props) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description}/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <link rel="icon" href="/favicon.ico"/>
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Your Name",
            "url": "https://your-domain.com",
            "jobTitle": "UI/UX Designer & Developer"
          })}}
        />
      </Head>
      <Nav />
      <main className="container">{children}</main>
      <footer className="container" style={{opacity:.7, paddingTop:24}}>© {new Date().getFullYear()} Your Name</footer>
    </>
  );
}
