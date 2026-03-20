import type { MarketStat } from "./market";
import { MarketStats } from "./market";
function SectionOne() {
  return (
    <div className="flex flex-row p-8 gap-10 ">
      {MarketStats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className="flex flex-col  items-center gap-10 border border-b-cyan-950 rounded-3xl"
          >
            <div className="flex flex-col px-8 py-3">
              <div className="flex flex-row ">
                <h3 className="font-bold  text-gray-950   ">{item.title}</h3>
                <Icon className="text-green-500" />
              </div>
              <div className="flex flex-row gap-3">
                {/* Only render value/percentage if they exist */}
                {"value" in item && item.value !== undefined && (
                  <p>
                    
                    {item.currency}

                    {item.value}
                    {item.numbers}
                  </p>
                )}

                {"percentage" in item && item.percentage !== undefined && (
                  <span>
                    {item.percentage}
                    {item.symbol}
                  </span>
                )}
              </div>
            </div>

            <img src={item.chart as string} alt="chart" className="w-36" />
          </div>
        );
      })}
    </div>
  );
}
export default SectionOne;
