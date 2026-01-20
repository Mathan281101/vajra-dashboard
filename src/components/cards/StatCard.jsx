export default function StatCard({ title, value, color }) {
  return (
    <div className={`p-4 rounded-xl text-white ${color}`}>
      <p className="text-sm opacity-80">{title}</p>
      <h3 className="text-2xl font-bold mt-1">{value}</h3>
    </div>
  );
}
