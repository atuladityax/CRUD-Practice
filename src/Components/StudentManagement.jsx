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
        <div className="container">
            <div className="input">
                <h2>Student Management Application</h2>
                <form action="" onSubmit={saveDetails}>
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
                    <label htmlFor="Male">Male</label>
                        <input
                        type="radio"
                        name="Gender"
                        id="Male"
                        value="Male"
                        checked={gen === "Male"}
                        onChange={(e) => setGen(e.target.value)}
                        />

                        <label htmlFor="Female">Female</label>
                        <input
                        type="radio"
                        name="Gender"
                        id="Female"
                        value="Female"
                        checked={gen === "Female"}
                        onChange={(e) => setGen(e.target.value)}
                        />
                     <button type='submit'>{id == null ? "Add Student" : "Update"}</button>
                </form>
            </div>
        </div>
        <ol>
            {stuList.map((item,index) => (
               <div key={index} >
                 <li key={index}>
                    <span>{item.name}</span>
                    <span>{item.age}</span>
                    <span>{item.email}</span>
                    <span>{item.course}</span>
                    <span>{item.gender}</span>
                </li>
                <button onClick={(e) => deleteDetail(item)}>Delete</button>
                <button onClick={(e) => editDetails(item)}>Edit</button>
               </div>
            ))}
        </ol>
    </>
  )
}

export default StudentManagement