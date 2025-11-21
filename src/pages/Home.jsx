import React from "react";
import TourCard from "../components/TourCard";

const Home = () => {
  const tours = [
    {
      id: 1,
      name: "Hà Nội - Sapa - Fansipan - Bản Cát Cát (Khách sạn 4*)",
      image: "https://picsum.photos/id/10/800/600",
      price: "2.550.000",
      oldPrice: "3.200.000",
      duration: "3N2Đ",
      destination: "Sapa",
    },
    {
      id: 2,
      name: "Hạ Long - Du thuyền 5 sao - Vịnh Lan Hạ (Ăn trưa Buffet)",
      image: "https://picsum.photos/id/16/800/600",
      price: "1.890.000",
      oldPrice: "2.500.000",
      duration: "2N1Đ",
      destination: "Hạ Long",
    },
    {
      id: 3,
      name: "Đà Nẵng - Hội An - Bà Nà Hills - Cầu Vàng (Bay Vietnam Airlines)",
      image: "https://picsum.photos/id/54/800/600",
      price: "4.990.000",
      oldPrice: "6.500.000",
      duration: "4N3Đ",
      destination: "Đà Nẵng",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-blue-900 uppercase">
          Tour Nổi Bật
        </h2>
        <div className="w-16 h-1 bg-orange-500 mx-auto mt-2"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tours.map((tour) => (
          <TourCard key={tour.id} tour={tour} />
        ))}
      </div>
    </div>
  );
};

export default Home;
