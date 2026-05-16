function ServiceCard({ title, price }) {
    return (
        <div className="bg-zinc-900 p-6 rounded-xl shadow-lg border border-yellow-600 hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-yellow-500 mb-3">
                {title}
            </h3>
            <p className="text-gray-300">{price}</p>
        </div>
    );
}

export default ServiceCard;