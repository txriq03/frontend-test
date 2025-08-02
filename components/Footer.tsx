import React from "react";
import Container from "./ui/Container";
import { Image } from "@heroui/image";
import { socialLinks } from "@/lib/data";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 mt-10">
      <Container className="flex flex-col md:flex-row gap-10">
        <div className="flex flex-col justify-between gap-10 flex-1/2">
          <div>
            <Image
              alt="Logo"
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
          <div className="flex flex-col md:flex-row gap-2">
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
      <p className="text-2xl font-bold pt-1">01234 567890</p>
    </div>
  );
};

const FollowUs = () => {
  return (
    <div className="flex-col gap-2 flex-1">
      <p className="font-bold">Follow Us</p>
      <div className="h-[1px] bg-gray-300 w-full" />

      <div className="flex w-full  gap-3 lg:gap-8 py-2  items-center">
        {socialLinks.map((social) => (
          <div
            className="h-[30px] w-[30px]  grid place-items-center cursor-pointer"
            key={social.name}
          >
            <Image
              key={social.name}
              src={social.iconSrc}
              className="invert"
              radius="none"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
export default Footer;
