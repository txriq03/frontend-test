"use client";
import useIsMobile from "@/hooks/useIsMobile";
import { menuItems } from "@/lib/data";
import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import {
  NavbarBrand,
  Navbar as HeroBar,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@heroui/navbar";
import Link from "next/link";
import React from "react";
import { FaPhoneAlt } from "react-icons/fa";

const Navbar = () => {
  const isMobile = useIsMobile();
  return (
    <HeroBar
      position="sticky"
      classNames={{
        base: "fixed top-0 bg-transparent text-white",
        wrapper: "max-w-[1500px] mx-auto",
      }}
      isBlurred={false}
    >
      <NavbarContent>
        <NavbarMenuToggle className="sm:hidden" />
        <NavbarBrand>
          <Image
            alt="Logo"
            src={"/assets/svg/izza.svg"}
            width={70}
            radius="none"
            className="invert"
          />
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent
        className="font-bold gap-6 hidden sm:flex"
        justify="center"
      >
        {menuItems.map((item) => (
          <NavbarItem key={item.name}>
            <Link href={item.href}>{item.name}</Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent justify="end">
        <Button
          as={Link}
          href="#"
          className="font-bold text-white"
          variant="light"
          size={isMobile ? "sm" : "md"}
        >
          Contact Us
          <FaPhoneAlt />
        </Button>
      </NavbarContent>

      <NavbarMenu className="bg-blend-saturation">
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link className="w-full" href="#">
              {item.name}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </HeroBar>
  );
};

export default Navbar;
