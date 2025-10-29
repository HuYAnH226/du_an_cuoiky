import Navbar from "../components/Navbar";

interface MonAn {
  tenMon: string;
  soLuong: number;
  doanhThu: number;
}

const ThongKeMonAnPage = () => {
  const data: MonAn[] = [
    { tenMon: "Phở bò", soLuong: 20, doanhThu: 800000 },
    { tenMon: "Bún chả", soLuong: 15, doanhThu: 525000 },
    { tenMon: "Cơm gà", soLuong: 25, doanhThu: 1125000 },
  ];

  const tongDoanhThu = data.reduce((sum, mon) => sum + mon.doanhThu, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Thống kê món ăn</h2>

        <table className="w-full border bg-white rounded">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-2 border">Tên món</th>
              <th className="p-2 border">Số lượng bán</th>
              <th className="p-2 border">Doanh thu (VNĐ)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((mon, idx) => (
              <tr key={idx}>
                <td className="p-2 border">{mon.tenMon}</td>
                <td className="p-2 border text-center">{mon.soLuong}</td>
                <td className="p-2 border text-right">
                  {mon.doanhThu.toLocaleString()}
                </td>
              </tr>
            ))}
            <tr className="font-semibold bg-gray-100">
              <td className="p-2 border text-right" colSpan={2}>
                Tổng doanh thu
              </td>
              <td className="p-2 border text-right">
                {tongDoanhThu.toLocaleString()}đ
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ThongKeMonAnPage;
