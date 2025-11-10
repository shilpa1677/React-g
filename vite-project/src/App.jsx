import React from 'react'
import Card from './components/Card';
import "./App.css"

const App = () => {
  const peoples = [
  {
    name: "Sunset Beach",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    description:
      "A breathtaking sunset over the ocean with golden light reflecting on the waves.",
  },
  {
    name: "Mountain Peak",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    description:
      "A tall, snow-covered mountain peak under a clear blue sky.",
  },
  {
    name: "Forest Trail",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b471",
    description:
      "A peaceful forest trail surrounded by green trees and sunlight filtering through.",
  },
  {
    name: "City Lights",
    image: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63",
    description:
      "A vibrant city skyline illuminated with colorful lights at night.",
  },
  {
    name: "Desert Dunes",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b472",
    description:
      "Golden sand dunes stretching into the distance under a warm sunset.",
  },
];

  return (
    <>
     
        <Card peoples={peoples}/>
      

    </>
  )
}

export default App