import { useEffect, useState } from 'react'
import './App.css'
import Watch from './components/Watch/Watch'

function App() {

  // public e watches.json file create kora hoise sekhan theke
  // api call kora hoise  */

  const [watches,setWatches] = useState ([]);

  useEffect(() =>{
    fetch("watches.json")
    .then(res => res.json())
    .then(data =>setWatches(data));
  },[])

  // const watches =[
  //   {id: 1,name: 'Apple watch',price: 200},
  //   {id: 2,name: 'Samsu watch',price: 150},
  //   {id: 3,name: 'MI watch',price: 100},
  // ]

// api  call chara data load

//   const watches =[
//   { "id": 1, "name": "Apple Watch Series 9", "price": 399 },
//   { "id": 2, "name": "Samsung Galaxy Watch 6", "price": 349 },
//   { "id": 3, "name": "Garmin Forerunner 265", "price": 449 },
//   { "id": 4, "name": "Fitbit Sense 2", "price": 299 },
//   { "id": 5, "name": "Amazfit GTR 4", "price": 199 }
// ]

  return (
    <>
     <h1>Vite + React</h1>
     {
      watches.map(watch => <Watch key={watch.id} watch={watch}></Watch>)
     }
    </>
  )
}

export default App
