// components/Leftbar.tsx
import Link from "next/link";
import Image from "./Image"; // Assuming your Image component is in components/Image.tsx

const menuList = [
  { id: 1, name: "Home", link: "/", icon: "home.svg" },
  { id: 2, name: "Explore", link: "/", icon: "explore.svg" },
  { id: 3, name: "Notifications", link: "/", icon: "notification.svg" },
  { id: 4, name: "Messages", link: "/", icon: "message.svg" },
  { id: 5, name: "Bookmarks", link: "/", icon: "bookmark.svg" },
  { id: 6, name: "Jobs", link: "/", icon: "job.svg" },
  { id: 7, name: "Communities", link: "/", icon: "community.svg" },
  { id: 9, name: "Profile", link: "/", icon: "profile.svg" },
  { id: 10, name: "More", link: "/", icon: "more.svg" },
];

const Leftbar = () => {
  return (
    // The main container for the sidebar
    // 'justify-between' pushes the user profile to the bottom
    // 'items-center xxl:items-start' centers icons-only view and left-aligns the expanded view
    <div className="flex h-full flex-col justify-between">
      {/* Top section: Logo, Menu, Post button */}
      <div className="flex flex-col items-center gap-2 xxl:items-start">
        {/* Logo */}
        <div className="p-3">
          <Link href="/">
            <Image
              path="x/icons/logo.svg"
              alt="X Logo"
              w={30}
              h={30}
              tr={false} // No transformation needed for SVG
            />
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="flex flex-col gap-2">
          {menuList.map((item) => (
            <Link
              href={item.link}
              key={item.id}
              className="flex items-center justify-center gap-4 rounded-full p-3 transition-colors duration-300 hover:bg-inputGray xxl:justify-start"
            >
              <Image
                path={`x/icons/${item.icon}`}
                alt={item.name}
                w={26}
                h={26}
                tr={false}
              />
              <span className="hidden text-xl xxl:inline">{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* Post Button - Expanded on XXL */}
        <Link
  href="/compose/post"
  className="mt-4 w-full rounded-full bg-iconBlue p-3 text-lg font-bold text-white transition-opacity duration-300 hover:opacity-90 text-center"
>
  <Image path="x/icons/post.svg" alt="Post" w={24} h={24} className="xxl:hidden mx-auto" />
  <span className="hidden xxl:inline">Post</span>
</Link>

        {/* Post Button - Icon only on smaller screens */}
        <button className="block rounded-full bg-iconBlue p-3 text-lg font-bold text-white transition-opacity duration-300 hover:opacity-90 xxl:hidden">
          <Image path="x/icons/post.svg" alt="Post" w={24} h={24} tr={false} />
        </button>
      </div>

      {/* Bottom section: User Profile */}
      <div className="mb-4 flex cursor-pointer items-center justify-center gap-3 rounded-full p-3 transition-colors duration-300 hover:bg-inputGray xxl:justify-start">
        {/* Avatar */}
        <div className="relative h-10 w-10">
          <Image
            path="x/images/avatar.png" // Replace with your actual avatar path
            alt="User Avatar"
            className="rounded-full object-cover"
            w={40} // Transformation width
            h={40} // Transformation height
            tr={true} // Apply transformation for the avatar
          />
        </div>

        {/* User Info - Hidden on smaller screens */}
        <div className="hidden xxl:flex xxl:flex-col">
          <span className="font-bold">Lama Dev</span>
          <span className="text-textGray">@LamaWebDev</span>
        </div>

        {/* More Icon - Hidden on smaller screens */}
        <div className="hidden xxl:block">
          <Image
            path="x/icons/more.svg"
            alt="More options"
            w={20}
            h={20}
            tr={false}
          />
        </div>
      </div>
    </div>
  );
};

export default Leftbar;