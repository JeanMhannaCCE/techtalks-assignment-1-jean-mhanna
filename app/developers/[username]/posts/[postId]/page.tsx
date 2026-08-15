import React from 'react'

const postsPageId = async ({params}: {params:Promise<{username: string ; postId: string}>})=> {
const {username,postId}=await params;
  return (
    <div>
      <h1>{username} post number {postId}: </h1>
    </div>
  )
}

export default postsPageId