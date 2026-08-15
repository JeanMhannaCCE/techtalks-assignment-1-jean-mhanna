import React from 'react'
import JoinButton from '../../components/JoinButton'

const MobileDevelopmentPage = () => {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-extrabold text-white tracking-tight">Mobile Development Page</h1>
      <p className="text-gray-400 max-w-2xl text-base leading-relaxed">
        Information: Welcome to the mobile development community. Discuss cross-platform apps, Swift, Kotlin, and React Native frameworks here.
      </p>
      <JoinButton />
    </div>
  )
}

export default MobileDevelopmentPage
