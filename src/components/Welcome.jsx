import React from 'react';
import {
  Sparkles,
  BookOpen,
  Clock3,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import '../styles/welcome.css';

const Welcome = ({ onStart }) => {
  return (
    <div className="welcome">
      <div className="welcome__content">
        {/* Badge */}
        <div className="welcome__badge">
          <Sparkles size={16} className="welcome__badge-icon" />
          <span>VNR202 - Lịch sử Đảng Cộng sản Việt Nam · Chương 3</span>
        </div>

        {/* Opening quote / hook */}
        <p className="welcome__quote">"Tham nhũng là giặc nội xâm"</p>
        <cite className="welcome__quote-cite">- Hồ Chí Minh</cite>

        {/* Title */}
        <h1 className="welcome__title">
          Thách thức trong{' '}
          <span className="welcome__title-accent">tiến trình xây dựng CNXH (1975–2018)</span>
        </h1>

        {/* Description */}
        <p className="welcome__description">
          Định nghĩa, bối cảnh, các mốc bước ngoặt, nguyên nhân và tác hại của tham nhũng -
          nhìn qua lăng kính lãnh đạo của Đảng trong suốt hành trình quá độ lên CNXH.
        </p>

        {/* Features */}
        <div className="welcome__features">
          <div className="welcome__feature">
            <div className="welcome__feature-icon">
              <BookOpen size={28} />
            </div>
            <h3 className="welcome__feature-title">Bám sát giáo trình</h3>
            <p className="welcome__feature-text">
              Nội dung dựa trên giáo trình chính thức và tài liệu giảng dạy PCTN trong nhà trường
            </p>
          </div>

          <div className="welcome__feature">
            <div className="welcome__feature-icon">
              <Clock3 size={28} />
            </div>
            <h3 className="welcome__feature-title">Dòng thời gian tương tác</h3>
            <p className="welcome__feature-text">
              8 mốc bước ngoặt từ Đổi mới 1986 đến Luật PCTN 2018, có thể bấm mở chi tiết
            </p>
          </div>

          <div className="welcome__feature">
            <div className="welcome__feature-icon">
              <ShieldAlert size={28} />
            </div>
            <h3 className="welcome__feature-title">Nguyên nhân & tác hại</h3>
            <p className="welcome__feature-text">
              Phân tích đầy đủ 4 nhóm nguyên nhân và tác hại trên 3 phương diện
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <button className="welcome__cta" onClick={onStart}>
          <span>Bắt đầu xem</span>
          <ArrowRight size={20} className="welcome__cta-icon" />
        </button>
      </div>
    </div>
  );
};

export default Welcome;
