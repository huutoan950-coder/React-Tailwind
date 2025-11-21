import React from "react";
import { useNavigate } from "react-router-dom";

const TourCard = ({ tour }) => {
  const navigate = useNavigate();

  const handleViewDetail = () => {
    navigate(`/tour/${tour.id}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full border border-gray-100">
      <div
        className="relative h-56 overflow-hidden cursor-pointer group"
        onClick={handleViewDetail}
      >
        <img
          src={tour.image}
          alt={tour.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded shadow-md">
          HOT
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="text-sm text-gray-500 mb-2 flex items-center gap-2">
          <span>📅 {tour.duration}</span>
          <span>•</span>
          <span>📍 {tour.destination}</span>
        </div>

        <h3
          className="text-lg font-bold text-gray-800 mb-3 line-clamp-2 cursor-pointer hover:text-orange-500"
          onClick={handleViewDetail}
        >
          {tour.name}
        </h3>

        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 line-through">
              {tour.oldPrice}đ
            </p>
            <p className="text-lg font-extrabold text-red-600">{tour.price}đ</p>
          </div>

          <button
            onClick={handleViewDetail}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md transition-colors"
          >
            Xem chi tiết
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
