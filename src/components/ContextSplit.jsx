import React from 'react';

const ContextSplit = ({ before, after }) => {
  return (
    <div className="context-split">
      <div className="context-card context-card--before">
        <h4>{before.title}</h4>
        <p>{before.text}</p>
      </div>
      <div className="context-card context-card--after">
        <h4>{after.title}</h4>
        <p>{after.text}</p>
      </div>
    </div>
  );
};

export default ContextSplit;
