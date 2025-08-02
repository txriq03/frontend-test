import { cn } from "@/lib/utils";
import { ReactNode } from "react";

const Container = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("max-w-[1500px] mx-auto px-6", className)}>
      {children}
    </div>
  );
};

export default Container;
