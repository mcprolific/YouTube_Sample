import React from "react";

const tags = [
  "All",
  "Music",
  "Live",
  "Contemporary Worship Music",
  "Nollywood",
  "Podcasts",
  "Sketch comedy",
  "JavaScript",
  "News",
  "Website",
  "Mixes",
  "Records",
];

const SecondaryNavbar = () => {
  return (
    <div className="bg-white text-secondary py-3 px-3 overflow-auto">
      <div className="d-flex flex-nowrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            className="btn btn-lm btn-primary rounded-pill text-nowrap"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SecondaryNavbar;
