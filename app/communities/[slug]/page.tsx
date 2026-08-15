import { Params } from 'next/dist/server/request/params'
import React from 'react'
import JoinButton from '@/app/components/JoinButton';

const communityPage = async ({params}: {params: Promise<{slug: string}>}) => {
const {slug}=await params;
  return (
    <div>
      <h1>Community: {slug}</h1>
      <p>Information: Welcome to the dedicated {slug} digital forum hub. Discuss project structures, share engineering ressources and participate in peer code reviews.</p>
      <JoinButton />
    </div>
  )
}

export default communityPage 