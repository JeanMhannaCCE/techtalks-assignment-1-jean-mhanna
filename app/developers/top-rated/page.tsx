import React from 'react'
import Link from 'next/link'

const TopRatedPage = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Top Rated Developers</h1>
      <p className="text-gray-400">Recognizing our community leaders with high contributions:</p>

      <ul>
        <li>
          <Link href="/developers/jay-one">Jay-one</Link>
        </li>
        <li>
          <Link href="/developers/Carl-dev">Carl-dev</Link>
        </li>
      </ul>
    </div>
  )
}

export default TopRatedPage
