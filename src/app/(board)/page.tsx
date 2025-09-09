import Post from "@/components/Post";
import Share from "@/components/Share";



// app/page.tsx


const HomePage = () => {
  return (
    <div>
      {/* Top Navigation */}
      <nav className="sticky top-0 z-10 border-b border-borderGray bg-background/80 backdrop-blur-md">
        <ul className="flex">
          {/* Active Tab */}
          <li className="flex-1">
            <a
              href="#"
              className="relative flex h-full items-center justify-center py-4 font-bold"
            >
              For you
              <div className="absolute bottom-0 h-1 w-14 rounded-full bg-iconBlue"></div>
            </a>
          </li>
          {/* Inactive Tabs */}
          <li className="flex-1">
            <a
              href="#"
              className="flex h-full items-center justify-center py-4 text-textGray transition-colors duration-200 hover:bg-inputGray"
            >
              Following
            </a>
          </li>
          <li className="flex-1">
            <a
              href="#"
              className="flex h-full items-center justify-center py-4 text-textGray transition-colors duration-200 hover:bg-inputGray"
            >
              React.js
            </a>
          </li>
        </ul>
      </nav>

      {/* Share/Post Component */}
      <Share />

      {/* Feed will go here later */}
      <Post />
      <Post />
      <Post />
    </div>
  );
};

export default HomePage;