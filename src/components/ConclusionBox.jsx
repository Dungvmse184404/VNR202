import React from 'react';

const ConclusionBox = ({ quote, cite, text, principle }) => {
  return (
    <div className="conclusion-box">
      <span className="tag">Khép lại</span>
      <blockquote>{quote}</blockquote>
      {cite && <p style={{ color: '#d4a72c', marginTop: 0, fontSize: '0.85rem' }}>- {cite}</p>}
      <p>{text}</p>
      <div className="principle">{principle}</div>
    </div>
  );
};

export default ConclusionBox;
