import React from "react";

const Footer = () => {
  return (
    <footer id="contact">
      <div className="grid grid-3">
        <div>
          <h4>ITM University</h4>
          <p>Địa chỉ: 123 Đại lộ Tri thức, Thành phố</p>
          <p>Điện thoại: +84 123 456 789</p>
        </div>
        <div>
          <h5>Liên hệ nhanh</h5>
          <form>
            <input type="email" placeholder="Email" />
            <input type="text" placeholder="Số điện thoại" />
            <button type="submit">Gửi</button>
          </form>
        </div>
        <div>
          <h5>Theo dõi chúng tôi</h5>
          <div>
            <a href="#">Facebook</a> | <a href="#">LinkedIn</a> | <a href="#">YouTube</a>
          </div>
        </div>
      </div>
      <p style={{marginTop: "1rem", fontSize: "0.875rem"}}>© {new Date().getFullYear()} ITM University — All rights reserved.</p>
    </footer>
  );
};

export default Footer;
