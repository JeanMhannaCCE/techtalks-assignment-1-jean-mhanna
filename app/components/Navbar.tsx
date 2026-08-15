import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-400 tracking-wide">DevMinds</h1>
      <ul className="flex space-x-6 text-sm font-medium text-gray-300">
        <li><a href="/" className="hover:text-blue-400 transition-colors">Home</a></li>
        <li><a href="/about" className="hover:text-blue-400 transition-colors">About</a></li>
        <li><a href="/communities" className="hover:text-blue-400 transition-colors">Communities</a></li>
        <li><a href="/topics" className="hover:text-blue-400 transition-colors">Topics</a></li>
        <li><a href="/developers" className="hover:text-blue-400 transition-colors">Developers</a></li>
      </ul>
    </nav>
  )
}

export default Navbar
