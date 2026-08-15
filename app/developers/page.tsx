import React from 'react'
import Link from 'next/link'

const developersPage = () => {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-800 pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Developers Directory</h1>
        <p className="text-gray-400 mt-1">This page contains the list of <Link href="/developers/new-members" className="text-blue-400 hover:underline">new members</Link> and <Link href="/developers/top-rated" className="text-blue-400 hover:underline">top rated</Link> developers.</p>
      </div>
      
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <li className="bg-gray-800 border border-gray-700 p-4 rounded-lg space-y-2">
          <strong className="text-lg text-white block">Jay-one</strong>
          <ul className="text-sm space-y-1">
            <li><Link href="/developers/jay-one" className="text-blue-400 hover:underline block">View Profile</Link></li>
            <li><Link href="/developers/jay-one/posts/101" className="text-gray-400 hover:text-white transition-colors block">See post number 101</Link></li>
            <li><Link href="/developers/jay-one/posts/102" className="text-gray-400 hover:text-white transition-colors block">See post number 102</Link></li>
          </ul>
        </li>

        <li className="bg-gray-800 border border-gray-700 p-4 rounded-lg space-y-2">
          <strong className="text-lg text-white block">Carl-dev</strong>
          <ul className="text-sm space-y-1">
            <li><Link href="/developers/Carl-dev" className="text-blue-400 hover:underline block">View Profile</Link></li>
            <li><Link href="/developers/Carl-dev/posts/201" className="text-gray-400 hover:text-white transition-colors block">See post number 201</Link></li>
            <li><Link href="/developers/Carl-dev/posts/202" className="text-gray-400 hover:text-white transition-colors block">See post number 202</Link></li>
          </ul>
        </li>
      </ul>
    </div>
  )
}

export default developersPage
