import React from "react";
import Container from "./ui/Container";
import { Image } from "@heroui/image";
import CustomButton from "./ui/CustomButton";

const ExclusiveOffer = () => {
  return (
    <Container>
      <div className="bg-secondary flex max-h-[300px]">
        <div className="flex-2 flex flex-col gap-4 justify-center px-7 sm:items-start py-5 sm:py-0">
          <p className="bg-white font-bold py-1 px-5 text-sm self-start">
            Exclusive Offer
          </p>
          <p className="text-lg font-bold">
            Sign up to our news letter for exclusive offers for 2020
          </p>

          <CustomButton>Read more</CustomButton>
        </div>

        <div className="">
          <Image
            alt="Pizza"
            src={"/assets/img/apizzaimage.jpg"}
            radius="none"
            className="object-cover max-h-[300px] max-sm:hidden"
          />
        </div>
      </div>
    </Container>
  );
};

export default ExclusiveOffer;
