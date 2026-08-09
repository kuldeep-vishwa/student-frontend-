import { use, useEffect, useState } from 'react'
import'./App.css'
import axios from 'axios'

function App(){
  const BASE_URL = 'https://student-backend-lbx5.onrender.com'

  const[id, setId] = useState('')
  const[name, setName] = useState('')
  const[course, setcourse]= useState('')
  const[students, setStudents]=useState([])
  const[isEdit,SetIsEdit]=useState(false)
  const[editId,setEditId] = useState('')


  function handleId(event) {
    setId(event.target.value)
  }
  function handleName(event) {
    setName(event.target.value)
  }
  function handleCourse(event) {
    setcourse(event.target.value)
  }
  
  async function fetchStudentData(){
    const response = await axios.get(BASE_URL + '/students') //http://127.0.0.1:8000/students
    setStudents(response.data)
  } 
  useEffect(() => {
    fetchStudentData()
  },[])

  async function sendData(){
    if(isEdit === true){
     const response =await axios.put(BASE_URL + '/students/' + editId,{
      id: id,
      name: name,
      course: course
     })
     window.alert(response.data.message)

    } else{
     const response =await axios.post(BASE_URL + '/students',{
      id: id,
      name: name,
      course: course
     })
     window.alert(response.data.message)
    }
    
  }

  function editStudent(student){
    setId(student.id)
    setName(student.name)
    setcourse(student.course)
    SetIsEdit(true)
    setEditId(student.id)

  }

  async function deleteStudent(student){
    const response = await axios.delete(BASE_URL + '/students/'+ student.id)
    window.alert(response.data.message)
    fetchStudentData()
  }
  
  return(
   <div className='container'>
     <h1>Student Managment System</h1>
     <form className='student-form'> 
     <input type="number" placeholder='Student ID'onChange={handleId} value={id}/>
     <input type="text" placeholder='student name'onChange={handleName}value={name} />
     <input type="text" placeholder='student course'onChange={handleCourse}value={course} />

     <button onClick={sendData}>{isEdit ? 'Update': 'Submit'}</button>

     </form>
     <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>NAME</th>
          <th>COURSE</th>
          <th>EDIT</th>
          <th>DELETE</th>
        </tr>
      </thead>
      <tbody>
      {students.map((student) => {
        return(
          <tr key={student.id}>
            <td>{student.id}</td>
            <td>{student.name}</td>
            <td>{student.course}</td>
            <td><button className='edit-btn' onClick={() => editStudent(student)}>EDIT</button></td>
            <td><button className='delete-btn' onClick={() => {deleteStudent(student)}}>DELETE</button></td>
          </tr>
        )
      })}
      </tbody>
      </table>
   </div>
  )
}
export default App