/* import React, { useState } from 'react'
import { nanoid } from 'nanoid';

const Create = (props) => {
    const todos = props.todos;
    const settodos = props.settodos;
    const [title, settitle] = useState("");
    const submitHandler = (e) => {
        e.preventDefault();

        const newtodo = {
        id:nanoid(),
        title,
        isCompleted:false
        };

        let copytodos = [...todos];
        copytodos.push(newtodo);
        settodos(copytodos);

        settitle("");
  };
  const buttoncss = {
    color: "black",
    padding: "5px 10px",
    backgroundColor:"transparent",
    border: "1px solid black",
    borderRadius: "10px",
    marginTop: "5px",
    fontFamily:"system-UI",
  };
  return (
    <>
        <h1>Create Task</h1>
        <form onSubmit={submitHandler}>
        <input onChange={(e) => settitle(e.target.value)} value={title} type="text" placeholder='title' /><br />
        <button style={buttoncss}>Create Todo</button>
      </form>
    </>
  )
}

export default Create */

import React, { useState } from 'react'
import { nanoid } from 'nanoid';

const Create = (props) => {
    const todos= props.todos;
    const settodos = props.settodos;
    const [title, settitle] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();

    const newtodo = {
      id:nanoid(),
      title,
      isCompleted:false,
    }

    let copytodos = [...todos];
    copytodos.push(newtodo);
    settodos(copytodos);

    settitle("");
  }
  return (
    <div className='border w-[60%] p-10'>
        <h1 className='mb-10 text-5xl'>Set <span className='text-red-400'>Reminders</span> for <br /> tasks</h1>
      <form onSubmit={submitHandler}>
        <input 
        className='p-2 border Blue w-full text-2xl font-thin outline-0 '
        onChange = {(e)=>settitle(e.target.value)} value={title} type="text" placeholder='title' /> <br />
        <button className='mt-5 text-xl px-10 py-2 border rounded-xl'>Create Todo</button>
      </form>
    </div>
  )
}

export default Create