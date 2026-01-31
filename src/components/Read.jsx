/* import React from 'react'

const Read = (props) => {
    const todos = props.todos;
    const settodos = props.settodos;
    const rendertodos = todos.map(todo=>{
    return <li style = {{color: todo.isCompleted ? "green" : "tomato"}} key={todo.id}>{todo.title}</li>
  })
  return (
    <>
        <h1 style = {{color:"tomato"}}>Pending Todos</h1>
        <ol>{rendertodos}</ol>
    </>
  )
}

export default Read */

import React from 'react'

const Read = (props) => {
    const todos =props.todos;
    const settodos = props.settodos;

    const deleteHandler = (id) =>{
    const filtertodo = todos.filter((todo) => todo.id != id);
    settodos(filtertodo);
  }

  const renderusers = todos.map((todo)=>{
    return <li key={todo.id} className='flex justify-between items-center p-3 bg-pink-400 rounded-xl m-5'> <span className='text-xl font-medium'>{todo.title}</span> 
    <button className = "text-sm font-medium border p-1.5 rounded-xl bg-yellow-400" onClick={() => deleteHandler (todo.id)}>Delete</button></li>
  })
  return (
    <div className='ml-10 border w-[40%]'>
        <h1 className='p-10 mb-10 text-5xl'> <span className='text-yellow-400'>Pending</span> Todo</h1>
      <ol>{renderusers}</ol>
    </div>
  )
}

export default Read