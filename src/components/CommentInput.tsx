// components/CommentInput.tsx
"use client";

import Image from "./Image";

const CommentInput = () => {
  return (
    <div className="flex items-center gap-3 border-b border-borderGray px-4 py-3">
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
      <div className="flex-1">
        <input 
          type="text" 
          placeholder="Post your reply"
          className="w-full bg-transparent text-lg outline-none placeholder:text-textGray"
        />
      </div>
      <button className="rounded-full bg-white px-5 py-2 font-bold text-black transition-opacity hover:opacity-80 disabled:opacity-50">
        Reply
      </button>
    </div>
  );
};

export default CommentInput;