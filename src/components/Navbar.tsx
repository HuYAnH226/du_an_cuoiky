import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const { pathname } = useLocation();

  const linkClass = (path: string) =>
    `nav-link ${pathname === path ? "fw-bold text-warning" : "text-light"}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link to="/" className="navbar-brand text-warning fw-bold">
          Quản lý Nhà hàng
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className={linkClass("/")} to="/">
                Trang chủ
              </Link>
            </li>
            <li className="nav-item">
              <Link className={linkClass("/about")} to="/about">
                Giới thiệu
              </Link>
            </li>
            <li className="nav-item">
              <Link className={linkClass("/contact")} to="/contact">
                Liên hệ
              </Link>
            </li>
            <li className="nav-item">
              <Link className={linkClass("/datban")} to="/datban">
                Đặt bàn
              </Link>
            </li>
            <li className="nav-item">
              <Link className={linkClass("/order")} to="/order">
                Order
              </Link>
            </li>
            <li className="nav-item">
              <Link className={linkClass("/thanhtoan")} to="/thanhtoan">
                Thanh toán
              </Link>
            </li>
            <li className="nav-item">
              <Link className={linkClass("/thongke")} to="/thongke">
                Thống kê
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
