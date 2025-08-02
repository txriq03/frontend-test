import React from "react";
import MenuCard from "./MenuCard";
import { menuOptions } from "@/lib/data";
import CustomButton from "./ui/CustomButton";

const Menu = () => {
  return (
    <section className="bg-secondary pt-25 pb-15 flex items-center flex-col gap-5 px-4 ">
      <p className="text-lg font-bold">Menu</p>

      {/* Tabs */}
      <div className="flex gap-3 md:gap-7 flex-wrap justify-center">
        <CustomButton size="sm" className="border-[1px]">
          Pizza
        </CustomButton>
        <CustomButton size="sm" className="border-[1px]">
          Calzone
        </CustomButton>
        <CustomButton size="sm" className="border-[1px]">
          Dessert
        </CustomButton>
        <CustomButton size="sm" className="border-[1px]">
          Drinks
        </CustomButton>
      </div>

      {/* Menu Cards */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        {menuOptions.map((option) => (
          <MenuCard
            key={option.name}
            name={option.name}
            description={option.description}
            imageUrl={option.imageUrl}
            showButton={option.showButton}
          />
        ))}
      </div>
    </section>
  );
};

export default Menu;
