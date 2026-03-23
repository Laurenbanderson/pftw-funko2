import "./App.css";
import { useState} from "react";

import ItemCard from "./ItemCard/ItemCard";
import Masthead from "./Masthead/Masthead";
import {nanoid} from "nanoid";

function App() {
  const [collection, setCollection] = useState([

    {
      funko: "Agent P",
      from: "Phineas & Ferb",
      number: "1627",
      released: "2025",
      onDisplay: true,
      image: "./agentP.png",
      id: "1"
    },
    {
      funko: "Holiday Groot",
      from: "Guardians of the Galaxy",
      number: "536",
      released: "2019",
      onDisplay: false,
      image: "./holidayGroot.png",
      id: "2"
    },
    {
      funko: "Yzma",
      from: "The Emperor's New Groove",
      number: "1032",
      released: "2021",
      onDisplay: false,
      image: "./yzma.png",
      id: "3"
    },
    {
      funko: "Alien",
      from: "Toy Story",
      number: "525",
      released: "2019",
      onDisplay: true,
      image: "./alien.png",
      id: "4"
        },
    {
      funko: "Alien in Claw",
      from: "Toy Story",
      number: "1595",
      released: "2025",
      onDisplay: true,
      image: "./alienClaw.png",
      id: "5"
    },
    {
      funko: "Alien remix as Randall",
      from: "Toy Story & Monsters INC.",
      number: "761",
      released: "2021",
      onDisplay: true,
      image: "./alienRandall.png",
      id: "6"
    }
  ]);

function deleteCard(id) {
  console.log("delete me", id);
  const updatedArray = collection.filter((funko) => {
    return funko.id !== id;
  });
  setCollection(updatedArray)
}
function duplicateCard(id) {
  console.log("duplicate me", id);
  const  matchingCard = collection.find((funko) => {
    return funko.id === id
  });
  const updatedCollection = {...matchingCard, id: nanoid()}
  setCollection([...collection, updatedCollection]);
}

  return (
    <>
    <div className="page">
   {/* Masthead goes here */}
   <Masthead />
      <div className="collection">
        {collection.map((funko) => {
          return (
            <ItemCard
            key={funko.id}
            deleteFn={deleteCard}
            duplicateFn={duplicateCard}
            {...funko} />
          )
        })}
      </div>
    </div>
<h4>I first started collecting Funkos in 2021 when I met my now husband.</h4>
    </>
  )
}

export default App;