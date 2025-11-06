import React from "react";

const Header = ({ onToggleView, onOpenFeedback, isCompact }) => {
  return (
    <header className="app-header">
      <h1>React Posts Dashboard</h1>
      <div className="header-controls">
        <button className="toggle-view-btn" onClick={onToggleView}>
          {isCompact ? "Click to View" : "Click to Compact"}
        </button>
        <button className="feedback-btn" onClick={onOpenFeedback}>
          We Are Listening
        </button>
      </div>
    </header>
  );
};

export default Header;
