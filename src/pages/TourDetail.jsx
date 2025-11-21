// src/pages/TourDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";

const TourDetail = () => {
  const { id } = useParams();

  // Dữ liệu PHẢI GIỐNG HỆT bên Home.jsx
  // Lưu ý: Đường dẫn ảnh bắt buộc phải có dấu / ở đầu (VD: /sapa.jpg)
  const tours = [
    {
      id: 1,
      name: "Hà Nội - Sapa - Fansipan - Bản Cát Cát (Khách sạn 4*)",
      image: "/sapa.jpg", // <--- Đã sửa lại cho đúng với file trong public
      price: "2.550.000",
      desc: "Khám phá vẻ đẹp hùng vĩ của núi rừng Tây Bắc, chinh phục đỉnh Fansipan nóc nhà Đông Dương. Tour bao gồm xe đưa đón khứ hồi, khách sạn 4 sao view núi và vé cáp treo.",
    },
    {
      id: 2,
      name: "Hạ Long - Du thuyền 5 sao - Vịnh Lan Hạ (Ăn trưa Buffet)",
      image: "/halong.jpg", // <--- Đã sửa
      price: "1.890.000",
      desc: "Trải nghiệm du thuyền sang trọng, thăm hang động kỳ vĩ và thưởng thức hải sản tươi ngon. Chèo kayak miễn phí và tiệc trà chiều ngắm hoàng hôn.",
    },
    {
      id: 3,
      name: "Đà Nẵng - Hội An - Bà Nà Hills - Cầu Vàng (Bay Vietnam Airlines)",
      image: "/danang.jpg", // <--- Đã sửa
      price: "4.990.000",
      desc: "Hành trình di sản miền Trung, check-in Cầu Vàng nổi tiếng thế giới. Thưởng thức ẩm thực phố cổ Hội An và tắm biển Mỹ Khê.",
    },
  ];

  // Tìm tour theo ID
  const tour = tours.find((item) => item.id == id);

  if (!tour) {
    return (
      <div className="text-center mt-10 text-red-500">
        Không tìm thấy tour này!
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 min-h-screen">
      <Link
        to="/"
        className="inline-flex items-center text-blue-600 hover:underline mb-6 font-medium"
      >
        ← Quay lại danh sách
      </Link>

      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Ảnh bìa lớn */}
        <div className="h-96 w-full overflow-hidden">
          <img
            src={tour.image}
            alt={tour.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>

        <div className="p-8">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-bold text-blue-900 mb-4 w-2/3">
              {tour.name}
            </h1>
            <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-bold">
              Mã tour: {tour.id}
            </span>
          </div>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            {tour.desc}
          </p>

          <div className="flex items-center justify-between border-t pt-6 mt-4">
            <div>
              <p className="text-gray-500 text-sm">Giá trọn gói</p>
              <span className="text-4xl font-bold text-red-600">
                {tour.price}đ
              </span>
            </div>
            <button className="bg-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-600 transition-colors shadow-lg hover:shadow-orange-500/50">
              ĐẶT TOUR NGAY
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetail;
