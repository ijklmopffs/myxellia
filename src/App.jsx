import "./App.css";
import Navbar from "./components/navbar";
import dashboard from "./assets/dashboard.svg";
import toolbox from "./assets/Toolbox.svg";
import users from "./assets/Profile 1.svg";
import request from "./assets/Article.svg";
import applications from "./assets/Scroll.svg";
import search from "./assets/Search 1.svg";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import home from "./assets/solar_home.svg";
import users2 from "./assets/profiles.svg";
import img1 from "./assets/img.png";
import img2 from "./assets/img2.png";

// Chart data
const chartData = [
  { month: "Jan", blue: 35, green: 40, red: 20 },
  { month: "Feb", blue: 30, green: 35, red: 22 },
  { month: "Mar", blue: 32, green: 32, red: 25 },
  { month: "Apr", blue: 28, green: 27, red: 17 },
  { month: "May", blue: 35, green: 37, red: 21 },
  { month: "Jun", blue: 30, green: 48, red: 27 },
  { month: "Jul", blue: 38, green: 42, red: 24 },
  { month: "Aug", blue: 32, green: 35, red: 22 },
  { month: "Sep", blue: 35, green: 40, red: 26 },
];

function App() {
  return (
    <main className="">
      <header>
        <Navbar />
        <div className="max-w-4/5 mx-auto flex justify-between items-center p-6">
          <div className="flex items-center gap-1">
            <img src={dashboard} alt="dashboard" className="w-8 h-8" />
            <p className="font-semibold text-[#191919]">Dashboard</p>
          </div>
          <div className="flex items-center gap-1">
            <img src={toolbox} alt="dashboard" className="w-8 h-8" />
            <p className="font-semibold text-[#191919]">Listings</p>
          </div>
          <div className="flex items-center gap-1">
            <img src={users} alt="dashboard" className="w-8 h-8" />
            <p className="font-semibold text-[#191919]">Users</p>
          </div>
          <div className="flex items-center gap-1">
            <img src={request} alt="dashboard" className="w-8 h-8" />
            <p className="font-semibold text-[#191919]">Request</p>
          </div>
          <div className="flex items-center gap-1">
            <img src={applications} alt="dashboard" className="w-8 h-8" />
            <p className="font-semibold text-[#191919]">Applications</p>
          </div>
          <div className="relative">
            <img
              src={search}
              alt="search"
              className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 z-10"
            />
            <input
              type="text"
              placeholder="Search listings, users here..."
              className="bg-[#f5f5f5] rounded-xl pl-10 pr-4 py-4 text-[#919191] w-80 focus:outline-none"
            />
          </div>
        </div>
      </header>

      <section className="bg-[#f9fafb]">
        <div className="max-w-4/5 mx-auto p-6">
          <h1 className="text-xl font-semibold text-[#191919] mb-6">
            Welcome Ahmed
          </h1>

          <div className="flex gap-6 mb-8">
            <div className="flex-1 bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-[#191919]">
                    Sales Overview
                  </h2>
                  <p className="text-xs text-[#606060]">
                    Showing overview Jan 2022 - Sep 2022
                  </p>
                </div>
                <button className="text-[#191919] px-4 py-2 rounded-full text-sm font-medium border-[#d6d6d6] border">
                  View Transactions
                </button>
              </div>

              <div className="flex gap-2 mb-6 justify-end">
                <button className="px-3 py-1 text-sm text-[#919191]">
                  1 Week
                </button>
                <button className="px-3 py-1 text-sm text-[#919191]">
                  1 Month
                </button>
                <button className="px-3 py-1 text-sm bg-[#f5f5f5] text-black rounded-lg">
                  1 Year
                </button>
              </div>

              <div className="flex">
                <div className="h-48 mb-6 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={chartData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#919191" }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#919191" }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e5e5",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Bar
                        dataKey="blue"
                        fill="#3B82F6"
                        radius={[2, 2, 0, 0]}
                      />
                      <Bar
                        dataKey="green"
                        fill="#10B981"
                        radius={[2, 2, 0, 0]}
                      />
                      <Bar dataKey="red" fill="#EF4444" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex flex-wrap gap-4">
                  <div className="flex-1 border-[#e4e4e4] border-2 p-4 rounded-lg h-22">
                    <p className="text-lg font-semibold text-[#4545fe]">
                      ₦120,000,000.00
                    </p>
                    <div className="flex justify-between gap-2 items-center w-fit mt-2">
                      <p className="text-xs text-[#3d3d3d]">Total Inflow</p>
                      <div className="flex items-center">
                        <span className="text-green-500 text-sm">↗</span>
                        <span className="text-green-500 text-sm ml-1">
                          2.5%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 border-[#e4e4e4] border-2 p-4 rounded-lg h-22">
                    <p className="text-lg font-semibold text-[#12b76a]">
                      ₦50,000,000.00
                    </p>
                    <div className="flex justify-between gap-2 items-center w-fit mt-2">
                      <p className="text-xs text-[#3d3d3d]">MRR</p>
                      <div className="flex items-center">
                        <span className="text-green-500 text-sm">↗</span>
                        <span className="text-green-500 text-sm ml-1">
                          2.5%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 border-[#e4e4e4] border-2 p-4 rounded-lg h-22">
                    <p className="text-lg font-semibold text-[#14b8a6]">
                      ₦200,000,000.00
                    </p>
                    <div className="flex justify-between gap-2 items-center w-fit mt-2">
                      <p className="text-xs text-[#3d3d3d]">
                        Commission Revenue
                      </p>
                      <div className="flex items-center">
                        <span className="text-green-500 text-sm">↗</span>
                        <span className="text-[#14b8a6] text-sm ml-1">
                          0.5%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 border-[#e4e4e4] border-2 p-4 rounded-lg h-22">
                    <p className="text-lg font-semibold text-[#f04438]">
                      ₦100,000,000.00
                    </p>
                    <div className="flex justify-between gap-2 items-center w-fit mt-2">
                      <p className="text-xs text-[#3d3d3d]">GMV</p>
                      <div className="flex items-center">
                        <span className="text-red-500 text-sm">↘</span>
                        <span className="text-[#f04438] text-sm ml-1">
                          0.5%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-80 flex flex-col justify-between">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <img src={home} alt="home" className="w-6 h-6" />
                    <h3 className="text-sm font-medium text-[#292929]">
                      Listings Overview
                    </h3>
                  </div>
                  <a href="#" className="text-xs text-[#4545fe] font-medium">
                    View all &gt;
                  </a>
                </div>
                <div className="flex justify-between mt-10">
                  <div className="">
                    <p className="text-sm text-[#525252] mb-4">Total</p>
                    <span className="text-2xl font-semibold text-[#141414]">
                      1.8k
                    </span>
                  </div>
                  <div className="">
                    <p className="text-sm text-[#525252] mb-4">Active</p>
                    <span className="text-2xl font-semibold text-[#141414]">
                      80
                    </span>
                  </div>
                  <div className="">
                    <p className="text-sm text-[#525252] mb-4">Archived</p>
                    <span className="text-2xl font-semibold text-[#141414]">
                      1k
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <img src={users2} alt="users" className="w-6 h-6" />
                    <h3 className="text-sm font-medium text-[#292929]">
                      Users Overview
                    </h3>
                  </div>
                  <a href="#" className="text-xs text-[#4545fe] font-medium">
                    View all &gt;
                  </a>
                </div>
                <div className="flex justify-between mt-10">
                  <div className="">
                    <p className="text-sm text-[#525252] mb-4">Total</p>
                    <span className="text-2xl font-semibold text-[#141414]">
                      20.7k
                    </span>
                  </div>
                  <div className="">
                    <p className="text-sm text-[#525252] mb-4">Riders</p>
                    <span className="text-2xl font-semibold text-[#141414]">
                      8.5k
                    </span>
                  </div>
                  <div className="">
                    <p className="text-sm text-[#525252] mb-4">Subscribers</p>
                    <span className="text-2xl font-semibold text-[#141414]">
                      7.5k
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex-1 bg-white rounded-xl overflow-hidden shadow-sm">
              <div
                className="h-48 relative"
                style={{
                  backgroundImage: `url(${img1})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-xs font-medium mb-1">MOST CLICKED</p>
                  <p className="text-sm font-semibold">
                    Urban Prime Plaza Premiere
                  </p>
                </div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <div className="w-2 h-2 bg-white/50 rounded-full"></div>
                  <div className="w-2 h-2 bg-white/50 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="flex-1 bg-white rounded-xl overflow-hidden shadow-sm">
              <div
                className="h-48 relative"
                style={{
                  backgroundImage: `url(${img2})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-xs font-medium mb-1">MOST WATCHLISTED</p>
                  <p className="text-sm font-semibold">
                    Urban Prime Plaza Premiere
                  </p>
                </div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1">
                  <div className="w-2 h-2 bg-white/50 rounded-full"></div>
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <div className="w-2 h-2 bg-white/50 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="flex-1 bg-white rounded-xl overflow-hidden shadow-sm">
              <div
                className="h-48 relative"
                style={{
                  backgroundImage: `url(${img1})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-4 right-4 w-8 h-8 bg-black rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-xs font-medium mb-1">HOTTEST LISTING</p>
                  <p className="text-sm font-semibold">
                    Urban Prime Plaza Premiere
                  </p>
                </div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1">
                  <div className="w-2 h-2 bg-white/50 rounded-full"></div>
                  <div className="w-2 h-2 bg-white/50 rounded-full"></div>
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
