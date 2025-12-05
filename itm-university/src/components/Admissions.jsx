import React from "react";

const Admissions = () => {
  return (
    <section id="admissions">
      <h3>Tuyển sinh</h3>
      <div className="grid grid-2">
        <div>
          <p>Thông tin tuyển sinh, yêu cầu hồ sơ, học phí và học bổng. Nộp hồ sơ trực tuyến và theo dõi trạng thái.</p>
          <ul>
            <li>• Hạn nộp hồ sơ: 30/06/2026</li>
            <li>• Học bổng: Dành cho sinh viên xuất sắc</li>
            <li>• Yêu cầu: Bản sao bằng tốt nghiệp, bảng điểm, CV</li>
          </ul>
          <a href="#" className="btn-primary">Nộp hồ sơ ngay</a>
        </div>
        <div className="card">
          <form>
            <div>
              <label>Họ và tên</label>
              <input type="text" placeholder="Nguyễn Văn A" />
            </div>
            <div>
              <label>Email</label>
              <input type="email" placeholder="email@domain.com" />
            </div>
            <div>
              <label>Ngành quan tâm</label>
              <select>
                <option>Chọn ngành</option>
                <option>Công nghệ thông tin</option>
                <option>Kinh tế & Quản trị</option>
              </select>
            </div>
            <div>
              <button type="submit">Gửi</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Admissions;
