import React from 'react'
import Stories from './Stories'
import Posts from './Posts'

function Feed() {
  return (
    <div className='d-block justify-content-center bg-light'>
    <Stories/>
    <Posts/>
    </div>
  )
}

export default Feed