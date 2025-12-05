import React from "react";

const Facilities = () => {
  const facilities = [
    { title: "Phòng thí nghiệm hiện đại", img: "https://images.unsplash.com/photo-1581091870622-3d3f6a3a9b09?auto=format&fit=crop&w=1200&q=60", desc: "Trang bị lab AI, IoT, Robotics cho học viên thực hành." },
    { title: "Thư viện & Learning Hub", img: "https://images.unsplash.com/photo-1508898578281-774ac4893a6d?auto=format&fit=crop&w=1200&q=60", desc: "Tài nguyên số và không gian học tập nhóm." },
    { title: "Khu thể thao & tiện ích", img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1200&q=60", desc: "Sân thể thao, phòng gym và khu sinh hoạt sinh viên." },
  ];

  return (
    <section id="facilities">
      <h3>Cơ sở vật chất</h3>
      <div className="grid grid-3">
        {facilities.map(f => (
          <div key={f.title} className="card">
            <img src={f.img} alt={f.title} />
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Facilities;
