

import { Search } from 'lucide-react';

// --- Sub-component for the Search Bar ---
const Searchbar = () => (
  <div className="relative">
    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
      <Search size={18} className="text-textGray" />
    </div>
    <input
      type="text"
      placeholder="Search"
      className="w-full rounded-full bg-inputGray py-2.5 pl-11 pr-4 text-white placeholder:text-textGray focus:outline-none focus:ring-2 focus:ring-iconBlue"
    />
  </div>
);

export default Searchbar