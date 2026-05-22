import { useState, useEffect } from "react"
import axios from "axios"

const Students = () => {
  const [students, setStudents] = useState([])
  const [classes, setClasses] = useState([])
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [gender, setGender] = useState("male")
  const [dateOfBirth, setDateOfBirth] = useState("")
  const [classCode, setClassCode] = useState("")

  useEffect(() => {
    fetchStudents()
    fetchClasses()
  }, [])

  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://localhost:4500/api/ssrms/student")
      setStudents(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchClasses = async () => {
    try {
      const response = await axios.get("http://localhost:4500/api/ssrms/class")
      setClasses(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const data = { firstName, lastName, gender, dateOfBirth, classCode }
      const response = await axios.post("http://localhost:4500/api/ssrms/student", data)
      fetchStudents()
      setFirstName("")
      setLastName("")
      setGender("male")
      setDateOfBirth("")
      setClassCode("")
      console.log(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-2xl font-semibold">Students</h2>
        <p className="mt-1 text-sm text-gray-600">Register students and keep basic information.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <form onSubmit={handleSubmit} className="rounded border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-medium">Add Student</h3>

          <label className="mb-3 block">
            <span className="mb-1 block text-sm text-gray-700">First name</span>
            <input
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e) => setFirstName(e.target.value)}
              value={firstName}
            />
          </label>

          <label className="mb-3 block">
            <span className="mb-1 block text-sm text-gray-700">Last name</span>
            <input
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e) => setLastName(e.target.value)}
              value={lastName}
            />
          </label>

          <label className="mb-3 block">
            <span className="mb-1 block text-sm text-gray-700">Gender</span>
            <select
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e) => setGender(e.target.value)}
              value={gender}
            >
              <option value="male">male</option>
              <option value="female">female</option>
            </select>
          </label>

          <label className="mb-3 block">
            <span className="mb-1 block text-sm text-gray-700">Date of birth</span>
            <input
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e) => setDateOfBirth(e.target.value)}
              value={dateOfBirth}
            />
          </label>

          <label className="mb-4 block">
            <span className="mb-1 block text-sm text-gray-700">Class</span>
            <select
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e) => setClassCode(e.target.value)}
              value={classCode}
            >
              <option value="">Select class</option>
              {classes.map((clss) => (
                <option key={clss._id} value={clss._id}>
                  {clss.className}
                </option>
              ))}
            </select>
          </label>

          <button type="submit" className="cursor-pointer rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800">
            Save student
          </button>
        </form>

        <div className="rounded border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-medium">Student List</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b text-gray-600">
                  <th className="py-2 pr-4 font-medium">First name</th>
                  <th className="py-2 pr-4 font-medium">Last name</th>
                  <th className="py-2 pr-4 font-medium">Gender</th>
                  <th className="py-2 pr-4 font-medium">Date of birth</th>
                  <th className="py-2 pr-4 font-medium">Class</th>
                  <th className="py-2 pr-4 font-medium">Registered at</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id} className="border-none">
                    <td className="py-3 pr-3">{student.firstName}</td>
                    <td className="py-3 pr-3">{student.lastName}</td>
                    <td className="py-3 pr-3">{student.gender}</td>
                    <td className="py-3 pr-3">{student.dateOfBirth}</td>
                    <td className="py-3 pr-3">
                      {student.classCode?.className || student.classCode}
                    </td>
                    <td className="py-3 pr-4">{student.createdAt}</td>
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

export default Students
