import Container from "@/components/Container";
import ExclusiveOffer from "@/components/ExclusiveOffer";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import OurStory from "@/components/OurStory";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <Menu />
      <OurStory />
      <ExclusiveOffer />
      <OurStory variant="map" />
    </>
  );
}
