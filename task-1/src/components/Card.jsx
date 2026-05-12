import React, { useState } from 'react'

const Card = ({ user }) => {
  const [following, setFollowing] = useState(user.following)
  const [liked, setLiked] = useState(user.liked)
  const [followers, setFollowers] = useState(user.followers)
  const [likes, setLikes] = useState(user.likes)

  const teamStyles = {
    Avengers:    { banner: 'linear-gradient(135deg, #1a2744, #2d4a8a)', badge: { bg: 'rgba(59,130,246,0.25)', color: '#1d4ed8', border: 'rgba(59,130,246,0.5)' } },
    'S.H.I.E.L.D.': { banner: 'linear-gradient(135deg, #1a1a1a, #444)', badge: { bg: 'rgba(200,200,200,0.2)', color: '#555', border: 'rgba(200,200,200,0.4)' } },
    Sorcerers:   { banner: 'linear-gradient(135deg, #2a1040, #5b3080)', badge: { bg: 'rgba(167,139,250,0.25)', color: '#7c3aed', border: 'rgba(167,139,250,0.5)' } },
    'X-Men':     { banner: 'linear-gradient(135deg, #1a0000, #8b0000)', badge: { bg: 'rgba(239,68,68,0.2)', color: '#b91c1c', border: 'rgba(239,68,68,0.4)' } },
  }

  const fmt = (n) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
    if (n >= 1000) return Math.round(n / 1000) + 'K'
    return n
  }

  const style = teamStyles[user.team] || teamStyles['Avengers']

  const toggleFollow = () => {
    setFollowers(prev => following ? prev - 1 : prev + 1)
    setFollowing(prev => !prev)
  }

  const toggleLike = () => {
    setLikes(prev => liked ? prev - 1 : prev + 1)
    setLiked(prev => !prev)
  }

  return (
    <div className='w-64 bg-white rounded-xl overflow-hidden m-3 border border-gray-100 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg' style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* Banner */}
      <div className='relative h-20 flex items-end' style={{ background: style.banner }}>
        
        {/* Team Badge */}
        <span className='absolute top-2 right-3 text-xs font-semibold px-2 py-1 rounded-full uppercase tracking-wide'
          style={{ background: style.badge.bg, color: style.badge.color, border: `0.5px solid ${style.badge.border}` }}>
          {user.team}
        </span>

        {/* Avatar */}
        <div className='absolute -bottom-6 left-4 w-12 h-12 rounded-full border-2 border-white overflow-hidden bg-gray-200'>
          <img src={user.image} alt={user.name} className='w-full h-full object-cover' />
        </div>
      </div>

      {/* Body */}
      <div className='px-4 pt-9 pb-4'>

        {/* Name */}
        <h3 className='font-bold text-gray-900 text-base leading-tight'>{user.name}</h3>
        <p className='text-xs text-gray-400 mb-3'>{user.alias}</p>

        {/* About */}
        <p className='text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3'>{user.about}</p>

        {/* Divider */}
        <hr className='border-gray-100 mb-3' />

        {/* Stats */}
        <div className='flex gap-5 mb-4'>
          <div>
            <p className='text-sm font-bold text-gray-900'>{fmt(followers)}</p>
            <p className='text-xs text-gray-400 uppercase tracking-wide'>Followers</p>
          </div>
          <div>
            <p className='text-sm font-bold text-gray-900'>{fmt(likes)}</p>
            <p className='text-xs text-gray-400 uppercase tracking-wide'>Likes</p>
          </div>
        </div>

        {/* Buttons */}
        <div className='flex gap-2'>
          <button
            onClick={toggleFollow}
            className={`flex-1 h-8 rounded-lg text-xs font-medium transition-all duration-200 active:scale-95 ${
              following
                ? 'bg-blue-600 text-white border border-blue-600 hover:bg-blue-700'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}>
            {following ? '✓ Following' : '+ Follow'}
          </button>

          <button
            onClick={toggleLike}
            className={`flex-1 h-8 rounded-lg text-xs font-medium transition-all duration-200 active:scale-95 ${
              liked
                ? 'bg-rose-500 text-white border border-rose-500 hover:bg-rose-600'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}>
            {liked ? '❤️ Liked' : '🤍 Like'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Card