"use client";
import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import {
  NavbarBrand,
  Navbar as HeroBar,
  NavbarContent,
  NavbarItem,
} from "@heroui/navbar";
import Link from "next/link";
import React from "react";
import { FaPhoneAlt } from "react-icons/fa";

const Navbar = () => {
  return (
    <HeroBar
      position="sticky"
      classNames={{
        base: "fixed top-0 bg-transparent text-white",
        wrapper: "max-w-[1500px] mx-auto",
      }}
      isBlurred={false}
    >
      <NavbarBrand>
        <Image
          src={"/assets/svg/izza.svg"}
          width={70}
          radius="none"
          className="invert"
        />
        {/* <Izza /> */}
      </NavbarBrand>

      <NavbarContent className="font-bold gap-6" justify="center">
        <NavbarItem>
          <Link href="#">Menu</Link>
        </NavbarItem>
        <NavbarItem>
          <Link href="#">Family</Link>
        </NavbarItem>
        <NavbarItem>
          <Link href="#">Find Us</Link>
        </NavbarItem>
      </NavbarContent>

      <NavbarContent justify="end">
        <Button
          as={Link}
          href="#"
          className="font-bold text-white"
          variant="light"
        >
          Contact Us
          <FaPhoneAlt />
        </Button>
      </NavbarContent>
    </HeroBar>
  );
};

export default Navbar;
