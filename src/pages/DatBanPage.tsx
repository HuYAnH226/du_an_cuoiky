import React, { useState } from "react";

interface Ban {
  id: string;
  ten: string;
  soKhachToiDa: number;
  moTa: string;
}

const DatBanPage: React.FC = () => {
  const [ngay, setNgay] = useState("");
  const [gio, setGio] = useState("");
  const [soKhach, setSoKhach] = useState<number>(1);
  const [banTrong, setBanTrong] = useState<Ban[]>([]);

  const timKiemBan = () => {
    // Tạm thời giả lập dữ liệu
    setBanTrong([
      { id: "B01", ten: "Bàn 1", soKhachToiDa: 4, moTa: "Gần cửa sổ" },
      { id: "B02", ten: "Bàn 2", soKhachToiDa: 6, moTa: "Gần quầy bar" },
    ]);
  };

  return (
    <div>
      <h2>Đặt bàn</h2>
      <div className="row g-3 mb-3">
        <div className="col-md-3">
          <input
            type="date"
            className="form-control"
            value={ngay}
            onChange={(e) => setNgay(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <input
            type="time"
            className="form-control"
            value={gio}
            onChange={(e) => setGio(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Số khách"
            value={soKhach}
            onChange={(e) => setSoKhach(parseInt(e.target.value))}
          />
        </div>
        <div className="col-md-3">
          <button className="btn btn-primary w-100" onClick={timKiemBan}>
            Tìm bàn trống
          </button>
        </div>
      </div>

      {banTrong.length > 0 && (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Mã bàn</th>
              <th>Tên</th>
              <th>Số khách tối đa</th>
              <th>Mô tả</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {banTrong.map((ban) => (
              <tr key={ban.id}>
                <td>{ban.id}</td>
                <td>{ban.ten}</td>
                <td>{ban.soKhachToiDa}</td>
                <td>{ban.moTa}</td>
                <td>
                  <button className="btn btn-success btn-sm">Chọn</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DatBanPage;
