export default function DepartmentHeader({
  title,
  department,
  reported,
  open,
  downtime,
}) {
  return (
    <div className="bg-sky-500 text-white rounded-xl px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm mt-1">
          Department : <span className="font-medium">{department}</span>
        </p>
      </div>

      <div className="text-sm space-y-1 md:text-right">
        <p>Incidents Reported : {reported}</p>
        <p>Incidents Open : {open}</p>
        <p>Total Downtime : {downtime}</p>
      </div>
    </div>
  );
}
