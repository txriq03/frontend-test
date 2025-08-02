import Image from "next/image";
import React from "react";
import Container from "./ui/Container";

const Hero = () => {
  return (
    <section className="w-full h-[800px] relative">
      <Image
        alt="Hero"
        fill
        className="object-cover"
        src={"/assets/img/hero.jpg"}
      />
      <Container className="  z-10 absolute inset-0 text-white font-bold flex flex-col text-[4rem]/16 pb-30">
        <p className="text-balance my-auto max-w-[600px]">
          There is always time for pizza...
        </p>
      </Container>
    </section>
  );
};

export default Hero;
