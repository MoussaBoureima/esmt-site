"use client";

import { UploadCloud } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useUploadImage, useUploadLocalityLogo } from "~/hooks/mutations";

interface ImageDropzoneProps {
  className?: string;
  uploadedImage: string | null;
  setUploadedImage: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function ImageDropzone({
  uploadedImage,
  setUploadedImage,
  className = "",
}: ImageDropzoneProps) {
  const [fileName, setFileName] = useState<string | null>(null);

  const { mutate: upload, isPending, isSuccess } = useUploadImage();
  const {
    mutate: uploadLogo,
    isPending: logoPending,
    isSuccess: logoSuccess,
  } = useUploadLocalityLogo();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      setUploadedImage(event.target?.result as string);
    };

    reader.readAsDataURL(file);
    setFileName(file.name);
  }, []);

  useEffect(() => {
    if (uploadedImage && fileName) {
      upload({
        file: uploadedImage.split(",")[1],
        name: fileName,
      });
    }
  }, [uploadedImage, fileName]);

  const options = {
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif"],
    },
    maxSize: 1024 * 1024 * 5,
    multiple: false,
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone(options);

  return (
    <div className={`w-full max-w-md mx-auto ${className}`}>
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive
            ? "border-primary bg-primary/10"
            : "border-gray-300 hover:border-primary"
        }`}
      >
        <input disabled={isPending || logoPending} {...getInputProps()} />
        {uploadedImage ? (
          <div>
            <img
              src={uploadedImage}
              alt="Uploaded preview"
              className="max-h-48 mx-auto mb-4"
            />
          </div>
        ) : (
          <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
        )}
        <p className="mt-2 text-sm text-gray-600">
          {(isDragActive && isSuccess) || (isDragActive && logoSuccess)
            ? "Image téléchargée avec succès ! Vous pouvez télécharger une autre image"
            : "Cliquer ou Glisser-déposer l'image ici..."}
        </p>
        {fileName && <p className="mt-1 text-xs text-gray-500">{fileName}</p>}
        <p className="mt-2 text-sm text-red-400">
          Max {options.maxSize / 1024 / 1024} Mo
        </p>
      </div>
    </div>
  );
}
