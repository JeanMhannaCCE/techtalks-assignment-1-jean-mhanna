import React from 'react'
import Link from 'next/link'

const NewMembersPage = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white">New Members Page</h1>
      <p className="text-gray-400">Welcome to our newest onboarded programmers:</p>

      <ul>
        <li>
          <Link href="/developers/Sarah-Dev">Sarah-Dev</Link>
        </li>
        <li>
          <Link href="/developers/Alex-Cloud">Alex-Cloud</Link>
        </li>
      </ul>
    </div>
  )
}

export default NewMembersPage
