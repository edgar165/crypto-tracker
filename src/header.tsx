import SearchBar from "./search";

function FirstPart() {
  return (
    <header className="flex flex-row justify-between gap-20 p-7">
      <div className="flex gap-6 ">
        <svg
          width="30"
          height="30"
          viewBox="0 0 120 120"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background */}
          <circle cx="60" cy="60" r="55" fill="#0f172a" />

          {/* Market trend line */}
          <polyline
            points="25,80 45,60 65,70 90,40"
            fill="none"
            stroke="#22c55e"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Arrow */}
          <polygon points="85,40 100,40 92,28" fill="#22c55e" />
        </svg>

        <h1 className="font-bold">CryptoTrack</h1>
        <nav className="">
          <ul className="flex flex-row gap-10">
            <li className="text-black font-light font-serif hover:text-blue-600 cursor-pointer ">
              Cryptocurrencies
            </li>
            <li className="text-black font-light font-serif hover:text-blue-600 cursor-pointer">
              Dahboards
            </li>
            <li className="text-black font-light font-serif hover:text-blue-600 cursor-pointer">
              Dexscan
            </li>
            <li className="text-black font-light font-serif hover:text-blue-600 cursor-pointer">
              Exchanges
            </li>
            <span className="flex flex-row gap-2">
              <li className="text-black font-light font-serif hover:text-blue-600 cursor-pointer">
                More
              </li>
              <i className="bi bi-chevron-compact-down font-extralight"></i>
            </span>
          </ul>
        </nav>
        <div className="flex flex-row gap-3">
          <div className="flex flex-row gap-1.5">
            <i className="bi bi-envelope-paper-fill text-gray-500"></i>
            <p>Portfolio</p>
          </div>
          <div className="flex flex-row gap-1.5">
            <i className="bi bi-star-fill text-gray-500"></i>
            <p>Watchlist</p>
          </div>
          <div>
            <SearchBar />
          </div>
          <div className="flex flex-row gap-4">
            <div>
              <button className="bg-blue-700 px-4 py-2 rounded-2xl text-white">
                login
              </button>
            </div>
            <div className=" flex flex-row border border-b-gray-500 px-3 py-1 gap-2 rounded-2xl">
              <i className="bi bi-justify text-gray-500"></i>
              <i className="bi bi-person-square rounded-2xl text-gray-500"></i>
            </div>
          </div>
        </div>
      </div>
      <hr />
    </header>
  );
}

export default FirstPart;
