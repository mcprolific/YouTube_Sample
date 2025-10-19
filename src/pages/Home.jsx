import React from "react";
import Card from "../components/Card";
import Image1 from "../assets/three_2739.png";
import Image2 from "../assets/one_25589.png";
import Image3 from "../assets/two_18464953.png";

const Home = () => {
  const cards = [
    {
      thumbnail: Image1,
      title: "Launch, monitor, and optimize your apps with AI powered tools in Firebase.",
      channel: "Sponsored · Firebase",
      views: "",
      time: "",
    },
    {
      thumbnail: Image2,
      title: "GLOBAL INVEST | Shaggi, Carter Efe, Jide Josoko...",
      channel: "official BRODA SHAGGI",
      views: "40K views",
      time: "13 hours ago",
    },
    {
      thumbnail: Image3,
      title: "Funeral Of Former President Muhammadu Buhari | 1942-2025",
      channel: "Channels Television",
      views: "3.6K watching",
      time: "",
      live: true,
    },
  ];

  return (
    <main className="container-fluid text-secondary py-4">
      <div className="row g-4">
        {cards.map((card, i) => (
          <div key={i} className="col-12 col-sm-6 col-md-4 col-xl-3">
            <Card {...card} />
          </div>
        ))}
      </div>
    </main>
  );
};

export default Home;
