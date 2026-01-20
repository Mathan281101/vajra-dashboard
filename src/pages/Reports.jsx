import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import TotalAssetCard from '../components/cards/TotalAssetCard';
import SectionCard from '../components/cards/SectionCard';
import ReportCard from '../components/cards/ReportCard';
import DonutChart from '../components/charts/DonutChart';
import CustomBarChart from '../components/charts/BarChart';
import DatePicker from '../components/common/DatePicker';
import { Download } from 'lucide-react';
import {
  assetStats,
  checkOutsData,
  incidentsData,
  workOrderData,
  incidentsReportedData,
  workOrderReportedData,
} from '../data/mockData';
import {
  incidentDepartmentData,
  workOrderDepartmentData,
} from '../data/incidentReportData';

export default function Reports() {
  return (
    <div className="flex min-h-screen bg-gray-50 w-full overflow-x-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 w-full max-w-full overflow-x-hidden">
        <Header />

        <main className="bg-gray-100 p-2 sm:p-4 space-y-4 sm:space-y-6 overflow-auto w-full max-w-full">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between px-3 sm:px-6 py-3 sm:py-4 bg-white rounded-t-lg gap-3 w-full">
            <div className="flex items-center gap-2 sm:gap-3">
              <h1 className="text-lg sm:text-xl font-semibold">Vajra</h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <h2 className="text-base sm:text-lg font-medium text-gray-700">
                Monthly Report
              </h2>
            </div>

            <div className="flex flex-col gap-2 w-full lg:w-auto">
              <DatePicker placeholder="Select date" />

              <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors w-full lg:w-auto">
                Download PDF
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* First Row - Institute Info, Donut Chart, Bar Chart */}
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Left Section - Institute Info & Donut Chart */}
            <div className="flex-1 flex flex-col lg:flex-row gap-4">
              {/* Institute Card */}
              <div className="bg-gradient-to-br from-[#022A66] to-[#0D3B8C] rounded-2xl shadow-lg p-4 sm:p-6 text-white lg:flex-1 min-h-[200px]">
                <div className="h-full flex flex-col">
                  <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">
                    Sri Siddhartha Institute
                  </h2>
                  <div className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-blue-100">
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
              <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:flex-1 min-h-[200px]">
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
                    Total Assets:{' '}
                    {assetStats.reduce((acc, item) => acc + item.value, 0)}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Bar Chart */}
            <div className="lg:w-1/3 min-h-[200px]">
              <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 h-full">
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

          {/* Total Asset Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <TotalAssetCard count="200" />
          </div>

          {/* Second Row - Check Outs, Incidents, Work Order */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <SectionCard
              title="Check outs"
              data={[
                { label: 'Checked In', value: checkOutsData.checkedIn },
                { label: 'Checked Out', value: checkOutsData.checkedOut },
              ]}
            />
            <SectionCard
              title="Incidents"
              data={[
                { label: 'Reported', value: incidentsData.reported },
                {
                  label: 'Years to date',
                  value: incidentsData.yearsToDate,
                  color: 'text-blue-600',
                },
                {
                  label: 'Total Downtime',
                  value: incidentsData.totalDowntime,
                },
                { label: 'Closed', value: incidentsData.closed },
                { label: 'Open', value: incidentsData.open },
                {
                  label: 'Budget spent',
                  value: incidentsData.budgetSpent,
                  color: 'text-green-600',
                },
              ]}
            />
            <SectionCard
              title="Work Order"
              data={[
                { label: 'Reported', value: workOrderData.reported },
                { label: 'Requested', value: workOrderData.requested },
                { label: 'Closed', value: workOrderData.closed },
                { label: 'Open', value: workOrderData.open },
                {
                  label: 'Budget spent',
                  value: workOrderData.budgetSpent,
                  color: 'text-green-600',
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

          {/* Department Reports */}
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
        </main>
      </div>
    </div>
  );
}
