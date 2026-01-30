import React from "react";
import { useKeyboardShortcut } from "~/hooks/useKeyboardShortcut";
import { cn } from "~/lib/utils";

type LightboxProps = {
  imageSrc: string;
  altText?: string;
  className?: string;
};

const Lightbox: React.FC<LightboxProps> = ({
  imageSrc,
  altText,
  className,
}) => {
  const [isLightboxOpen, setLightboxOpen] = React.useState(false);

  useKeyboardShortcut({
    key: "Escape",
    onKeyPressed: () => {
      setLightboxOpen(false);
    },
  });

  if (!isLightboxOpen) {
    return (
      <img
        src={imageSrc}
        alt={altText}
        className={cn("w-28 h-full aspect-square cursor-pointer", className)}
        onClick={() => setLightboxOpen(true)}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75">
      <div className="relative w-full h-full flex items-center justify-center">
        <img
          src={imageSrc}
          alt={altText}
          className="size-96 md:w-1/2 md:h-1/2"
        />
        <button
          onClick={() => setLightboxOpen(false)}
          className="absolute top-2 right-2 bg-white text-black rounded-full px-4 py-2"
        >
          Fermer
        </button>
      </div>
    </div>
  );
};

export default Lightbox;
