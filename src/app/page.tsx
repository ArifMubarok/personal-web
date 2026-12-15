import Header from "@/components/Header";
import Intro from "@/components/Intro";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

// Order follows how a recruiter reads a CV: who and what, proof, roles, work, credentials, how to reach me.
export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Intro />
        <Experience />
        <Work />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
