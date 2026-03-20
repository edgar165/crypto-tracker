function HeroPage() {
    return (
        <div className="">
            <hr className="text-gray-300 " />
            <div className="p-7">
                <span className="flex flex-row gap-7">
                    <h2 className="font-bold text-2xl ">Top</h2>
                    <h2 className="font-bold text-2xl text-gray-600 hover:text-black cursor-pointer">Trending</h2>
                    <h2 className="font-bold text-2xl text-gray-600 hover:text-black cursor-pointer">Watchlist</h2>
                    <h2 className="font-bold text-2xl text-gray-600 hover:text-black cursor-pointer">Prediction Markets</h2>
                    <h2 className="font-bold text-2xl text-gray-600 hover:text-black cursor-pointer">Most Visited</h2>
                    <h2 className="font-bold text-2xl text-gray-600 hover:text-black cursor-pointer">New</h2>
                    <span className="flex flex-row gap-2 text-gray-600 hover:text-black cursor-pointer">
                        <h2 className="font-bold text-2xl text-gray-600 hover:text-black cursor-pointer">More</h2>
                         <i className="bi bi-chevron-compact-down text-2xl hover:text-black cursor-pointer"></i>
                    </span>
                    
                </span>
            </div>
            <hr className="text-gray-300 " />
        </div>
    )

}
export default HeroPage