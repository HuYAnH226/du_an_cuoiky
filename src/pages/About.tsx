import React from "react";

const About: React.FC = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-warning text-center mb-4">
        Giới thiệu về Nhà hàng ABC
      </h2>
      <p className="fs-5 text-secondary">
        Nhà hàng ABC được thành lập từ năm 2010, với sứ mệnh mang đến cho thực
        khách những món ăn ngon, an toàn và đậm đà bản sắc Việt Nam. Chúng tôi
        luôn chú trọng chất lượng nguyên liệu và trải nghiệm khách hàng.
      </p>
      <p className="fs-5 text-secondary">
        Với đội ngũ đầu bếp tài năng cùng không gian hiện đại, ấm cúng — ABC là
        điểm đến lý tưởng cho những bữa ăn gia đình, buổi hẹn hò hay tiệc sang
        trọng.
      </p>
    </div>
  );
};

export default About;
