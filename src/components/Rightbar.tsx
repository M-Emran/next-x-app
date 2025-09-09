import Follow from "./Follow";
import Searchbar from "./Searchbar";
import Trending from "./Trending";


// --- Sub-component for the Footer Links ---
const Footer = () => {
    const links = [
        "Terms of Service", "Privacy Policy", "Cookie Policy", 
        "Accessibility", "Ads info", "More..."
    ];
    return (
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-textGray">
            {links.map(link => <a href="#" key={link} className="hover:underline">{link}</a>)}
            <p>© 2025 L Corp.</p>
        </div>
    );
};


// --- The Main Rightbar Component ---
const Rightbar = () => {
  return (
    // This container makes the sidebar sticky
    <div className="sticky top-0 h-screen w-80">
      {/* This inner div handles scrolling for content that overflows */}
      <div className="flex h-full flex-col gap-4 overflow-y-auto px-4 py-2">
        <Searchbar />
        <Trending />
        <Follow />
        <Footer />
      </div>
    </div>
  );
};

export default Rightbar;