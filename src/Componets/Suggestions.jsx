import React, { useState, useEffect } from 'react'

function Suggestions() {

    const [profile, setProfile] = useState(null)
    const [suggestions, setSuggestions] = useState([])
    const [followStatus, setFollowStatus] = useState({})
    const [activeButton, setActiveButton] = useState({})


    useEffect(() => {
        fetch("http://localhost:3000/profiles")
            .then(data => data.json())
            .then(data => setProfile(Array.isArray(data) ? data[0] : data))
            .catch(err => console.log(err))

        fetch("http://localhost:3000/Suggestions")
            .then(data => data.json())
            .then(data => setSuggestions(data))
            .catch(err => console.log(err))
    }, [])

    function followHandle(Fid){
        setFollowStatus(prev =>
            ({
            ...prev,
            [Fid]: prev[Fid] === "Following" ? "Follow" : "Following"
        }))
        setActiveButton(prev => ({
            ...prev,
            [Fid]: !prev[Fid]
        }))
    }

    return (
        <div className='w-75 mx-4'>
            {profile ?
                <div key={profile.id} className='my-4'>
                    <div className='d-flex my-2 '>
                        <div className='gradient-bordermyp'>
                            <img className=' dp rounded-circle ' src={profile.profileImage} alt='profile image' />
                        </div>
                        
                        <h5 className='ms-2'>{profile.username}</h5>
                        <small className='text-primary ms-auto '>Switch</small>
                    </div>
                </div> :
                <div>Loading...</div>}
            <div className='d-flex'>
                <p>Suggested for You</p>
                <b className='ms-auto'>See All</b>
            </div>
            {suggestions.length > 0 ? (
                <div>
                    {suggestions.map((suggestion) => (
                        <div key={suggestion.id} className='my-3 sug d-flex'>
                            <div className='d-flex '>
                                <img className=' dp rounded-circle me-2' src={suggestion.profileImage} alt='profile image' />
                                <h5>{suggestion.username}</h5>
                            </div>
                            <button className={`ms-auto btt fw-bold text-decoration-none text-primary ${activeButton[suggestion.id] ? 'active' : ''}`} onClick={()=>followHandle(suggestion.id)}>{followStatus[suggestion.id] || "Follow"}</button>
                        </div>
                    ))}
                    
                </div>
            ) : (<div>Loading...</div>)}
        </div>
    )
}

export default Suggestions