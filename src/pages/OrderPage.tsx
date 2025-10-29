import React, { useState } from "react";
import axios from "axios";

interface MenuItem {
  id: number;
  type: string;
  name: string;
  price: number;
}

interface OrderedItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

const OrderPage: React.FC = () => {
  const [table, setTable] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [menuList, setMenuList] = useState<MenuItem[]>([]);
  const [orderList, setOrderList] = useState<OrderedItem[]>([]);

  const handleSearch = async () => {
    const response = await axios.get<MenuItem[]>(
      `/api/menu?name=${searchTerm}`
    );
    setMenuList(response.data);
  };

  const handleAddItem = (item: MenuItem, quantity: number) => {
    const subtotal = item.price * quantity;
    setOrderList([
      ...orderList,
      { id: item.id, name: item.name, price: item.price, quantity, subtotal },
    ]);
  };

  const handleConfirm = async () => {
    await axios.post("/api/orders", { table, items: orderList });
    alert("Đã lưu order thành công!");
    setOrderList([]);
  };

  return (
    <div className="container mt-4">
      <h3>🍽️ Đặt món</h3>
      <div className="mb-3">
        <label>Bàn:</label>
        <input
          type="text"
          className="form-control"
          value={table}
          onChange={(e) => setTable(e.target.value)}
          placeholder="Nhập mã bàn..."
        />
      </div>

      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Nhập tên món ăn..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSearch}>
          Tìm kiếm
        </button>
      </div>

      {menuList.length > 0 && (
        <div className="mb-4">
          <h5>Kết quả tìm kiếm:</h5>
          <ul className="list-group">
            {menuList.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {item.name} - {item.price.toLocaleString()}đ
                <div>
                  <input
                    type="number"
                    min={1}
                    defaultValue={1}
                    id={`qty-${item.id}`}
                    style={{ width: "60px", marginRight: "8px" }}
                  />
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() =>
                      handleAddItem(
                        item,
                        parseInt(
                          (
                            document.getElementById(
                              `qty-${item.id}`
                            ) as HTMLInputElement
                          ).value
                        )
                      )
                    }
                  >
                    Thêm
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {orderList.length > 0 && (
        <>
          <h5>🧾 Danh sách món đã chọn:</h5>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Tên món</th>
                <th>Đơn giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              {orderList.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.price.toLocaleString()}đ</td>
                  <td>{item.quantity}</td>
                  <td>{item.subtotal.toLocaleString()}đ</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="btn btn-primary" onClick={handleConfirm}>
            ✅ Xác nhận
          </button>
        </>
      )}
    </div>
  );
};

export default OrderPage;
