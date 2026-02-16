import React, { useEffect, useState } from 'react'
import { IoChevronForward , IoChevronBack } from "react-icons/io5";
import { Link, useNavigate, useParams } from 'react-router-dom';

function ViewStory() {

    const [stories, setStories] = useState(null);
    const navigate = useNavigate();
    const {id, tot} = useParams();


    useEffect(()=>{
        fetch(`http://localhost:3000/stories/${id}`)
        .then(data => data.json())
        .then(data => setStories(data))
        .catch(err => console.log(err))
    },[id]);

    useEffect(() => {
        const numericId = Number(id);
        const numericTot = Number(tot);
        if (!Number.isNaN(numericId) && !Number.isNaN(numericTot) && (numericId > numericTot || numericId <= 0)) {
            navigate("/");
        }
    }, [id, tot, navigate]);


  return (
    <div>
        { stories?(
            <div key={stories.id} className='d-flex justify-content-center align-items-center py-5 ' style={{backgroundColor:"#000000ef"}}>
                <Link className='mx-5' to={`/story/${Number(id)-1}/${tot}`} ><IoChevronBack className='text-light' /></Link>
                <img className='rounded-3' style={{height:"633px"}} src={stories.storyContent} alt='story'/>
                <Link className='mx-5' to={`/story/${Number(id)+1}/${tot}`} ><IoChevronForward className='text-light' /></Link>
            </div>
        ):(
            <p>Loading...</p>
        )
        }
    </div>
  )
}

export default ViewStory