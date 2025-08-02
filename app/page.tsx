import Container from "@/components/Container";
import ExclusiveOffer from "@/components/ExclusiveOffer";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import OurStory from "@/components/OurStory";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />

      <div className="space-y-7">
        <Menu />
        <OurStory className="pt-7" />
        <ExclusiveOffer />
        <OurStory variant="map" />
        <Footer />
      </div>
    </>
  );
}
