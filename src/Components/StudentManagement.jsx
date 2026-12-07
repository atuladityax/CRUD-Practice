import React, { useState } from 'react'

const StudentManagement = () => {
    const [stuList, setStuList] = useState(() => {
        const saved = localStorage.getItem("stulist");
        return saved ? JSON.parse(saved) : [] ;
    })
   

    const saveDetails = (e) => {
        e.preventDefault()
        setStuList([...stuList ,{id : Date.now() ,name: text , email:email , course : course}])
    }
  return (
    <>
        <div className="container">
            <div className="input">
                <h2>Student Management Application</h2>
                <form action="">
                    <input type="text" 
                     placeholder='Enter Name'
                     />
                     <input type="email"
                     placeholder='Email'
                      />
                     <input type="text"
                     placeholder='Course'
                      />

                     <button onSubmit={saveDetails} >Add Student</button>
                </form>
            </div>
        </div>
    </>
  )
}

export default StudentManagement