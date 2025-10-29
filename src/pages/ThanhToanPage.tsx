import { useState } from "react";
import Navbar from "../components/Navbar";

const ThanhToanPage = () => {
  const [tongTien, setTongTien] = useState(0);
  const [tienKhachDua, setTienKhachDua] = useState<number | string>("");
  const [tienThua, setTienThua] = useState<number | null>(null);

  const handleThanhToan = () => {
    const dua = Number(tienKhachDua);
    if (dua < tongTien) {
      alert("Số tiền khách đưa không đủ!");
      return;
    }
    setTienThua(dua - tongTien);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Thanh toán</h2>

        <div className="space-y-4 bg-white p-4 rounded shadow">
          <label className="block">
            Tổng tiền (VNĐ)
            <input
              type="number"
              value={tongTien}
              onChange={(e) => setTongTien(Number(e.target.value))}
              className="border rounded w-full p-2 mt-1"
            />
          </label>

          <label className="block">
            Tiền khách đưa (VNĐ)
            <input
              type="number"
              value={tienKhachDua}
              onChange={(e) => setTienKhachDua(e.target.value)}
              className="border rounded w-full p-2 mt-1"
            />
          </label>

          <button
            onClick={handleThanhToan}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Xác nhận thanh toán
          </button>

          {tienThua !== null && (
            <p className="text-blue-600 font-semibold mt-2">
              Tiền thừa trả lại: {tienThua.toLocaleString()}đ
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThanhToanPage;
