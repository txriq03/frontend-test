import React from "react";
import Container from "./Container";
import { Image } from "@heroui/image";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10">
      <Container className="flex flex-col sm:flex-row gap-10">
        <div className="flex flex-col justify-between gap-10 flex-1/2">
          <div>
            <Image
              src={"/assets/svg/izza.svg"}
              className="invert"
              radius="none"
              width={100}
            />
          </div>

          <p className="text-sm">
            @IZZA is a company limited by guarantee registered in England and
            Wales
          </p>
        </div>

        <div className="flex flex-col justify-between flex-1/2">
          <div className="flex flex-col sm:flex-row gap-2">
            <ContactUs />
            <FollowUs />
          </div>

          {/* <div className="flex gap-2">
            <p>Made by</p>
            <Image
              src={"/assets/img/cloudfy.jpg"}
              height={100}
              className="object-cover"
            />
          </div> */}
        </div>
      </Container>
    </footer>
  );
};

const ContactUs = () => {
  return (
    <div className="flex-col gap-2 flex-1">
      <p className="font-bold">Contact Us</p>
      <div className="h-[1px] bg-gray-300 w-full" />
      <p className="text-xl font-bold pt-1">01234 567890</p>
    </div>
  );
};

const FollowUs = () => {
  return (
    <div className="flex-col gap-2 flex-1">
      <p className="font-bold">Follow Us</p>
      <div className="h-[1px] bg-gray-300 w-full" />
      <p className="text-xl font-bold pt-1">01234 567890</p>
    </div>
  );
};
export default Footer;
