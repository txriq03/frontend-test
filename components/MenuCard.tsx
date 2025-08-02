import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import React from "react";

interface MenuCardProps {
  imageUrl: string;
  name: string;
  description: string;
  showButton?: boolean;
}

const MenuCard = ({
  imageUrl,
  name,
  description,
  showButton = false,
}: MenuCardProps) => {
  return (
    <section className="w-[300px] bg-white">
      <Image
        src={imageUrl}
        height={300}
        className="object-cover"
        radius="none"
      />

      {/* Text */}
      <div className="flex flex-col px-4 items-start">
        <p className="font-bold text-lg py-5">{name}</p>
        <p className="text-sm p-0">{description}</p>

        {showButton && (
          <Button
            variant="bordered"
            radius="none"
            size="sm"
            className="font-bold align-left my-2 border-neutral-500"
          >
            Full article
          </Button>
        )}
      </div>
    </section>
  );
};

export default MenuCard;
