import Image from "./Image";
import {MoreHorizontal } from 'lucide-react';


const Trending = () => {
  const trends = [
    { category: "Technology · Trending", topic: "OpenAI", posts: "20K posts" },
    { category: "Technology · Trending", topic: "Next.js 15", posts: "15.2K posts" },
    { category: "Gaming · Trending", topic: "Elden Ring", posts: "30K posts" },
  ];

  return (
    <div className="rounded-2xl bg-inputGray p-4">
      <h2 className="text-xl font-bold">Whats Happening</h2>

      {/* Main Trend with Image */}
      <div className="mt-4 flex cursor-pointer justify-between gap-2 hover:bg-white/5 p-2 rounded-md -mx-2">
        <div>
          <h3 className="font-bold">Nadal v Federer Grand Slam</h3>
          <p className="text-sm text-textGray">Last Night</p>
        </div>
        <div className="relative h-16 w-16 flex-shrink-0">
          <Image
            path="x/images/post.jpeg"
            alt="Nadal vs Federer"
            w={64}
            h={64}
            tr={true}
            className="rounded-lg object-cover"
          />
        </div>
      </div>

      {/* Other Trends */}
      {trends.map((trend) => (
        <div key={trend.topic} className="mt-2 flex cursor-pointer justify-between hover:bg-white/5 p-2 rounded-md -mx-2">
          <div>
            <p className="text-xs text-textGray">{trend.category}</p>
            <h3 className="font-bold">{trend.topic}</h3>
            <p className="text-xs text-textGray">{trend.posts}</p>
          </div>
          <button className="text-textGray hover:text-iconBlue">
            <MoreHorizontal size={18} />
          </button>
        </div>
      ))}
      
      <button className="mt-4 text-iconBlue p-2 -mx-2 hover:bg-iconBlue/10 rounded-md">Show More</button>
    </div>
  );
};

export default Trending