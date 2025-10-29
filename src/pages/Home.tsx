import React from "react";
import "../App.css";

const Home: React.FC = () => {
  return (
    <div className="home-page">
      <div className="content">
        <p className="discount-text">Sạch & Tươi Ngon</p>
        <h1 className="main-title">Mừng Bạn Đã Tới Nhà Hàng</h1>
        <div className="buttons">
          <button className="btn btn-warning">Đặt món</button>
          <button className="btn btn-outline-warning">Cần trợ giúp?</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
