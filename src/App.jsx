import { useState } from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Sidebar from './Componets/Sidebar';
import Feed from './Componets/Feed';
import Suggestions from './Componets/Suggestions';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Container fluid>
        <Row className='vh-100'>
          <Col md="3"><Sidebar/></Col>
          <Col md="5"><Feed/></Col>
          <Col md="4"><Suggestions/></Col>
        </Row>
      </Container>
    </>
  )
}

export default App
