import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-center text-warning">
        Thông Tin Liên Hệ
      </h2>
      <div className="row">
        <div className="col-md-6">
          <h5>Địa chỉ:</h5>
          <p>123 Phố Ẩm Thực, Quận Hoàn Kiếm, Hà Nội</p>
          <h5>Số điện thoại:</h5>
          <p>+84 123 456 789</p>
          <h5>Email:</h5>
          <p>contact@nhahang.vn</p>
        </div>
        <div className="col-md-6">
          <h5>Gửi tin nhắn cho chúng tôi:</h5>
          <form>
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Tên của bạn"
            />
            <input
              type="email"
              className="form-control mb-2"
              placeholder="Email"
            />
            <textarea
              className="form-control mb-2"
              placeholder="Nội dung"
              rows={4}
            ></textarea>
            <button className="btn btn-warning">Gửi</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
