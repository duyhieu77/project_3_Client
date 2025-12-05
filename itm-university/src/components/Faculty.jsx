import React from "react";

const Faculty = () => {
  return (
    <section id="faculty">
      <h3>Đội ngũ giảng viên</h3>
      <div className="grid grid-3">
        {[1,2,3].map((i) => (
          <div key={i} className="card">
            <img src={`https://i.pravatar.cc/100?img=${10+i}`} alt="faculty" />
            <h4>TS. Giảng viên {i}</h4>
            <p>Khoa Công nghệ</p>
            <p>Nghiên cứu viên trong lĩnh vực AI và ứng dụng công nghiệp.</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faculty;
