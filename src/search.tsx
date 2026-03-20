import { useState } from "react";

function SearchBar() {
  const [search, setSearch] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Search"
      value={search}
      onChange={handleChange}
      className="border bg-gray-400 text-white px-3 py-1 rounded-[12px]"
    />
  );
}

export default SearchBar;