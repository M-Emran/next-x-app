// components/EditMedia.tsx
"use client";

import { useState, useEffect } from "react";
import NextImage from "next/image";
import Image from "./Image";
import type { MediaSettings } from "./Share";

type EditMediaProps = {
  imageSrc: string;
  // Accept the image dimensions as a prop
  imageDimensions: { width: number; height: number }; 
  initialSettings: MediaSettings;
  onSave: (newSettings: MediaSettings) => void;
  onClose: () => void;
};

const EditMedia = ({ imageSrc, imageDimensions, initialSettings, onSave, onClose }: EditMediaProps) => {
  const [settings, setSettings] = useState<MediaSettings>(initialSettings);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const cropOptions = [
    { id: 'original', name: 'Original' },
    { id: 'wide', name: 'Wide' },
    { id: 'square', name: 'Square' },
  ] as const;

  const aspectRatios = {
    wide: 'aspect-video',
    square: 'aspect-square',
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/90 text-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <button onClick={onClose} className="p-2">
          <Image path="x/icons/back.svg" alt="Back" w={20} h={20} />
        </button>
        <h2 className="text-lg font-bold">Media Settings</h2>
        <button
          onClick={() => onSave(settings)}
          className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-black"
        >
          Save
        </button>
      </header>

      {/* --- IMAGE PREVIEW (FIXED) --- */}
      <div className="flex flex-1 items-center justify-center p-4">
        {settings.mediaType === 'original' ? (
          // RENDER FOR 'ORIGINAL': Use width/height, object-contain
          <NextImage
            src={imageSrc}
            alt="Editing preview"
            width={imageDimensions.width}
            height={imageDimensions.height}
            className={`max-h-[70vh] w-auto transition-all duration-300 ${settings.sensitive ? 'blur-2xl' : 'blur-none'}`}
          />
        ) : (
          // RENDER FOR 'WIDE' or 'SQUARE': Use fill with aspect-ratio parent
          <div className={`relative w-full max-w-lg overflow-hidden ${aspectRatios[settings.mediaType]}`}>
            <NextImage
              src={imageSrc}
              alt="Editing preview"
              fill
              className={`object-cover transition-all duration-300 ${settings.sensitive ? 'blur-2xl' : 'blur-none'}`}
            />
          </div>
        )}
      </div>

      {/* --- CONTROLS (NEW DESIGN) --- */}
      <div className="flex items-center justify-center gap-6 py-6">
        {/* Crop Options */}
        {cropOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => setSettings(prev => ({ ...prev, mediaType: option.id }))}
            className={`text-base transition-colors duration-200 hover:text-white ${
              settings.mediaType === option.id ? 'font-bold text-iconBlue' : 'text-textGray'
            }`}
          >
            {option.name}
          </button>
        ))}
        {/* Sensitive Button */}
        <button
          onClick={() => setSettings(prev => ({ ...prev, sensitive: !prev.sensitive }))}
          className={`text-base transition-colors duration-200 hover:text-white ${
            settings.sensitive ? 'font-bold text-iconBlue' : 'text-textGray'
          }`}
        >
          Sensitive
        </button>
      </div>
    </div>
  );
};

export default EditMedia;