import { Sidebar, Welcome, SingleStatsV2 } from "../components";
import { BarChart, LineGraph, PieChart } from "../components/chart";

import {
  // HiArrowSmallDown,
  HiCurrencyDollar,
  HiUserGroup,
} from "react-icons/hi2";
import { HiArrowSmallUp } from "react-icons/hi2";
// import { HiShoppingCart } from "react-icons/hi2";
import { useAppSelector } from "../hooks";

const Landing = () => {
  const user = useAppSelector((state) => state.user.details)

  return (
    <div className="h-auto border-t dark:border-blackSecondary border-blackSecondary border-1 flex dark:bg-blackPrimary bg-whiteSecondary">
      <Sidebar />
      <div className="dark:bg-blackPrimary bg-whiteSecondary w-full pt-6 pl-9 max-sm:pt-6 max-sm:pl-5 flex max-[1700px]:flex-wrap gap-x-10 max-[400px]:pl-2">
        <div>
          <div>
            {/* <Welcome>
              <Welcome.Title>Good evening, {user.name} 😀</Welcome.Title>
              <Welcome.Description>
                Here is the complete overview of your eCommerce store. Analyze
                the statistics and make smart decisions.
              </Welcome.Description>
              <Welcome.ActionButton onClick={() => console.log("Analyzing...")}>
                Analyze the statistics
              </Welcome.ActionButton>
            </Welcome> */}

            {/* stats */}
            <div className="flex flex-wrap justify-between gap-5 px-5 w-[95%]">
              <SingleStatsV2>
                <SingleStatsV2.StatsCategory statsCategory="Orders">
                  <HiCurrencyDollar className="text-2xl" />
                </SingleStatsV2.StatsCategory>
                <SingleStatsV2.MoneyStats moneyAmount="860">
                  <p className="text-white dark:bg-green-700 bg-green-500 w-20 h-10 flex gap-1 items-center justify-center font-semibold">
                    <HiArrowSmallUp className="text-blackPrimary text-xl" />{" "}
                    <span>12.8%</span>
                  </p>
                </SingleStatsV2.MoneyStats>
                <SingleStatsV2.PercentageStats
                  isPositive={true}
                  percentage="25%"
                />
              </SingleStatsV2>

              <SingleStatsV2>
                <SingleStatsV2.StatsCategory statsCategory="Sales">
                  <HiCurrencyDollar className="text-2xl" />
                </SingleStatsV2.StatsCategory>
                <SingleStatsV2.MoneyStats moneyAmount="Rs.8650.50">
                  <p className="text-white dark:bg-green-700 bg-green-500 w-20 h-10 flex gap-1 items-center justify-center font-semibold">
                    <HiArrowSmallUp className="text-blackPrimary text-xl" />{" "}
                    <span>12.8%</span>
                  </p>
                </SingleStatsV2.MoneyStats>
                <SingleStatsV2.PercentageStats
                  isPositive={true}
                  percentage="25%"
                />
              </SingleStatsV2>

              <SingleStatsV2>
                <SingleStatsV2.StatsCategory statsCategory="Revenue">
                  <HiCurrencyDollar className="text-2xl" />
                </SingleStatsV2.StatsCategory>
                <SingleStatsV2.MoneyStats moneyAmount="12400.75">
                  <p className="text-white dark:bg-green-700 bg-green-500 w-20 h-10 flex gap-1 items-center justify-center font-semibold">
                    <HiArrowSmallUp className="text-blackPrimary text-xl" />{" "}
                    <span>15.1%</span>
                  </p>
                </SingleStatsV2.MoneyStats>
                <SingleStatsV2.PercentageStats
                  isPositive={true}
                  percentage="15.2%"
                />
              </SingleStatsV2>

              <SingleStatsV2>
                <SingleStatsV2.StatsCategory statsCategory="New Users">
                  <HiUserGroup className="text-2xl" />
                </SingleStatsV2.StatsCategory>
                <SingleStatsV2.MoneyStats moneyAmount="450">
                  <p className="text-white dark:bg-green-700 bg-green-500 w-20 h-10 flex gap-1 items-center justify-center font-semibold">
                    <HiArrowSmallUp className="text-blackPrimary text-xl" />{" "}
                    <span>3.8%</span>
                  </p>
                </SingleStatsV2.MoneyStats>
                <SingleStatsV2.PercentageStats
                  isPositive={true}
                  percentage="9.8%"
                />
              </SingleStatsV2>
            </div>
          </div>
          <div className="sm:w-[66%] mt-10 max-sm:w-[80%]">
            <h3 className="text-3xl dark:text-whiteSecondary text-blackPrimary font-bold mb-7 max-sm:text-2xl">
              Traffic Overview
            </h3>
            <LineGraph />
          </div>
          <div className="sm:w-[66%] mt-10 max-sm:w-[80%]">
            <h3 className="text-3xl dark:text-whiteSecondary text-blackPrimary font-bold mb-7 max-sm:text-2xl">
              Orders Overview
            </h3>
            <BarChart />
          </div>
          <div className="sm:w-[50%] mt-10 max-sm:w-[70%]">
            <h3 className="text-3xl dark:text-whiteSecondary text-blackPrimary font-bold mb-7 max-sm:text-2xl">
              Source Overview
            </h3>
            <PieChart />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Landing;
