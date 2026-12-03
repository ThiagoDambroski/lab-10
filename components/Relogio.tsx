"use client";

import React, { useState, useEffect } from 'react'

function Relogio() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('pt-PT'));
    }

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span>{time}</span>
  )
}

export default Relogio
