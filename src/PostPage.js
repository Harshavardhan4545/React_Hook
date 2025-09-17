import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import DataContext from './context/DataContext'

const PostPage = () => {
  const{posts} = useContext(DataContext)
  return (
    <main>
        <h1>PostPage</h1>
        
    </main>
  )
}

export default PostPage