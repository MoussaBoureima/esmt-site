"use client";

import { UploadCloud, Video } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useUploadVideo } from "~/hooks/mutations";

interface VideoDropzoneProps {
  className?: string;
  uploadedVideo: string | null;
  setUploadedVideo: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function VideoDropzone({
  uploadedVideo,
  setUploadedVideo,
  className = "",
}: VideoDropzoneProps) {
  const [videoName, setVideoName] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { mutate: upload, isPending, isSuccess } = useUploadVideo();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      setUploadedVideo(event.target?.result as string);
    };

    reader.readAsDataURL(file);
    setVideoName(file.name);
  }, []);

  useEffect(() => {
    if (uploadedVideo && videoName) {
      upload({
        file: uploadedVideo.split(",")[1],
        name: videoName,
      });
    }
  }, [uploadedVideo, videoName]);

  // console.log("uploadedVideo", uploadedVideo);

  const options = {
    onDrop,
    accept: {
      "video/*": [".mp4", ".webm", ".ogg"],
    },
    maxSize: 1024 * 1024 * 10,
    multiple: false,
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone(options);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  };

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
        <input disabled={isPending} {...getInputProps()} />
        {uploadedVideo ? (
          <div className="relative">
            <video
              ref={videoRef}
              src={uploadedVideo}
              className="max-h-48 mx-auto mb-4 cursor-pointer"
              onClick={handlePlayPause}
            />
            <button
              className="absolute top-2 right-2 bg-black bg-opacity-50 text-white p-1 rounded-full"
              onClick={handlePlayPause}
            >
              <Video className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
        )}
        <p className="mt-2 text-sm text-gray-600">
          {isDragActive ? "Cliquez ou Glisser-déposer la vidéo ici..." : ""}
        </p>
        {uploadedVideo && isSuccess && (
          <div>
            <p className="mt-2 text-sm text-gray-600">
              Vidéo téléchargée avec succès ! Vous pouvez en télécharger une
              autre pour la remplacer.
            </p>
            <p className="mt-1 text-xs text-gray-500">{videoName}</p>
          </div>
        )}
        <p className="mt-2 text-sm text-red-400">
          Max {options.maxSize / 1024 / 1024} Mo
        </p>
      </div>
    </div>
  );
}
