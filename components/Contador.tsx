"use client";

import React, { useState, useEffect } from 'react'

function Contador() {
  const [state, setState] = useState(0);
  const [list, setList] = useState<number[]>([0]);

  useEffect(() => {
    const count = Number(localStorage.getItem('count'));
    const savedList = localStorage.getItem('countList');

    setState(count);
    setList(savedList ? JSON.parse(savedList) : [count]);
  }, []);

  const itemList = (value: number) => {
    const newList = [...list, value];
    setList(newList);
    localStorage.setItem('countList', JSON.stringify(newList));
  }

  const changeStateValue = (newValue: number) => {
    newValue = newValue > 10 ? 10 : newValue;
    newValue = newValue < 0 ? 0 : newValue;

    if (newValue === state) {
      return;
    }

    setState(newValue);
    itemList(newValue);
    localStorage.setItem('count', String(newValue));
  }

  const checkCss = () => {
    if (state <= 3) {
      return "red"
    }

    if (state <= 7) {
      return "yellow"
    }

    return "green"
  }

  return (
    <>
      <div className="p-2 text-black" style={{backgroundColor: checkCss()}}>{state}</div>

      <div>
        <button onClick={() => changeStateValue(state + 1)}>Increment</button>
        <button onClick={() => changeStateValue(state - 1)}>Decrement</button>
        <button onClick={() => changeStateValue(0)}>Reset</button>
      </div>

      <ul>
        {list.map((l, i) =>
          <li key={i}>
            {l}
          </li>
        )}
      </ul>
    </>
  )
}

export default Contador