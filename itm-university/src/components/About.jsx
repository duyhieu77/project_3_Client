import React from "react";

const About = () => {
  return (
    <section id="about">
      <h3>Về ITM</h3>
      <div className="grid grid-2">
        <div>
          <p>ITM (Institute of Technology & Management) là trường đại học hướng đến thực hành, đổi mới và hợp tác công nghiệp. Chúng tôi cung cấp chương trình đào tạo đa ngành, chú trọng trải nghiệm thực tế, thực tập và khởi nghiệp.</p>
          <ul>
            <li>• Chương trình cập nhật theo ngành</li>
            <li>• Liên kết doanh nghiệp thực tập</li>
            <li>• Trung tâm khởi nghiệp & sáng tạo</li>
            <li>• Học bổng và hỗ trợ tài chính</li>
          </ul>
        </div>
        <div className="card">
          <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=60" alt="campus" />
        </div>
      </div>
    </section>
  );
};

export default About;
