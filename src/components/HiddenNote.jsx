import React, { useState } from 'react';

// Một ghi chú ẩn nhỏ - gần như vô hình trừ khi ai đó để ý và bấm vào.
// Dùng để giữ các "khoảng trống kiến thức" có chủ đích trong lúc thuyết trình,
// chỉ mở ra khi có người thắc mắc.
const HiddenNote = ({ children }) => {
  const [open, setOpen] = useState(false);

  return (
    <span className="hidden-note">
      <button
        type="button"
        className={`hidden-note__dot ${open ? 'hidden-note__dot--open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Mở rộng ghi chú"
      >
        •
      </button>
      {open && <span className="hidden-note__panel">{children}</span>}
    </span>
  );
};

export default HiddenNote;
