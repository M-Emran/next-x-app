
// components/Interactions.tsx
"use client";

// Import the specific icons you need from lucide-react
import { MessageCircle, Repeat2, Heart, Upload, Bookmark } from 'lucide-react';

type InteractionProps = {
  comments: number;
  reposts: number;
  likes: number;
};

const Interactions = ({ comments, reposts, likes }: InteractionProps) => {
  // An array to easily manage and render the main action buttons
  // The 'Icon' property now holds the actual component from lucide-react
  const actions = [
    {
      name: "Comment",
      Icon: MessageCircle,
      count: comments,
      color: "hover:text-iconBlue",
      bg: "hover:bg-iconBlue/10",
    },
    {
      name: "Repost",
      Icon: Repeat2, // A great icon for 'Repost'
      count: reposts,
      color: "hover:text-iconGreen",
      bg: "hover:bg-iconGreen/10",
    },
    {
      name: "Like",
      Icon: Heart,
      count: likes,
      color: "hover:text-iconPink",
      bg: "hover:bg-iconPink/10",
    },
  ];

  return (
    <div className="mt-2 pt-1">
      <div className="flex items-center justify-between text-sm text-textGray">
        
        {/* Left side actions: Comment, Repost, Like */}
        <div className="flex flex-1 items-center gap-1">
          {actions.map((action) => (
            <button
              key={action.name}
              className={`flex cursor-pointer items-center gap-1.5 rounded-full p-1.5 transition-colors duration-300 ${action.color} ${action.bg}`}
              title={action.name}
            >
              {/* Render the icon component directly */}
              {/* It will automatically inherit the text color from the parent button */}
              <action.Icon size={18} />
              
              {/* Hide count if it is zero */}
              <span className="text-xs pr-2">{action.count > 0 ? action.count : ""}</span>
            </button>
          ))}
        </div>
        
        {/* Right side actions: Bookmark and Share */}
        <div className="flex items-center gap-1">
          <button 
            className="p-2 transition-colors rounded-full duration-200 hover:bg-iconBlue/10 hover:text-iconBlue"
            title="Bookmark"
          >
            <Bookmark size={18} />
          </button>
          <button 
            className="p-2 transition-colors rounded-full duration-200 hover:bg-iconBlue/10 hover:text-iconBlue"
            title="Share"
          >
            {/* The 'Upload' icon is a common replacement for 'Share' */}
            <Upload size={18} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Interactions;