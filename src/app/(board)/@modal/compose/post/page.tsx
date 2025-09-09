// app/@modal/(.)compose/post/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "@/components/Image";
import { Bold, Globe, Image as ImageIcon, Film, ListChecks, Smile, CalendarClock, Italic, X } from "lucide-react";

const InterceptedComposePage = () => {
  const [text, setText] = useState("");
  const router = useRouter();

  const actionIcons = [
    { Icon: ImageIcon }, { Icon: Film }, { Icon: ListChecks },
    { Icon: Smile }, { Icon: CalendarClock }
  ];

  return (
    // This is the modal backdrop, clicking it goes back
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center" 
      onClick={() => router.back()}
    >
      {/* 
        This is the actual modal container. 
        e.stopPropagation() prevents clicks inside the modal from closing it.
      */}
      <div 
        className="relative mx-auto mt-10 w-full max-w-xl rounded-2xl bg-background p-4 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <button onClick={() => router.back()} className="p-2 hover:bg-inputGray rounded-full">
            <X size={20} />
          </button>
          <button className="text-sm font-bold text-iconBlue hover:underline">
            Drafts
          </button>
        </div>

        {/* Main Content */}
        <div className="mt-4 flex gap-3">
          <div className="relative h-10 w-10 flex-shrink-0">
            <Image path="x/images/avatar.png" alt="User avatar" w={40} h={40} tr={true} className="rounded-full" />
          </div>
          <div className="w-full">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What is happening?!"
              className="w-full resize-none bg-transparent text-xl outline-none"
              rows={4}
            />
            <button className="flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold text-iconBlue hover:bg-iconBlue/10">
              <Globe size={16} /> Everyone can reply
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-borderGray pt-4">
          <div className="flex items-center gap-1 text-iconBlue">
            {actionIcons.map((item, index) => (
              <button key={index} className="rounded-full p-2 hover:bg-iconBlue/10">
                <item.Icon size={20} />
              </button>
            ))}
            <div className="h-6 w-px bg-borderGray" />
            <button className="rounded-full p-2 hover:bg-iconBlue/10"><Bold size={20} /></button>
            <button className="rounded-full p-2 hover:bg-iconBlue/10"><Italic size={20} /></button>
          </div>
          <button
            disabled={!text.trim()}
            className="rounded-full bg-iconBlue px-5 py-2 font-bold text-white transition-opacity duration-300 hover:opacity-90 disabled:opacity-50"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterceptedComposePage;