function Card({ title, value }) {
    return (
        <div className="bg-white rounded-2xl shadow-md cursor-pointer hover:shadow-lg transition p-3">
            <h4 className="text-gray-500">{title}</h4>
            <p className="text-2xl font-bold mt-2">{value}</p>
        </div>
    );
}

export default Card;