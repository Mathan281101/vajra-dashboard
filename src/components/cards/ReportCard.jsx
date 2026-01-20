import { ChevronRight } from "lucide-react";

export default function ReportCard({ 
  title, 
  headerColor, 
  headerStats, 
  departments 
}) {
  return (
    <div className="bg-white rounded-2xl p-3 space-y-4">
      {/* Header Section */}
      <div className={`${headerColor} rounded-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 text-white`}>
        <div className="space-y-1">
          <p className="font-semibold text-sm md:text-base">{title}</p>
          {departments[0] && (
            <p className="text-sm">
              <span className="font-medium">Department</span> : {departments[0].name}
            </p>
          )}
        </div>

        <div className="space-y-1 text-sm md:text-right flex-column gap-1 justify-content-between ">
          <p>{headerStats.reported}</p>
          <p>{headerStats.open}</p>
          <p>{headerStats.downtime}</p>
        </div>
      </div>

      {/* Asset Cards Grid */}
      {departments[0]?.assets && (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {departments[0].assets.map((asset, index) => (
    <div
      key={index}
      className="relative bg-white rounded-xl p-4 shadow-md"
    >
      {/* Right Arrow Button */}
      <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1 transition-colors">
        <ChevronRight className="w-4 h-4 text-gray-700" />
      </button>

      {/* Asset Details */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between pr-13">
          <span className="font-semibold">Asset name</span>
          <span>{asset.name}</span>
        </div>
        <div className="flex justify-between pr-13">
          <span className="font-semibold">Asset code</span>
          <span>{asset.code}</span>
        </div>
        <div className="flex justify-between pr-13">
          <span className="font-semibold">Start Date</span>
          <span>{asset.startDate}</span>
        </div>
        <div className="flex justify-between pr-13">
          <span className="font-semibold">Clear Date</span>
          <span>{asset.clearDate}</span>
        </div>
      </div>
    </div>
  ))}
</div>

      )}

      {/* Additional Departments */}
      {departments.length > 1 && departments.slice(1).map((dept, deptIndex) => (
        <div key={deptIndex} className="space-y-4">
          {/* Department Header */}
          <div className={`${headerColor} flex flex-row items-start justify-between rounded-xl p-4 text-white`}>
            <div className="px-2 flex flex-col items-start justify-between">
              <p className="text-sm md:text-base">
                <span className="font-medium">Department</span> : {dept.name}
              </p>
            </div>
          </div>

          {/* Department Asset Cards */}
          {dept.assets && (
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {dept.assets.map((asset, index) => (
    <div
      key={index}
      className="relative bg-white rounded-xl p-4 shadow-md"
    >
      {/* Right Arrow Button */}
      <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1 transition-colors">
        <ChevronRight className="w-4 h-4 text-gray-700" />
      </button>

      {/* Asset Details */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between pr-13">
          <span className="font-semibold">Asset name</span>
          <span>{asset.name}</span>
        </div>
        <div className="flex justify-between pr-13">
          <span className="font-semibold">Asset code</span>
          <span>{asset.code}</span>
        </div>
        <div className="flex justify-between pr-13">
          <span className="font-semibold">Start Date</span>
          <span>{asset.startDate}</span>
        </div>
        <div className="flex justify-between pr-13">
          <span className="font-semibold">Clear Date</span>
          <span>{asset.clearDate}</span>
        </div>
      </div>
    </div>
  ))}
</div>

          )}
        </div>
      ))}
    </div>
  );
}
