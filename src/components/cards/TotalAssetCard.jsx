export default function TotalAssetCard({ count }) {
    return (
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-6 rounded-xl">
            <p className="text-sm font-semibold mb-2">Total Asset</p>
            <h2 className="text-4xl font-bold">{count}</h2>
        </div>
    );
}
