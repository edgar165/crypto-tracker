import { BsArrowUpRight } from "react-icons/bs";
import type { IconType } from "react-icons";

export type MarketStat =| {
  id: number;
  title: string;
  icon: IconType;
  currency?:string;
  value?: number;
  icons?: string
  numbers?: string,
  percentage?: number;
  symbol?: string;
  chart: string | number;
}
 | {
      id: number;
      title: string;
      icon: IconType;
      type: "info";           
      chart: string | number;
    };

 export const MarketStats: MarketStat[] = [
  {
    id: 1,
    title: "Market Cap",
    icon: BsArrowUpRight,
    currency: "$",
    value: 2.53,
    icons: "",
    percentage: 0.45,
    symbol: "%",
    chart : "images.jpg"
  },
  {
    id: 2,
    title: "Cmc20",
    icon: BsArrowUpRight,
    currency: "$",
    value: 153.02,
    icons : "",
    percentage: 0.27,
    symbol: "%",
    chart : "download (1).png"

  },
   {
    id: 3,
    title: "Fear&Greed",
    icon: BsArrowUpRight,
    chart : "rounder.jpg"

  },
   {
    id: 4,
    title: "Altcoin Season",
    icon: BsArrowUpRight,
    value: 40,
    numbers : "/100",
    chart : "download (1).jpg"

  },
  {
    id:5,
    title: "Average Crypto Rsi",
    icon : BsArrowUpRight,
    value : 58.09,
    chart : ""

  }

];
