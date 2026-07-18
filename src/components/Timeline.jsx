import React, { useState } from 'react';

const TimelineItem = ({ event }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`tl-item ${event.type === 'milestone' ? 'tl-item--milestone' : ''} ${open ? 'tl-item--open' : ''}`}
      onClick={() => setOpen(!open)}
    >
      <div className="tl-item__dot" />
      <div className="tl-item__head">
        <span className="tl-item__year">{event.year}</span>
        <span className="tl-item__title">{event.title}</span>
        <span className="tl-item__hint">▸ xem chi tiết</span>
      </div>
      <div className="tl-item__body">
        <span className="tl-item__tag">{event.tag}</span>
        <p>{event.body}</p>
      </div>
    </div>
  );
};

const Timeline = ({ events }) => {
  return (
    <div className="tl">
      {events.map((e, i) => (
        <TimelineItem key={i} event={e} />
      ))}
    </div>
  );
};

export default Timeline;
