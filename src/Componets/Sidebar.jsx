import React from 'react'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import InstaText from '../assets/Insta_text.png'
import { GoHomeFill, GoSearch } from 'react-icons/go'
import { MdOutlineExplore } from 'react-icons/md'
import { BiMoviePlay } from 'react-icons/bi'
import { LiaFacebookMessenger } from 'react-icons/lia'
import { FaRegHeart, FaThreads } from 'react-icons/fa6'
import { CgAddR } from 'react-icons/cg'
import { BsPersonCircle, BsList } from 'react-icons/bs'
import { useNavigate } from 'react-router-dom'




function Sidebar() {

    const navigate = useNavigate();
    return (
        <>
            <Container fluid className='m-3'>
                <Row  className='d-flex flex-column g-4 position-fixed '>
                    <img style={{cursor:"pointer"}} className='Inimg' src={InstaText} alt='insta logo' />
                    <div className='ihov' style={{cursor:"pointer"}} ><GoHomeFill className='ic'/>Home</div>
                    <div className='ihov' style={{cursor:"pointer"}} ><GoSearch className='ic'/>Search</div>
                    <div className='ihov' style={{cursor:"pointer"}}><MdOutlineExplore className='ic'/>Explore</div>
                    <div className='ihov' style={{cursor:"pointer"}}><BiMoviePlay className='ic'/>Reels</div>
                    <div className='ihov' style={{cursor:"pointer"}}><LiaFacebookMessenger className='ic'/>Messages</div>
                    <div className='ihov' style={{cursor:"pointer"}}><FaRegHeart className='ic'/>Notifications</div>
                    <div className='ihov'style={{cursor:"pointer"}}><CgAddR className='ic '/>Create</div>
                    <div className='ihov' style={{cursor:"pointer"}} onClick={()=>(navigate("/profile"))}><BsPersonCircle className='ic' />Profile</div>
                </Row>
                <Row className='d-flex flex-column g-4 position-fixed bottom-0 mb-5'>
                    <div style={{cursor:"pointer"}}><FaThreads className='ic'/>Threads</div>
                    <div style={{cursor:"pointer"}}><BsList className='ic'/>More</div>
                </Row>

            </Container>
        </>
    )
}

export default Sidebar