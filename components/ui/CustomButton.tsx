import { Button } from "@heroui/button";
import React, { ReactNode } from "react";

type Size = "sm" | "md" | "lg";
const CustomButton = ({
  children,
  size,
}: {
  children: ReactNode;
  size?: Size;
}) => {
  return (
    <Button
      variant="bordered"
      className="border-black font-bold"
      radius="none"
      size={size}
    >
      {children}
    </Button>
  );
};

export default CustomButton;
