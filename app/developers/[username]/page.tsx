import React from 'react'

const UserPage = async({params}: {params: Promise<{username: string}>}) => {
const {username}=await params;
  return (
    <div>
        <h1> {username} </h1>
        <h3>Role: Full-Stack Software Engineer</h3>
        <p>Bio: Building distributed architectures, optimizing Next.js applications, and exploring local data stare systems.</p>
    </div>
  )
}

export default UserPage