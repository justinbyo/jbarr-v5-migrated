import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrackRecord from "@/components/TrackRecord";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="home">
      <Header />
      <main>
        <Hero />
        <TrackRecord />
        <Services />
        <CaseStudies />
        <Process />
        <About />
      </main>
      <Contact />
      <Footer />
    </div>
  );
}
