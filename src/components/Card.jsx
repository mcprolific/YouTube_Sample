import React from "react";

const Card = ({ thumbnail, title, channel, views, time, live }) => {
  return (
    <div className="card bg-white text-primary h-100">
      <img src={thumbnail} alt={title} className="card-img-top" />
      <div className="card-body">
        <h6 className="card-title fw-semibold">{title}</h6>
        <p className="card-subtitle small">{channel}</p>
        <p className="text-primary small">{views} {time && `• ${time}`}</p>
        {live && <span className="badge bg-black ">LIVE</span>}
      </div>
    </div>
  );
};

export default Card;
