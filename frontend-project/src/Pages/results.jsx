import { useState , useEffect } from "react"
import { Link } from "react-router-dom"
import axios from "axios"

const Results = () => {
  const [results , setResults] = useState([])
  const [students, setStudents] = useState([])
  const [classes, setClasses] = useState([])
  const [mathsMarks, setMathsMarks] = useState("")
  const [scienceMarks, setScienceMarks] = useState("")
  const [englishMarks, setEnglishMarks] = useState("")
  const [kinyarwandaMarks, setKinyarwandaMarks] = useState("")
  const [socialMarks, setSocialMarks] = useState("")
  const [term, setTerm] = useState("")
  const [studentID, setStudentID] = useState("")
  const [classCode, setClassCode] = useState("")

  useEffect(()=>{
    fetchResults()
    fetchStudents()
    fetchClasses()
  },[])

  const fetchResults = async()=>{
    try {
      const response = await axios.get("http://localhost:4500/api/ssrms/result")
      setResults(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchStudents = async()=>{
    try {
      const response = await axios.get("http://localhost:4500/api/ssrms/student")
      setStudents(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchClasses = async()=>{
    try {
      const response = await axios.get("http://localhost:4500/api/ssrms/class")
      setClasses(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const getStudentName = (id) => {
    const student = students.find((item) => item._id === id)
    return student ? `${student.firstName} ${student.lastName}` : id
  }

  const getClassName = (id) => {
    const clss = classes.find((item) => item._id === id)
    return clss ? clss.className : id
  }

  const handleSubmit = async(e)=>{
    e.preventDefault()

    try {
      const data = {
        mathsMarks,
        scienceMarks,
        englishMarks,
        kinyarwandaMarks,
        socialMarks,
        term,
        studentID,
        classCode
      }

      const response = await axios.post("http://localhost:4500/api/ssrms/result", data)
      fetchResults()
      setMathsMarks("")
      setScienceMarks("")
      setEnglishMarks("")
      setKinyarwandaMarks("")
      setSocialMarks("")
      setTerm("")
      setStudentID("")
      setClassCode("")
      console.log(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const deleteResult = async(id)=>{
     try {
        const response = await axios.delete(`http://localhost:4500/api/ssrms/result/${id}`)
        fetchResults()
     } catch (error) {
        console.log(error)
     } 
  }

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-2xl font-semibold">Results</h2>
        <p className="mt-1 text-sm text-gray-600">Record subject marks for each student.</p>
      </div>

      <div className="rounded border border-gray-200 bg-white p-4">
        <h3 className="mb-4 font-medium">Add Result</h3>
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Student</span>
            <select
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setStudentID(e.target.value)}
              value={studentID}
            >
              <option value="">Select student</option>
              {students.map((student)=>(
                <option key={student._id} value={student._id}>
                  {student.firstName} {student.lastName}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Class</span>
            <select
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setClassCode(e.target.value)}
              value={classCode}
            >
              <option value="">Select class</option>
              {classes.map((clss)=>(
                <option key={clss._id} value={clss._id}>
                  {clss.className}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Term</span>
            <input
              type="number"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setTerm(e.target.value)}
              value={term}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Maths</span>
            <input
              type="number"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setMathsMarks(e.target.value)}
              value={mathsMarks}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Science</span>
            <input
              type="number"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setScienceMarks(e.target.value)}
              value={scienceMarks}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">English</span>
            <input
              type="number"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setEnglishMarks(e.target.value)}
              value={englishMarks}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Kinyarwanda</span>
            <input
              type="number"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setKinyarwandaMarks(e.target.value)}
              value={kinyarwandaMarks}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Social studies</span>
            <input
              type="number"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setSocialMarks(e.target.value)}
              value={socialMarks}
            />
          </label>

          <div className="flex items-end">
            <button type="submit" className="cursor-pointer rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800">
              Save result
            </button>
          </div>
        </form>
      </div>

      <div className="mt-5 rounded border border-gray-200 bg-white p-4">
        <h3 className="mb-4 font-medium">Recent Results</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="py-2 pr-4 font-medium">Student</th>
                <th className="py-2 pr-4 font-medium">Class</th>
                <th className="py-2 pr-4 font-medium">Term</th>
                <th className="py-2 pr-4 font-medium">Maths</th>
                <th className="py-2 pr-4 font-medium">Science</th>
                <th className="py-2 pr-4 font-medium">English</th>
                <th className="py-2 pr-4 font-medium">Kinyarwanda</th>
                <th className="py-2 pr-4 font-medium">Social</th>
                <th className="py-2 pr-4 font-medium">Total</th>
                <th className="py-2 pr-4 font-medium">Percentage</th>
                <th className="py-2 pr-4 font-medium">Grade</th>
                <th className="py-2 pr-4 font-medium">Registered at</th>
                <th className="py-2 pr-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result)=>(
                <tr key={result._id} className="border-b">
                  <td className="py-3 pr-4">
                    {result.studentID?.firstName
                      ? `${result.studentID.firstName} ${result.studentID.lastName}`
                      : getStudentName(result.studentID)}
                  </td>
                  <td className="py-3 pr-4">
                    {result.classCode?.className || getClassName(result.classCode)}
                  </td>
                  <td className="py-3 pr-4">{result.term}</td>
                  <td className="py-3 pr-4">{result.mathsMarks}</td>
                  <td className="py-3 pr-4">{result.scienceMarks}</td>
                  <td className="py-3 pr-4">{result.englishMarks}</td>
                  <td className="py-3 pr-4">{result.kinyarwandaMarks}</td>
                  <td className="py-3 pr-4">{result.socialMarks}</td>
                  <td className="py-3 pr-4">{result.totalMarks}</td>
                  <td className="py-3 pr-4">{result.percentage}</td>
                  <td className="py-3 pr-4">{result.grade}</td>
                  <td className="py-3 pr-4">{result.createdAt}</td>
                  <td className="py-3 pr-4 flex flex-row flex-wrap">
                    <Link to={`/update/`+result._id} className="cursor-pointer rounded bg-green-900  p-1.5 text-xs text-white hover:bg-green-800">edit</Link>
                    <button onClick={()=>deleteResult(result._id)}  className="cursor-pointer rounded bg-red-900  p-1.5 ml-1.5 text-xs text-white hover:bg-red-800">delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Results
