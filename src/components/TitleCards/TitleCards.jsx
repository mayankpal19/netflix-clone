import React, { useEffect ,useRef} from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data.js'


const TitleCards = () => {


const cardsRef= useRef();
const handlewheel=(event)=>{
  event.preventDefault();
  cardsRef.current.scrollleft+=event.deltaY;
  
}
useEffect(() => {cardsRef.current.addEventListener('wheel', handlewheel);},[]);


  return (
    <div className='titlecards'>
      <h2> Popular on Netflix</h2>
      <div className="card-list" ref={cardsRef}>
      {cards_data.map((card , index)=>{
 return <div className="card" key={index}>
  <img src={card.image} alt="" />
  <p>cards.name</p>
 </div>
      })}
    </div>
    </div>
  )
}

export default TitleCards
