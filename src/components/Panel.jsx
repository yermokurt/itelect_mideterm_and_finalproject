import React from 'react';

const Panel = ({ title, children, className = "" }) => {
  return (
    <div className={`rpg-panel ${className}`}>
      {title && (
        <div className="rpg-panel-header">
          {title}
        </div>
      )}
      <div className="rpg-panel-content">
        {children}
      </div>
    </div>
  );
};

export default Panel;
