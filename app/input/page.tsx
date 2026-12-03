"use client";

import React, { useState } from 'react'

function InputPage() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("HTML");
  const [task, setTask] = useState("");
  const [list, setList] = useState<string[]>([]);

  const categories = ["HTML", "CSS", "JavaScript", "React", "Next.js"];

  const addTask = () => {
    if (task.trim() !== "") {
      setList([...list, task]);
      setTask("");
    }
  }

  const deleteTask = (index: number) => {
    const newList = [...list];
    newList.splice(index, 1);
    setList(newList);
  }

  const editTask = (index: number) => {
    const newValue = prompt("Edit task", list[index]);

    if (newValue !== null && newValue.trim() !== "") {
      const newList = [...list];
      newList[index] = newValue;
      setList(newList);
    }
  }

  return (
    <>
      <h2>Input</h2>

      <input
        type="text"
        aria-label="Text"
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <p>{text}</p>

      <h2>Categories</h2>

      <select aria-label="Category" value={category} onChange={e => setCategory(e.target.value)}>
        {categories.map((c, i) =>
          <option key={i} value={c}>{c}</option>
        )}
      </select>

      <p>{category}</p>

      <h2>Tasks</h2>

      <input
        type="text"
        aria-label="Task"
        value={task}
        onChange={e => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {list.map((l, i) =>
          <li key={i}>
            {l}
            <button onClick={() => editTask(i)}>Edit</button>
            <button onClick={() => deleteTask(i)}>Delete</button>
          </li>
        )}
      </ul>
    </>
  )
}

export default InputPage