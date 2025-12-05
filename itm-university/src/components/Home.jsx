import React from "react";

const Home = () => {
  return (
    <section className="home">
      <div className="overlay">
        <div>
          <h2>Chào Mừng đến với ITM University</h2>
          <p>Nơi kết hợp tri thức, đổi mới và thực hành — đào tạo thế hệ lãnh đạo tương lai.</p>
          <div className="btns">
            <a href="#admissions" className="btn-primary">Nộp hồ sơ</a>
            <a href="#departments" className="btn-secondary">Khám phá khoa</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
