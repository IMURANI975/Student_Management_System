import { useState,useEffect } from "react"
import axios from "axios"

const Class = () => {
   const [classes,setClasses] = useState([])
   const [className , setclassName] = useState("")
   const [classTeacher , setclassTeacher] = useState("")
   const [academicYear , setAcademicYear] = useState("")
   useEffect(()=>{
     fetchClasses()
   },[])

   const fetchClasses = async()=>{
    try {
      const response = await axios.get("http://localhost:4500/api/ssrms/class")
      setClasses(response.data)
    } catch (error) {
      console.log(error)
    }
   }

   const handleSubmit = async(e)=>{
    e.preventDefault();
    try {
        const data = {className , classTeacher , academicYear}
        const response = await axios.post("http://localhost:4500/api/ssrms/class",data)
        fetchClasses()
        console.log(response.data)
    } catch (error) {
        console.log(error) 
    }
   }

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-2xl font-semibold">Classes</h2>
        <p className="mt-1 text-sm text-gray-600">Register and view school classes.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <form onSubmit={handleSubmit} className="rounded border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-medium">Add Class</h3>

          <label className="mb-3 block">
            <span className="mb-1 block text-sm text-gray-700">Class name</span>
            <input 
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setclassName(e.target.value)}
              value={className}
            
             />
          </label>

          <label className="mb-3 block">
            <span className="mb-1 block text-sm text-gray-700">Class teacher</span>
            <input
               className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setclassTeacher(e.target.value)}
              value={classTeacher}
               />
          </label>

          <label className="mb-4 block">
            <span className="mb-1 block text-sm text-gray-700">Academic year</span>
            <input 
             onChange={(e)=>setAcademicYear(e.target.value)}
            value={academicYear}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700" />
          </label>

          <button type="submit" className="rounded bg-gray-900 px-4 py-2 text-sm cursor-pointer text-white hover:bg-gray-800">
            Save class
          </button>
        </form>

        <div className="rounded border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-medium">Class List</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b text-gray-600">
                  <th className="py-2 pr-3 font-medium">Class</th>
                  <th className="py-2 pr-3 font-medium">Teacher</th>
                  <th className="py-2 pr-3 font-medium">academicYear</th>
                  <th className="py-2 pr-3 font-medium">registerdAt</th>
                </tr>
              </thead>
              <tbody>
                  {classes.map((clss)=>(
                    <tr key={clss._id}>
                    <td className="py-3 pr-4">{clss.className}</td>
                    <td className="py-3 pr-4">{clss.classTeacher}</td>
                    <td className="py-3 pr-4">{clss.academicYear}</td>
                    <td className="py-3 pr-4">{clss.createdAt}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Class
