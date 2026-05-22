import axios from "axios"
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"

const UpdateResult = ()=>{
  const [mathsMarks, setMathsMarks] = useState("")
  const [scienceMarks, setScienceMarks] = useState("")
  const [englishMarks, setEnglishMarks] = useState("")
  const [kinyarwandaMarks, setKinyarwandaMarks] = useState("")
  const [socialMarks, setSocialMarks] = useState("")
  const [term, setTerm] = useState("")
  const [studentID, setStudentID] = useState("")
  const [classCode, setClassCode] = useState("")
  const [message, setMessage] = useState("")

  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(()=>{
    fetchResult()
  },[id])

  const fetchResult = async()=>{
    try {
      const response = await axios.get(`http://localhost:4500/api/ssrms/result/${id}`)
      const result = response.data
      setMathsMarks(result.mathsMarks)
      setScienceMarks(result.scienceMarks)
      setEnglishMarks(result.englishMarks)
      setKinyarwandaMarks(result.kinyarwandaMarks)
      setSocialMarks(result.socialMarks)
      setTerm(result.term)
      setStudentID(result.studentID)
      setClassCode(result.classCode)
    } catch (error) {
      console.log(error)
      setMessage("Failed to load result")
    }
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

      const response = await axios.patch(`http://localhost:4500/api/ssrms/result/${id}`, data)
      console.log(response.data)
      setMessage("Result updated successfully")
      navigate("/results")
    } catch (error) {
      console.log(error)
      setMessage("Failed to update result")
    }
  }

  return(
    <section>
      <div className="mb-5">
        <h2 className="text-2xl font-semibold">Update Result</h2>
        <p className="mt-1 text-sm text-gray-600">Edit marks and save changes.</p>
      </div>

      <div className="rounded border border-gray-200 bg-white p-4">
        {message && <p className="mb-4 text-sm text-gray-700">{message}</p>}

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Student ID</span>
            <input
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setStudentID(e.target.value)}
              value={studentID}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Class ID</span>
            <input
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setClassCode(e.target.value)}
              value={classCode}
            />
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
              Update result
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default UpdateResult
