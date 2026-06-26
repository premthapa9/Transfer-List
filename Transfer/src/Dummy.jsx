import React, { useState } from "react";

const INITIAL_DATA = [
  { id: 1, title: "Brewster McCloud" },
  { id: 2, title: "Reckoning, The" },
  { id: 3, title: "Retro Puppet Master (Puppet Master 7)" },
  { id: 4, title: "Female Agents (Les femmes de l'ombre)" },
  { id: 5, title: "Bustin' Loose" },
  { id: 6, title: "Cecil B. DeMented" },
  { id: 7, title: "Red Beard (Akahige)" },
  { id: 8, title: "Yankee Doodle Dandy" },
  { id: 9, title: "Silent Night, Deadly Night" },
  { id: 10, title: "Lost in Austen" },
];

// 3. Reusable Sub-component to keep code DRY
const ListColumn = ({ items, selectedIds, onToggleSelect }) => {
  return (
    <div style={styles.columnContainer}>
      {items.map((item) => {
        const isSelected = selectedIds.has(item.id); // O(1) Lookup with Set
        return (
          <p
            key={item.id}
            onClick={() => onToggleSelect(item.id)}
            style={{
              ...styles.item,
              color: isSelected ? "green" : "black",
              fontWeight: isSelected ? "bold" : "normal",
            }}
          >
            {item.title}
          </p>
        );
      })}
    </div>
  );
};

const App = () => {
  const [left, setLeft] = useState(() => INITIAL_DATA.slice(0, 5));
  const [right, setRight] = useState(() => INITIAL_DATA.slice(5, 10));

  // 1. Using Sets instead of Arrays for O(1) performance
  const [selectedLeft, setSelectedLeft] = useState(new Set());
  const [selectedRight, setSelectedRight] = useState(new Set());

  // Handle Selection Toggle
  const toggleSelect = (id, setSelected) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // 2. Optimized Single-Pass Movement Logic
  const moveSelected = (
    source,
    setSource,
    setTarget,
    selectedIds,
    setSelectedIds,
  ) => {
    if (selectedIds.size === 0) {
      alert("Please select at least one item.");
      return;
    }

    const toKeep = [];
    const toMove = [];

    // Single pass separation: O(N) execution time
    for (const item of source) {
      if (selectedIds.has(item.id)) {
        toMove.push(item);
      } else {
        toKeep.push(item);
      }
    }

    setSource(toKeep);
    setTarget((prev) => [...prev, ...toMove]);
    setSelectedIds(new Set()); // Reset selections
  };

  const handleRightAll = () => {
    setRight((prev) => [...prev, ...left]);
    setLeft([]);
    setSelectedLeft(new Set());
  };

  const handleLeftAll = () => {
    setLeft((prev) => [...prev, ...right]);
    setRight([]);
    setSelectedRight(new Set());
  };

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h1>Simple Transfer Project</h1>

      <div style={styles.grid}>
        {/* Left Column */}
        <ListColumn
          items={left}
          selectedIds={selectedLeft}
          onToggleSelect={(id) => toggleSelect(id, setSelectedLeft)}
        />

        {/* Middle Action Buttons */}
        <div style={styles.btnList}>
          <button style={styles.btn} onClick={handleRightAll}>
            Right All
          </button>
          <button
            style={styles.btn}
            onClick={() =>
              moveSelected(
                left,
                setLeft,
                setRight,
                selectedLeft,
                setSelectedLeft,
              )
            }
          >
            Move Right
          </button>
          <button
            style={styles.btn}
            onClick={() =>
              moveSelected(
                right,
                setRight,
                setLeft,
                selectedRight,
                setSelectedRight,
              )
            }
          >
            Move Left
          </button>
          <button style={styles.btn} onClick={handleLeftAll}>
            Left All
          </button>
        </div>

        {/* Right Column */}
        <ListColumn
          items={right}
          selectedIds={selectedRight}
          onToggleSelect={(id) => toggleSelect(id, setSelectedRight)}
        />
      </div>
    </div>
  );
};

// 4. Moving inline layout styling objects out of render cycles
const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1em",
    alignItems: "start",
  },
  columnContainer: {
    border: "1px solid black",
    minHeight: "300px",
    padding: "1rem",
    borderRadius: "10px",
  },
  item: {
    fontSize: "18px",
    borderBottom: "1px solid grey",
    padding: "0.3rem",
    width: "100%",
    textAlign: "left",
    cursor: "pointer",
    margin: 0,
  },
  btnList: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    gap: "0.6rem",
    borderRight: "1px solid black",
    borderLeft: "1px solid black",
    padding: "0 10px",
  },
  btn: {
    fontSize: "18px",
    width: "130px",
    borderRadius: "5px",
    cursor: "pointer",
    padding: "5px 0",
  },
};

export default App;
