import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 
const products = [
  {
    id: 1,
    name: "iPhone 15",
    price: 79999,
    rating: 4.8,
    image: "https://picsum.photos/id/1/300/200"
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: 74999,
    rating: 4.7,
    image: "https://picsum.photos/id/2/300/200"
  },
  {
    id: 3,
    name: "OnePlus 12",
    price: 64999,
    rating: 4.6,
    image: "https://picsum.photos/id/3/300/200"
  },
  {
    id: 4,
    name: "Google Pixel 9",
    price: 84999,
    rating: 4.9,
    image: "https://picsum.photos/id/4/300/200"
  },
  {
    id: 5,
    name: "Nothing Phone 3",
    price: 49999,
    rating: 4.5,
    image: "https://picsum.photos/id/5/300/200"
  },
  {
    id: 6,
    name: "MacBook Air M4",
    price: 114999,
    rating: 4.9,
    image: "https://picsum.photos/id/6/300/200"
  },
  {
    id: 7,
    name: "Dell XPS 15",
    price: 129999,
    rating: 4.7,
    image: "https://picsum.photos/id/7/300/200"
  },
  {
    id: 8,
    name: "HP Spectre x360",
    price: 109999,
    rating: 4.6,
    image: "https://picsum.photos/id/8/300/200"
  },
  {
    id: 9,
    name: "Sony WH-1000XM5",
    price: 29999,
    rating: 4.8,
    image: "https://picsum.photos/id/9/300/200"
  },
  {
    id: 10,
    name: "Apple AirPods Pro",
    price: 24999,
    rating: 4.7,
    image: "https://picsum.photos/id/10/300/200"
  },
  {
    id: 11,
    name: "Samsung Galaxy Watch 7",
    price: 27999,
    rating: 4.5,
    image: "https://picsum.photos/id/11/300/200"
  },
  {
    id: 12,
    name: "Apple Watch Series 10",
    price: 45999,
    rating: 4.9,
    image: "https://picsum.photos/id/12/300/200"
  },
  {
    id: 13,
    name: "Canon EOS R50",
    price: 69999,
    rating: 4.8,
    image: "https://picsum.photos/id/13/300/200"
  },
  {
    id: 14,
    name: "Nikon Z30",
    price: 64999,
    rating: 4.6,
    image: "https://picsum.photos/id/14/300/200"
  },
  {
    id: 15,
    name: "PlayStation 5",
    price: 54999,
    rating: 4.9,
    image: "https://picsum.photos/id/15/300/200"
  },
  {
    id: 16,
    name: "Xbox Series X",
    price: 52999,
    rating: 4.8,
    image: "https://picsum.photos/id/16/300/200"
  },
  {
    id: 17,
    name: "iPad Air",
    price: 59999,
    rating: 4.7,
    image: "https://picsum.photos/id/17/300/200"
  },
  {
    id: 18,
    name: "Samsung Galaxy Tab S10",
    price: 62999,
    rating: 4.6,
    image: "https://picsum.photos/id/18/300/200"
  },
  {
    id: 19,
    name: "Amazon Kindle Paperwhite",
    price: 14999,
    rating: 4.8,
    image: "https://picsum.photos/id/19/300/200"
  },
  {
    id: 20,
    name: "JBL Flip 6",
    price: 11999,
    rating: 4.5,
    image: "https://picsum.photos/id/20/300/200"
  }
];
let result=products.map((item,ind)=>{
  return(
    <div className="card" key={item.id}>
      <img className="card-image" src={item.image} alt={item.name} />
      <h2 style={{ fontSize: '1.5rem'}}>{item.name}</h2>
      <h1 style={{ fontSize: '1.25rem' }}>₹{item.price}</h1>
     <h1 style={{ fontSize: '1.25rem' }}>
  ⭐ {item.rating}
</h1>
      <button className='btn'>Buy Now</button>
    </div>
  )
})
  return (
    <div>
      <div className="card-container">
      {result}
      </div>
    </div>
  )
}

export default App

        
 