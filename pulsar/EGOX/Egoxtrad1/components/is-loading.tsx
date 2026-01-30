import { Loader2 } from "lucide-react";
import React from "react";
import { cn } from "~/lib/utils";

type IsLoadingProps = {
  className?: string;
};

const IsLoading: React.FC<IsLoadingProps> = ({ className }) => {
  return (
    <Loader2 className={cn("size-8 text-primary animate-spin", className)} />
  );
};

export default IsLoading;
