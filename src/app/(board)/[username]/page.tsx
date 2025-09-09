// app/profile/page.tsx
import Image from "@/components/Image";
import Post from "@/components/Post";
import { ArrowLeft, CalendarDays, Mail, MapPin, MoreHorizontal, Repeat2, Search } from "lucide-react";

const ProfilePage = () => {
  return (
    <div>
      {/* --- STICKY HEADER --- */}
      <div className="sticky top-0 z-10 flex items-center gap-4 border-b border-borderGray bg-background/80 p-2 backdrop-blur-md">
        <button>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-lg font-bold">Lama Dev</h1>
          <p className="text-xs text-textGray">12 posts</p>
        </div>
      </div>

      {/* --- PROFILE INFO SECTION --- */}
      <div>
        {/* Cover and Avatar */}
        <div className="relative">
          {/* Cover Image */}
          <div className="relative aspect-[3/1] w-full">
            <Image
              path="x/images/cover.jpg"
              alt="Cover image"
              w={600}
              h={200}
              tr={true}
              className="object-cover"
            />
          </div>
          {/* Avatar Image (Overlapping) */}
          <div className="absolute bottom-0 left-4 -translate-y-1/2">
            <div className="relative h-32 w-32">
              <Image
                path="x/images/avatar.png"
                alt="User avatar"
                w={128}
                h={128}
                tr={true}
                className="rounded-full border-4 border-background"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-2 px-4 pt-4">
          <button className="rounded-full border border-textGray p-2 transition-colors hover:bg-borderGray">
            <MoreHorizontal size={20} />
          </button>
          <button className="rounded-full border border-textGray p-2 transition-colors hover:bg-borderGray">
            <Search size={20} />
          </button>
          <button className="rounded-full border border-textGray p-2 transition-colors hover:bg-borderGray">
            <Mail size={20} />
          </button>
          <button className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-black transition-opacity hover:opacity-80">
            Follow
          </button>
        </div>

        {/* User Details */}
        <div className="flex flex-col gap-2 p-4">
          <div>
            <h1 className="text-xl font-bold">Lama Dev</h1>
            <p className="text-textGray">@lamaWebDev</p>
          </div>
          <p>Lama Dev Youtube Channel</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-textGray">
            <div className="flex items-center gap-1">
              <MapPin size={16} /> USA
            </div>
            <div className="flex items-center gap-1">
              <CalendarDays size={16} /> Joined May 2021
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div>
              <span className="font-bold">100</span> <span className="text-textGray">Followers</span>
            </div>
            <div>
              <span className="font-bold">100</span> <span className="text-textGray">Following</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- USER'S POST FEED --- */}
      <div className="mt-4 border-t border-borderGray">
        <div className="flex items-center gap-2 p-4 text-sm text-textGray">
          <Repeat2 size={16} />
          <span>Lama Dev reposted</span>
        </div>
        
        {/* Render a couple of posts as requested */}
        <Post />
        <Post />
      </div>
    </div>
  );
};

export default ProfilePage;