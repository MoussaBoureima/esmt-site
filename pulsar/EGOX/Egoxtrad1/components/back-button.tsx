"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "~/lib/navigation";
import React from "react";
import { cn } from "~/lib/utils";

type BackButtonProps = {
  className?: string;
};

const BackButton: React.FC<BackButtonProps> = ({ className }) => {
  const router = useRouter();

  return (
    <ChevronLeft
      className={cn("h-4 w-4 text-indigo-400 cursor-pointer", className)}
      onClick={() => router.back()}
    />
  );
};

export default BackButton;
