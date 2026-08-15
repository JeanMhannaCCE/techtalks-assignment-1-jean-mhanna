
"use client";
import React, { useState } from 'react';

export default function JoinButton() {
  const [joined, setJoined] = useState(false);

  return (
    <button 
      onClick={() => setJoined(!joined)}
      style={{
        padding: '8px 16px',
        backgroundColor: joined ? '#ef4444' : '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginTop: '10px'
      }}
    >
      {joined ? 'Leave Community' : 'Join Community'}
    </button>
  );
}
