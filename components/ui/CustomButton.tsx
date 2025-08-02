import { cn } from "@/lib/utils";
import { Button } from "@heroui/button";
import React, { ReactNode } from "react";

type Size = "sm" | "md" | "lg";
const CustomButton = ({
  children,
  size,
  className,
  onPress,
}: {
  children: ReactNode;
  size?: Size;
  className?: string;
  onPress?: () => void;
}) => {
  return (
    <Button
      variant="bordered"
      className={cn("border-black font-bold", className)}
      radius="none"
      onPress={onPress}
      size={size}
    >
      {children}
    </Button>
  );
};

export default CustomButton;
