// app/post/[id]/page.tsx
import Post from "@/components/Post";
import CommentInput from "@/components/CommentInput";
import { ArrowLeft } from "lucide-react";

const SinglePostPage = () => {
  return (
    <div>
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 flex items-center gap-4 border-b border-borderGray bg-background/80 p-2 backdrop-blur-md">
        <button>
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold">Post</h1>
      </div>

      {/* Main Post: Rendered in "status" mode */}
      <Post type="status" />

      {/* Reply Input */}
      <CommentInput />

      {/* Replies to the post: Rendered in the default "comment" mode */}
      <Post />
      <Post />
    </div>
  );
};

export default SinglePostPage;