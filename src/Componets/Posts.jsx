import React, { useEffect, useState } from 'react'
import loadingImg from '../assets/loading.png'
import { FiHeart } from "react-icons/fi";
import { RiChat3Line } from "react-icons/ri";
import { FiSend } from "react-icons/fi";

function Posts() {

    const [postData, setPostData] = useState([])
    
    useEffect(()=>{
        fetch("http://localhost:3000/posts")
        .then(data => data.json())
        .then(data => setPostData(data))
        .catch(err => console.log(err))
    },[])

  return (
    <div className='d-flex justify-content-center'>
        { postData.length > 0 ? (
            <div>
                {postData.map((post)=>(
                    <div key={post.id} className='m-4'>
                        <div className='d-flex my-2'>
                            <img className=' dp rounded-circle me-3' src={post.userImage} alt='profile image'/>
                            <h5>{post.username}</h5>
                        </div>
                        <img className='Pimg rounded-3' src={post.postImage} alt='post images'/>
                        <div className='d-flex'>
                            <div style={{cursor:"pointer"}} className='ic'><FiHeart className=' my-3 me-1 heart' /><a className='fs-6 text-decoration-none text-dark'>{post.likes.count}</a></div>
                            <div style={{cursor:"pointer"}} className='ic'><RiChat3Line className=' my-3 me-1' /><a className='fs-6 text-decoration-none text-dark'>{post.comments.length}</a></div>
                            <div style={{cursor:"pointer"}} className='ic'><FiSend  className=' my-3 me-1' /><a className='fs-6 text-decoration-none text-dark'>{post.shares.count}</a></div>
                        </div>
                        <p style={{width: "400px"}}>{post.caption}</p>
                    </div>
                ))}
            </div>
        ):(<div>Loading Posts...<img src={loadingImg} alt='loading img'/></div>)}
    </div>
  )
}

export default Posts