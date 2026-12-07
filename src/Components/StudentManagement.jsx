import React, { useEffect, useState } from 'react'

const StudentManagement = () => {
    const [text, setText] = useState("")
    const [ gen , setGen ] = useState()
    const [email, setEmail] = useState("")
    const [age , setAge] = useState();
    const [ course , setCourse ] = useState()
    const [ id , setId] = useState(null)
    const [stuList, setStuList] = useState(() => {
        const saved = localStorage.getItem("stulist");
        return saved ? JSON.parse(saved) : [] ;
    })
   
    useEffect(() => {
        localStorage.setItem("stulist", JSON.stringify(stuList))
    },[stuList])
    console.log(stuList)

    const saveDetails = (e) => {
        e.preventDefault()

        if (!text.trim() || !email.trim() || !age || !course || !gen) {
           alert("Please fill all fields");
            return;
        }

        if (id !== null) {
            setStuList(stuList.map((item) =>
                item.id === id
                    ? { ...item, name: text, age : age, email :email, course: course, gender: gen }
                    : item
            ))
            setId(null)
        } else {
            setStuList([...stuList, {
                id: Date.now(),
                name: text,
                age,
                email,
                course,
                gender: gen
            }])
        }

        setAge("");
        setCourse("Math");
        setEmail("");
        setText("");
        setGen("");
        setId(null);
    }

    const editDetails = (item) => {
        setText(item.name)
        setAge(item.age)
        setCourse(item.course)
        setEmail(item.email)
        setGen(item.gender)
        setId(item.id)
        
        
    }

    const deleteDetail = (single) => {
        const newArray = stuList.filter((item) => {
           if(single.id !== item.id ){
           return item ;
           }
        })
        setStuList(newArray);
    }
    
  return (
    <>
        <div className="container student-container">
            <div className="input">
                <h2>Student Management Application</h2>
                <form className="student-form" action="" onSubmit={saveDetails}>
                    <input type="text" 
                     placeholder='Enter Name'
                     value={text}
                     onChange={(e) => setText(e.target.value)}
                     />
                     <input type="email"
                     placeholder='Email'
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                      />
                      <input type="number" 
                      placeholder='Enter Age'
                      min={1}
                      value={age}
                      onChange={(e) => setAge(e.target.value)}/>

                    <select name="" id="" onChange={(e) => setCourse(e.target.value)}>
                        <option value="Math">Math</option>
                        <option value="Hindi">Hindi</option>
                        <option value="English">English</option>
                    </select>
                    <label className="radio-option" htmlFor="Male">
                        Male
                        <input
                            type="radio"
                            name="Gender"
                            id="Male"
                            value="Male"
                            checked={gen === "Male"}
                            onChange={(e) => setGen(e.target.value)}
                        />
                    </label>
                    <label className="radio-option" htmlFor="Female">
                        Female
                        <input
                            type="radio"
                            name="Gender"
                            id="Female"
                            value="Female"
                            checked={gen === "Female"}
                            onChange={(e) => setGen(e.target.value)}
                        />
                    </label>
                     <button type='submit'>{id == null ? "Add Student" : "Update"}</button>
                </form>
            </div>
        </div>
        <ol className="student-list">
            {stuList.map((item) => (
                <li key={item.id}>
                    <span><strong>Name</strong>{item.name}</span>
                    <span><strong>Age</strong>{item.age}</span>
                    <span><strong>Email</strong>{item.email}</span>
                    <span><strong>Course</strong>{item.course}</span>
                    <span><strong>Gender</strong>{item.gender}</span>
                    <button onClick={() => deleteDetail(item)}>Delete</button>
                    <button onClick={() => editDetails(item)}>Edit</button>
                </li>
            ))}
        </ol>
    </>
  )
}

export default StudentManagement