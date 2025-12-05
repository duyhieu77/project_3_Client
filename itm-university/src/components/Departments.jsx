import React from "react";

const Departments = () => {
  const departments = [
    { title: 'Công nghệ thông tin', desc: 'AI, Software, Data Science' },
    { title: 'Kinh tế & Quản trị', desc: 'Quản trị, Marketing, Finance' },
    { title: 'Kỹ thuật', desc: 'Điện, Cơ khí, Robotics' },
    { title: 'Thiết kế & Truyền thông', desc: 'UX/UI, Multimedia' },
  ];

  return (
    <section id="departments">
      <h3>Khoa & Chương trình</h3>
      <p>Các khoa tiêu biểu với chương trình cử nhân, thạc sĩ và các chứng chỉ chuyên sâu.</p>
      <div className="grid grid-4">
        {departments.map((d) => (
          <div key={d.title} className="card">
            <h4>{d.title}</h4>
            <p>{d.desc}</p>
            <div>
              <a href="#">Xem chi tiết</a> | <a href="#">Đăng ký</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Departments;
