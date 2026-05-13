import React from 'react'
import StudentCard from './component/StudentCard'
import CounterApp from './component/CounterApp'

const App = () => {

    const studentData = [
        {
            id: 1,
            name: "Nisha",
            course: "BCA",
            rollno: 25
        },

        {
            id: 2,
            name: "Nisha",
            course: "BCA",
            rollno: 25
        },

        {
            id: 3,
            name: "Nisha",
            course: "BCA",
            rollno: 25
        },

        {
            id: 4,
            name: "Nisha",
            course: "BCA",
            rollno: 25
        },
    ]
  return (
    <div>
        <h1 className='heading'>Student Card</h1>
        {studentData.map((elem) => (
            <StudentCard id={elem.id} name={elem.name} course={elem.course} roll={elem.rollno} />
        ))}

        <CounterApp />
    </div>
  )
}

export default App