// src/components/content/Content.jsx
import React from "react";
import { cardData } from "../../Config/Data";
import Rcard from "../cardPage/Rcard";

const Content = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

      {cardData.map((item) => (
        <Rcard 
          key={item.id}
          title={item.title}
          desc={item.desc}
        />
      ))}

    </div>
  );
};

export default Content;
