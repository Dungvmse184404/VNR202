import React, { useState } from 'react';

const HarmTabs = ({ tabs }) => {
  const [active, setActive] = useState(tabs[0].id);
  const activeTab = tabs.find(t => t.id === active);

  return (
    <div>
      <div className="harm-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`harm-tab-btn ${active === tab.id ? 'harm-tab-btn--active' : ''}`}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="harm-panel">
        <p>{activeTab.content}</p>
      </div>
    </div>
  );
};

export default HarmTabs;
