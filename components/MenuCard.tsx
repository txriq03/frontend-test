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
    <div className=" w-full sm:max-w-[300px] flex sm:flex-col bg-white">
      <div className="flex-1/2">
        <Image
          src={imageUrl}
          className="object-cover w-full h-full"
          radius="none"
        />
      </div>

      {/* Text */}
      <div className="flex flex-col px-4 items-start flex-1/2">
        <p className="font-bold text-lg py-5">{name}</p>
        <p className="max-[400px]:text-[0.7rem] text-sm  mb-2 max-[380px]:line-clamp-3">
          {description}
        </p>

        {showButton && (
          <Button
            variant="bordered"
            radius="none"
            size="sm"
            className="font-bold align-left mb-2 border-neutral-500"
          >
            Full article
          </Button>
        )}
      </div>
    </div>
  );
};

export default MenuCard;
