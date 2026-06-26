import React, { useEffect, useState } from "react";
import useFetch from "./useFetch";

const data = [
  {
    id: 1,
    title: "Brewster McCloud",
  },
  {
    id: 2,
    title: "Reckoning, The",
  },
  {
    id: 3,
    title: "Retro Puppet Master (Puppet Master 7)",
  },
  {
    id: 4,
    title: "Female Agents (Les femmes de l'ombre)",
  },
  {
    id: 5,
    title: "Bustin' Loose",
  },
  {
    id: 6,
    title: "Cecil B. DeMented",
  },
  {
    id: 7,
    title: "Red Beard (Akahige)",
  },
  {
    id: 8,
    title: "Yankee Doodle Dandy",
  },
  {
    id: 9,
    title: "Silent Night, Deadly Night",
  },
  {
    id: 10,
    title: "Lost in Austen",
  },
];

const App = () => {
  // const { data, error, loading } = useFetch(
  //   "https://jsonplaceholder.typicode.com/todos?_limit=10",
  // );
  const [left, setLeft] = useState(data.slice(0, 5));
  const [right, setRight] = useState(data.slice(5, 10));
  const [selectedLeft, setSelectedLeft] = useState([]);
  const [selectedRight, setSelectedRight] = useState([]);

  // useEffect(() => {
  //   setLeft(data?.slice(0, 5));
  //   setRight(data?.slice(5));
  // }, [data]);

  function handleRightAll() {
    setRight((prev) => [...prev, ...left]);
    setLeft([]);
    setSelectedRight([]);
    setSelectedLeft([]);
  }
  function handleLeftAll() {
    setLeft((prev) => [...prev, ...right]);
    setRight([]);
    setSelectedRight([]);
    setSelectedLeft([]);
  }
  function handleMoveRight() {
    if (selectedLeft.length === 0) {
      alert("Please select item from left side");
      return;
    }
    let ItemToMove = [];
    selectedLeft.forEach((val) => {
      ItemToMove.push(left.find((el) => el.id === val));
    });
    let ItemToRemove = left.filter((el) => !selectedLeft.includes(el.id));
    setSelectedLeft([]);
    setLeft(ItemToRemove);
    setRight((prev) => [...prev, ...ItemToMove]);
  }
  function handleMoveLeft() {
    if (selectedRight.length === 0) {
      alert("Please select item from right side");
      return;
    }
    let ItemToMove = [];
    selectedRight.forEach((val) => {
      ItemToMove.push(right.find((el) => el.id === val));
    });
    let ItemToRemove = right.filter((el) => !selectedRight.includes(el.id));
    setSelectedRight([]);
    setRight(ItemToRemove);
    setLeft((prev) => [...prev, ...ItemToMove]);
  }

  function selectLeftItem(id) {
    if (selectedLeft.includes(id)) {
      let newId = selectedLeft.filter((el) => el !== id);
      setSelectedLeft(newId);
    } else {
      setSelectedLeft((prev) => [...prev, id]);
    }
  }

  function selectRightItem(id) {
    if (selectedRight.includes(id)) {
      let newId = selectedRight.filter((el) => el !== id);
      setSelectedRight(newId);
    } else {
      setSelectedRight((prev) => [...prev, id]);
    }
  }

  return (
    <div>
      <h1>Simple Transfer Project</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "1em",
        }}
      >
        <div
          className="leftitem"
          style={{
            border: "1px solid black",
            height: "100%",
            padding: "1rem",
            borderRadius: "10px",
          }}
        >
          {left?.length > 0 && (
            <div>
              {left?.map((el, ind) => (
                <p
                  onClick={() => selectLeftItem(el.id)}
                  style={{
                    fontSize: "18px",
                    borderBottom: "1px solid grey",
                    padding: "0.3rem",
                    width: "100%",
                    color: selectedLeft.includes(el.id) ? "green" : "",
                    textAlign: "left",
                  }}
                  key={el.id}
                >
                  {el.title}
                </p>
              ))}
            </div>
          )}
        </div>
        <div
          className="btnlist"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            gap: "0.6rem",
            borderRight: "1px solid black",
            borderLeft: "1px solid black",
            height: "100%",
            marginTop: "20px",
          }}
        >
          <button
            style={{
              fontSize: "18px",
              width: "130px",
              borderRadius: "5px",
              cursor: "pointer",
              margin: "2px auto",
            }}
            onClick={handleRightAll}
          >
            Right All
          </button>
          <button
            style={{
              fontSize: "18px",
              width: "130px",
              borderRadius: "5px",
              cursor: "pointer",
              margin: "2px auto",
            }}
            onClick={handleMoveRight}
          >
            Move Right
          </button>
          <button
            style={{
              fontSize: "18px",
              width: "130px",
              borderRadius: "5px",
              cursor: "pointer",
              margin: "2px auto",
            }}
            onClick={handleMoveLeft}
          >
            Move Left
          </button>
          <button
            style={{
              fontSize: "18px",
              width: "130px",
              borderRadius: "5px",
              cursor: "pointer",
              margin: "2px auto",
            }}
            onClick={handleLeftAll}
          >
            Left All
          </button>
        </div>
        <div
          className="rightitem"
          style={{
            border: "1px solid black",
            height: "100%",
            padding: "1rem",
            borderRadius: "10px",
          }}
        >
          {right?.length > 0 && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                gap: "3px",
              }}
            >
              {right?.map((el, ind) => (
                <p
                  onClick={() => selectRightItem(el.id)}
                  style={{
                    fontSize: "18px",
                    borderBottom: "1px solid grey",
                    padding: "0.3rem",
                    width: "100%",
                    color: selectedRight.includes(el.id) ? "green" : "",
                    textAlign: "left",
                  }}
                  key={el.id}
                >
                  {el.title}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
