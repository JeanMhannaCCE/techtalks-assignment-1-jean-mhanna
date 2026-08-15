import React from 'react'
import Link from 'next/link'

const communitiesPage = () => {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-extrabold text-white tracking-tight">All Technical Communities</h1>
      <p className="text-gray-400 max-w-2xl text-base leading-relaxed">
        Select a specialized cluster sector sharing your engineering stack below:
      </p>

      <ul className="list-disc pl-5 space-y-2 mt-4 text-blue-400">
        <li>
          <Link href="/communities/web-development" className="hover:underline text-lg font-medium">
            Web Development Page
          </Link>
        </li>
        <li>
          <Link href="/communities/mobile-development" className="hover:underline text-lg font-medium">
            Mobile Development Page
          </Link>
        </li>
        <li>
          <Link href="/communities/ui-ux" className="hover:underline text-lg font-medium">
            UI / UX Design Page
          </Link>
        </li>
      </ul>
    </div>
  )
}

export default communitiesPage
