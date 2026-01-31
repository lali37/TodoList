/*import React, { useState } from 'react'

const App = () => {
  const [todos, settodos] = useState([
    {id:1, title:"Hum", iscompleted: false},
  ])
  const [title, settitle] = useState("");
  const [completed, setcompleted] = useState(false);
  const [gender, setgender] = useState();
  const [city, setcity] = useState("mumbai");
  return (
    <div>
      <h1>Create Todo</h1>
      <form>
        <input onChange = {(e) => settitle(e.target.value) } value = {title} type="text" placeholder='title' /> <br />
        <input onChange = {(e) => setcompleted(e.target.checked)} checked = {completed} type="checkbox" /> Completed <br />
        <input onChange = {(e) => setgender(e.target.value)} checked = {gender == "male" && true}  value = "male" type="radio" /> Male
        <input onChange = {(e) => setgender(e.target.value)} checked = {gender == "female" && true} value = "female" type="radio" /> Female <br />
        <select onChange={(e) => setcity(e.target.value)} value={city}>
          <option value="delhi">Delhi</option>
          <option value="mumbai">Mumbai</option>
          <option value="kolkata">Kolkata</option>
        </select>
      </form>
    </div>
  )
}

export default App */

import { useState } from 'react'
import Read from './components/Read';
import Create from './components/Create';

const App = () => {
  const [todos, settodos] = useState([
    {id:1, title:"HI", isCompleted:false},
  ])

  

  
  return (
    <div className="text-white flex w-screen h-screen bg-gray-700 p-10">
      <Create todos={todos} settodos={settodos}/>
      <Read todos={todos} settodos = {settodos}/> 
    </div>
  )
}

export default App