import React from 'react';

const DashboardBox = ({ title, value, caption, icon, color }) => (
  <div className="dashboardbox" style={{ backgroundImage: `linear-gradient(to right, ${color?.[0]}, ${color?.[1]})` }}>
    <div className="d-flex w-100 align-items-start">
      <div className="col1"><h5 className="text-white">{title}</h5><span className="text-white">{value}</span></div>
      <div className="icon"><span className="icon_logo">{icon}</span></div>
    </div>
    <div className="d-flex align-items-center w-100 bottomElem"><h6 className="text-white mb-0 mt-0">{caption}</h6></div>
  </div>
);

export default DashboardBox;
