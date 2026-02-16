import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

function Stories() {

  const{id}= useParams();
  const [stories, setStories] = useState([]);
  const navigate = useNavigate();

  let tot = 0;

  useEffect(() => {
    fetch("http://localhost:3000/stories")
      .then(data => data.json())
      .then(data => setStories(data))
      .catch(err => console.log(err))
  },[])

  return (
    <div className='story d-flex my-3 mb-5'>
      <div className='d-none'>
        {tot = stories.length}
      </div>
      {stories.length > 0 ? (
        stories.map((story) => (
          <div key={story.id} style={{cursor:"pointer"}} className='St' onClick={()=>navigate(`story/${story.id}/${tot}`)}>
            <div className='gradient-border'>
                <img src={story.profileImage} alt='dpimg' className=' stdp rounded-circle' />
            </div>
            <p className='text-truncate ' style={{width:"75px"}}>{story.username} </p>
          </div>
        ))
      ) : (
        <p> Loading...</p>
      )}
    </div>)
}

export default Stories