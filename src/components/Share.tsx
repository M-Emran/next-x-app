"use client";

import { useRef, useState } from "react";
import Image from "./Image"; // Your custom ImageKit component
import NextImage from "next/image"; // Next.js component for local previews
import EditMedia from "./EditMedia"; // The modal component

// Define a reusable type for the media settings state
export type MediaSettings = {
  sensitive: boolean;
  mediaType: 'original' | 'square' | 'wide';
};

const Share = () => {
  // State for the temporary local URL of the selected image
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  // State to store the natural dimensions of the user's image
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });

  // State to control the visibility of the EditMedia modal
  const [isEditing, setIsEditing] = useState(false);

  // State for the image's crop and sensitivity settings
  const [mediaSettings, setMediaSettings] = useState<MediaSettings>({
    sensitive: false,
    mediaType: 'original',
  });

  // A ref to programmatically click the hidden file input
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Handles the file selection, creates a preview URL, and reads image dimensions.
   */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
      // Reset settings to default whenever a new image is selected
      setMediaSettings({ sensitive: false, mediaType: 'original' });

      // Create a temporary image in memory to get its natural dimensions
      const img = new window.Image();
      img.onload = () => {
        setImageDimensions({ width: img.naturalWidth, height: img.naturalHeight });
      };
      img.src = url;
    }
  };

  /**
   * Triggers the hidden file input when the image icon is clicked.
   */
  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  /**
   * Callback function passed to the EditMedia modal to update the state here.
   */
  const handleSaveMediaSettings = (newSettings: MediaSettings) => {
    setMediaSettings(newSettings);
    setIsEditing(false); // Close the modal upon saving
  };

  // Configuration for the action icons below the text input
  const shareIcons = [
    { name: "image.svg", action: handleImageClick },
    { name: "gif.svg", action: () => {} },
    { name: "poll.svg", action: () => {} },
    { name: "emoji.svg", action: () => {} },
    { name: "schedule.svg", action: () => {} },
    { name: "location.svg", action: () => {} },
  ];

  // Helper object to map settings to Tailwind aspect-ratio classes
  const aspectRatios = {
    wide: 'aspect-video',
    square: 'aspect-square',
  };

  return (
    <>
      <div className="border-b border-borderGray p-4">
        <div className="flex gap-4">
          {/* User Avatar */}
          <div className="relative h-10 w-10 flex-shrink-0">
            <Image
              path="x/images/avatar.png"
              alt="User Avatar"
              w={40}
              h={40}
              tr={true}
              className="rounded-full"
            />
          </div>

          {/* Form Content */}
          <div className="w-full">
            <input
              type="text"
              placeholder="What is happening?!"
              className="w-full bg-transparent text-xl outline-none"
            />

            {/* Image Preview Section */}
            {imagePreview && (
              <div className="relative mt-4">
                {mediaSettings.mediaType === 'original' ? (
                  // Render for 'original': Use width/height props
                  <NextImage
                    src={imagePreview}
                    alt="Selected image preview"
                    width={imageDimensions.width}
                    height={imageDimensions.height}
                    className={`max-h-[500px] w-full rounded-2xl object-cover transition-all duration-300 ${mediaSettings.sensitive ? 'blur-2xl' : 'blur-none'}`}
                  />
                ) : (
                  // Render for 'wide' or 'square': Use fill prop with an aspect-ratio parent
                  <div className={`overflow-hidden rounded-2xl ${aspectRatios[mediaSettings.mediaType]}`}>
                    <NextImage
                      src={imagePreview}
                      alt="Selected image preview"
                      fill
                      className={`object-cover transition-all duration-300 ${mediaSettings.sensitive ? 'blur-2xl' : 'blur-none'}`}
                    />
                  </div>
                )}
                {/* Edit Button Overlay */}
                <button
                  onClick={() => setIsEditing(true)}
                  className="absolute left-2 top-2 rounded-md bg-black/70 px-3 py-1 text-sm font-semibold text-white transition-transform hover:scale-105"
                >
                  Edit
                </button>
              </div>
            )}

            {/* Action Icons & Post Button */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-1">
                {shareIcons.map((icon) => (
                  <button
                    key={icon.name}
                    onClick={icon.action}
                    className="cursor-pointer rounded-full p-2 transition-colors duration-200 hover:bg-iconBlue/10"
                  >
                    <Image
                      path={`x/icons/${icon.name}`}
                      alt={icon.name.split(".")[0]}
                      w={20}
                      h={20}
                    />
                  </button>
                ))}
              </div>
              <button className="rounded-full bg-iconBlue px-5 py-2 font-bold text-white transition-opacity duration-300 hover:opacity-90 disabled:opacity-50">
                Post
              </button>
            </div>
          </div>
        </div>
        
        {/* The actual file input, hidden from view */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Conditionally render the Edit Media Modal */}
      {isEditing && imagePreview && (
        <EditMedia
          imageSrc={imagePreview}
          imageDimensions={imageDimensions}
          initialSettings={mediaSettings}
          onSave={handleSaveMediaSettings}
          onClose={() => setIsEditing(false)}
        />
      )}
    </>
  );
};

export default Share;