import React from 'react'

const StudentCard = (props) => {
  return (
    <div>
        
        <div  className='userCard'>
            <h1>Name: {props.name}</h1>
            <p><b>Course : </b>{props.course}</p>
            <p><b>Roll No. : </b>{props.roll}</p>
        </div>
    </div>
  )
}

export default StudentCard