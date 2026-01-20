import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import TotalAssetCard from "../components/cards/TotalAssetCard";
import SectionCard from "../components/cards/SectionCard";
import ReportCard from "../components/cards/ReportCard";
import DonutChart from "../components/charts/DonutChart";
import CustomBarChart from "../components/charts/BarChart";
import {
  assetStats,
  checkOutsData,
  incidentsData,
  workOrderData,
  incidentsReportedData,
  workOrderReportedData,
} from "../data/mockData";
import {
  incidentDepartmentData,
  workOrderDepartmentData,
} from "../data/incidentReportData";

export default function Reports() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="sm:ml-0 w-100">
        <Sidebar />
      </div>

      <div className="">
        <Header />

        <main className=" bg-gray-100 m-4 space-y-6">
          <div className="flex items-center justify-between px-6 py-4 bg-white rounded-t-lg">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-semibold">Vajra</h1>
            </div>
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-medium text-gray-700">
                Monthly Report
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div class="relative max-w-sm">
                <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                  <svg
                    class="w-4 h-4 text-gray-500"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z"
                    />
                  </svg>
                </div>
                <input
                  id="datepicker-format"
                  datepicker
                  datepicker-format="mm-dd-yyyy"
                  type="text"
                  class="block w-full ps-10 pe-3 py-2.5 bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm placeholder:text-gray-500"
                  placeholder="Select date"
                />
              </div>

              <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Download PDF
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4">
            {/* Left Section - Institute Info */}
            <div className="flex-1 flex flex-col lg:flex-row gap-4">
              {/* Institute Card */}
              <div className="bg-gradient-to-br from-[#022A66] to-[#0D3B8C] rounded-2xl shadow-lg p-6 text-white lg:flex-2 min-h-[200px]">
                <div className="h-full flex flex-col">
                  <h2 className="text-2xl font-bold mb-3">
                    Sri Siddhartha Institute
                  </h2>
                  <div className="text-xl font-semibold mb-6 text-blue-100">
                    of Medical Science
                  </div>

                  <div className="mt-auto">
                    <div className="flex items-center">
                      <svg
                        className="w-5 h-5 text-green-300 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <span className="font-medium">
                        Vijayanagar, Bangalore
                      </span>
                    </div>
                    <div className="text-sm opacity-80 mt-2">
                      Premier Medical Institute
                    </div>
                  </div>
                </div>
              </div>

              {/* Donut Chart Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 lg:flex-1 min-h-[200px]">
                <div className="h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      Assets Status
                    </h3>
                    <div className="text-xs px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                      Overview
                    </div>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <DonutChart data={assetStats} />
                  </div>
                  <div className="text-sm text-gray-500 text-center mt-2">
                    Total Assets:{" "}
                    {assetStats.reduce((acc, item) => acc + item.value, 0)}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Bar Chart */}
            <div className="lg:w-1/3 min-h-[200px]">
              <div className="bg-white rounded-2xl shadow-lg p-6 h-full">
                <div className="h-full flex flex-col">
                  <CustomBarChart
                    data={workOrderReportedData}
                    title="Work order Reported - 12"
                  />
                  <div className="mt-4 text-sm text-gray-600">
                    <div className="flex items-center justify-between">
                      <span>Recent Activity</span>
                      <span className="font-medium text-blue-600">
                        ↑ 24% this month
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/3">
            <TotalAssetCard count="200" />
          </div>

          {/* Second Row - Check Outs, Incidents, Work Order */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <SectionCard
              title="Check outs"
              data={[
                { label: "Checked In", value: checkOutsData.checkedIn },
                { label: "Checked Out", value: checkOutsData.checkedOut },
              ]}
            />
            <SectionCard
              title="Incidents"
              data={[
                { label: "Reported", value: incidentsData.reported },
                {
                  label: "Years to date",
                  value: incidentsData.yearsToDate,
                  color: "text-blue-600",
                },
                {
                  label: "Total Downtime",
                  value: incidentsData.totalDowntime,
                },
                { label: "Closed", value: incidentsData.closed },
                { label: "Open", value: incidentsData.open },
                {
                  label: "Budget spent",
                  value: incidentsData.budgetSpent,
                  color: "text-green-600",
                },
              ]}
            />
            <SectionCard
              title="Work Order"
              data={[
                { label: "Reported", value: workOrderData.reported },
                { label: "Requested", value: workOrderData.requested },
                { label: "Closed", value: workOrderData.closed },
                { label: "Open", value: workOrderData.open },
                {
                  label: "Budget spent",
                  value: workOrderData.budgetSpent,
                  color: "text-green-600",
                },
              ]}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            <div className="bg-white p-4 md:p-6 rounded-xl">
              <CustomBarChart
                data={incidentsReportedData}
                title="Incident Reported - 12"
              />
            </div>
            <div className="bg-white p-4 md:p-6 rounded-xl">
              <CustomBarChart
                data={workOrderReportedData}
                title="Work order Reported - 12"
              />
            </div>
          </div>

          <ReportCard
            title={incidentDepartmentData.title}
            headerColor={incidentDepartmentData.headerColor}
            headerStats={incidentDepartmentData.headerStats}
            departments={incidentDepartmentData.departments}
          />

          <ReportCard
            title={workOrderDepartmentData.title}
            headerColor={workOrderDepartmentData.headerColor}
            headerStats={workOrderDepartmentData.headerStats}
            departments={workOrderDepartmentData.departments}
          />

          {/* Incident Reported per department */}

          {/* <div className="bg-white rounded-2 p-3">
            <div className="p-4 bg-[#56ABF8] rounded-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-white">
              <div className="space-y-1">
                <p className="font-semibold">
                  Incident Reported per department
                </p>
                <p>
                  <span className="font-medium">Department</span> :
                  Anesthesiology
                </p>
              </div>

              <div className="space-y-1 text-sm md:text-right">
                <p>Incidents Reported : 5</p>
                <p>Incidents Open : 20</p>
                <p>Total Downtime : 7 min 22 sec</p>
              </div>
            </div>

            <div className="flex flex-row gap-4">
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">

                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">
                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>

                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">
                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>


                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-4 bg-[#56ABF8] flex flex-row items-start justify-between rounded-xl">
              <div className=" px-2 mb-4 flex flex-col items-start justify-between">
                <p>
                  {" "}
                  <span>Department</span> Radiology
                </p>
              </div>
            </div>

            <div className="flex flex-row gap-4">
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">

                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>

                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">
                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>


                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">

                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>

                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
            </div>
          </div> */}

          {/* Work order Reported per department */}

          {/* <div className="bg-white rounded-2 p-3">
            <div className="p-4 bg-[#1E3A8A] rounded-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-white">
              <div className="space-y-1">
                <p className="font-semibold">
                 Work order Reported per department
                </p>
                <p>
                  <span className="font-medium">Department</span> :
                  Anesthesiology
                </p>
              </div>

              <div className="space-y-1 text-sm md:text-right">
                <p>Incidents Reported : 5</p>
                <p>Incidents Open : 20</p>
                <p>Total Downtime : 7 min 22 sec</p>
              </div>
            </div>

            <div className="flex flex-row gap-4">
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">

                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>


                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">

                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>


                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">

                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>


                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-4 bg-[#1E3A8A] flex flex-row items-start justify-between rounded-xl">
              <div className=" px-2 mb-4 flex flex-col items-start justify-between">
                <p>
                  {" "}
                  <span>Department</span> Radiology
                </p>
              </div>
            </div>

            <div className="flex flex-row gap-4">
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">
    
                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>


                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">
                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>

                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
              <div className="relative bg-white rounded-xl p-4 shadow-md w-fit">
                <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>

                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Asset name</span> : Strecher
                  </p>
                  <p>
                    <span className="font-semibold">Asset code</span> : A001234
                  </p>
                  <p>
                    <span className="font-semibold">Start Date</span> :
                    21-08-2025
                  </p>
                  <p>
                    <span className="font-semibold">Clear Date</span> :
                    26-08-2025
                  </p>
                </div>
              </div>
            </div>
          </div> */}
        </main>
      </div>
    </div>
  );
}
