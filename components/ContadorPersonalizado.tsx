"use client";

import React, { useState, useEffect } from 'react'

function ContadorPersonalizado({ title }: { title: string }) {
  const [likes, setLikes] = useState(0);
  const key = `likes-${title}`;

  useEffect(() => {
    const updateLikes = () => {
      setLikes(Number(localStorage.getItem(key)));
    }

    updateLikes();
    window.addEventListener('likesChanged', updateLikes);
    window.addEventListener('storage', updateLikes);

    return () => {
      window.removeEventListener('likesChanged', updateLikes);
      window.removeEventListener('storage', updateLikes);
    }
  }, [key]);

  const addLike = () => {
    const newValue = Number(localStorage.getItem(key)) + 1;
    setLikes(newValue);
    localStorage.setItem(key, String(newValue));
    window.dispatchEvent(new Event('likesChanged'));
  }

  return (
    <button onClick={addLike}>Likes: {likes}</button>
  )
}

export default ContadorPersonalizado
