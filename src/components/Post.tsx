// components/Post.tsx
import Image from "./Image";
import Interactions from "./Interactions"; // Used for feed/comment view
import { MoreHorizontal } from "lucide-react";

// The component's props, with the new optional 'type'
type PostProps = {
  type?: 'status' | 'comment';
};

const Post = ({ type = 'comment' }: PostProps) => {
  // --- Hardcoded Data ---
  const userName = "Lama Dev";
  const userHandle = "@lamaWebDev";
  const timestamp = "1 day ago";
  const postText = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum, animi. Laborum commodi aliquam alias molestias odio, ab in, reprehenderit excepturi temporibus, ducimus necessitatibus fugiat iure nam voluptas soluta pariatur inventore.";
  const imagePath = "x/images/post.jpeg";

  return (
    <div className="flex gap-3 border-b border-borderGray p-4">
      {/* --- AVATAR COLUMN --- */}
      <div className="flex-shrink-0">
        <div className="relative h-10 w-10">
          <Image
            path="x/images/avatar.png"
            alt="User Avatar"
            w={40}
            h={40}
            tr={true}
            className="rounded-full"
          />
        </div>
      </div>

      {/* --- CONTENT COLUMN --- */}
      <div className="flex-1">
        {/* Post Header */}
        <div className="flex items-start justify-between">
          {/* USER INFO: Conditionally stacks for 'status' type */}
          <div 
            className={`flex text-[15px] ${type === 'status' ? 'flex-col' : 'flex-row items-center gap-2'}`}
          >
            <span className="font-bold hover:underline cursor-pointer">{userName}</span>
            <span className="text-textGray">{userHandle}</span>
          </div>
          <button className="cursor-pointer rounded-full p-2 text-textGray transition-colors duration-300 hover:bg-iconBlue/10">
            <MoreHorizontal size={18} />
          </button>
        </div>

        {/* Post Body Text */}
        <p className="mt-1 text-[15px]">{postText}</p>

          <Image
            path={imagePath}
            alt="Post image"
            w={500}
            h={500}
            
            
          />
        

        {/* Timestamp (only for 'status' type) */}
        {type === 'status' && (
          <div className="py-4 text-[15px] text-textGray">
            <span>8:41 PM · Dec 5, 2024</span>
          </div>
        )}

        {/* Interactions */}
        <div className={type === 'status' ? '' : 'mt-3'}>
          {/* We use the same Interactions component for both for simplicity */}
          <Interactions comments={157} reposts={157} likes={157} />
        </div>
      </div>
    </div>
  );
};

export default Post;