import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

import { Loader2 } from "lucide-react";
import React from "react";

interface SubmitButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
  className?: string;
  submittingText?: string
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "success"
    | "actionButtons"
    | null
    | undefined;
}

export const SubmitButton = ({
  children,
  isLoading,
  className,
  variant,
  submittingText = "Submitting",
  ...props
}: SubmitButtonProps) => {
  return (
    <Button
      type="submit"
      disabled={isLoading}
      className={cn("bg-ecobank-sidebar hover:bg-[#005573] text-white", className)}
      variant={variant}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center gap-3">
          <Loader2 className=" h-4 w-4 animate-spin " />
          {submittingText}
        </div>
      ) : (
        <>{children}</>
      )}
    </Button>
  );
};
