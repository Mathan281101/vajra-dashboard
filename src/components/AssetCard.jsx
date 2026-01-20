import { ArrowRight } from "lucide-react";

export default function AssetCard({
  name,
  code,
  startDate,
  clearDate,
}) {
  return (
    <div className="relative bg-white rounded-xl p-4 shadow-sm border">
      {/* Arrow */}
      <button className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-md p-1">
        <ArrowRight size={16} />
      </button>

      <div className="text-sm space-y-2">
        <p><span className="font-semibold">Asset name</span> : {name}</p>
        <p><span className="font-semibold">Asset code</span> : {code}</p>
        <p><span className="font-semibold">Start Date</span> : {startDate}</p>
        <p><span className="font-semibold">Clear Date</span> : {clearDate}</p>
      </div>
    </div>
  );
}
