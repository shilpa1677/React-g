import React from "react";

const Card = ({peoples}) => {
  console.log(peoples);
  return (
    <div className="card-container">
      {peoples.map((people) => {
      return(
      <div className="card">
        <div>
        <img src={people.img} alt="profile image" className="card-image" />
        <div className="card-content">
          <h3 className="card-title"> {people.name}</h3>
          <p className="card-description">{people.description}</p>
        
        </div>
      </div>
    </div>
  );
})};
</div>
  );
};

export default Card;