import React from 'react'

export default function layout({children}) {
  return (
    <div>
      <nav className='mt-8 p-10'>
        Mission  |  Vission
      </nav>
      {children}
    </div>
  )
}
