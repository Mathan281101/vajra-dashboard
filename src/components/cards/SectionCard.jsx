export default function SectionCard({ title, data }) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            {/* Header */}
            <div className="bg-[#D4EBFF] px-4 py-3 rounded-t-xl border-b border-gray-200">
                <h3 className="font-semibold text-sm text-gray-800">{title}</h3>
            </div>

            {/* Content */}
            <div className="p-4">
                <div className="">
                    {data.map((item, index) => (
                        <div 
                            key={index} 
                            className=" px-2 mb-4 flex flex-row items-start justify-between"
                        >

                                <p className="text-xs text-gray-600">{item.label}</p>
                                <p className={`text-lg font-bold ${item.color || "text-gray-900"}`}>
                                    {item.value}
                                </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}