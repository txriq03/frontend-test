import React from "react";
import MenuCard from "./MenuCard";

type MenuOption = {
  name: string;
  imageUrl: string;
  description: string;
  showButton?: boolean;
};

const menuOptions: MenuOption[] = [
  {
    name: "Pizza",
    imageUrl: "/assets/img/apizzaimage.jpg",
    description:
      "Tomato sauce, mozzarella, hot dog, caramelised onions, red onions and french's mustard drizzle.",
  },
  {
    name: "Drinks",
    imageUrl: "/assets/img/bpizzaimage.jpg",
    description:
      "Mozzarella, BBQ jackfruit, peppers, red onions, sweetcorn and a BBQ drizzle.",
    showButton: true,
  },
  {
    name: "Calzone",
    imageUrl: "/assets/img/apizzaimage.jpg",
    description:
      "Tomato sauce, mozzarella, hot dog, caramelised onions, red onions and french's mustard drizzle.",
  },
];

const Menu = () => {
  return (
    <section className="bg-secondary pt-25 pb-15 flex items-center flex-col gap-5 px-2 ">
      <p className="text-lg font-bold">Menu</p>

      {/* Tabs */}
      <div className="flex gap-3 md:gap-7 flex-wrap justify-center">
        <Chip name="Pizza" />
        <Chip name="Calzone" />
        <Chip name="Dessert" />
        <Chip name="Drinks" />
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        {menuOptions.map((option: MenuOption) => (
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

const Chip = ({ name }: { name: string }) => {
  return (
    <div className="border-1 border-black py-1 px-4 font-semibold text-sm">
      {name}
    </div>
  );
};

export default Menu;
