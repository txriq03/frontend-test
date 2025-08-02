import Container from "@/components/Container";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="w-full h-[800px] relative">
        <Image
          alt="Hero"
          fill
          className="object-cover"
          src={"/assets/img/hero.jpg"}
        />
        <Container className="  z-10 absolute inset-0 text-white font-bold flex flex-col text-[4rem]/16 pb-30">
          <p className="text-balance my-auto max-w-[500px]">
            There is always time for pizza...
          </p>
        </Container>
      </div>
    </>
  );
}
