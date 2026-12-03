"use client";

import React, { useState, useEffect } from 'react'

function ContadorPage() {
  const [state, setState] = useState(0);
  const [list, setList] = useState<number[]>([]);

  useEffect(() => {
    setState(Number(localStorage.getItem('count')));
  }, []);

  const itemList = (value: number) => {
    setList([...list, value]);
  }

  const changeStateValue = (newValue: number) => {
    newValue = newValue > 10 ? 10 : newValue;
    newValue = newValue < 0 ? 0 : newValue;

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
      <div style={{backgroundColor: checkCss()}}>{state}</div>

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

export default ContadorPage