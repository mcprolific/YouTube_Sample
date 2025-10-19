import React from "react";

const Sidebar = () => {
  const menu = [
    { label: "Home", icon: "🏠" },
    { label: "Shorts", icon: "🎬" },
    { label: "Subscriptions", icon: "📺" },
    { label: "You", icon: "👤" },
  ];

  return (
    <aside className="d-flex flex-column align-items-center text-white py-4" style={{ minHeight: '100vh' }}>
      {menu.map((item) => (
        <div
          key={item.label}
          className="text-center mb-4 small text-decoration-none text-black hover-effect"
        >
          <div className="fs-5">{item.icon}</div>
          <div style={{ fontSize: "12px" }}>{item.label}</div>
        </div>
      ))}
    </aside>
  );
};

export default Sidebar;
