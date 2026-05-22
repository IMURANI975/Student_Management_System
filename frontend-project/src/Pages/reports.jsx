import { useState } from "react"
import axios from "axios"

const Reports = () => {
  const today = new Date()
  const [month, setMonth] = useState(today.getMonth() + 1)
  const [year, setYear] = useState(today.getFullYear())
  const [term, setTerm] = useState("")
  const [report, setReport] = useState([])
  const [totalStudents, setTotalStudents] = useState(0)
  const [message, setMessage] = useState("")

  const handleSubmit = async(e)=>{
    e.preventDefault()

    try {
      let url = `http://localhost:4500/api/ssrms/report/monthly?month=${month}&year=${year}`
      if(term){
        url += `&term=${term}`
      }

      const response = await axios.get(url)
      setReport(response.data.report)
      setTotalStudents(response.data.totalStudents)
      setMessage("")
      console.log(response.data)
    } catch (error) {
      console.log(error)
      setReport([])
      setTotalStudents(0)
      setMessage("Failed to generate report")
    }
  }

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-2xl font-semibold">Reports</h2>
        <p className="mt-1 text-sm text-gray-600">View monthly student result reports.</p>
      </div>

      <div className="rounded border border-gray-200 bg-white p-4">
        <h3 className="mb-4 font-medium">Monthly Report</h3>
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-4">
          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Month</span>
            <input
              type="number"
              min="1"
              max="12"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setMonth(e.target.value)}
              value={month}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">Year</span>
            <input
              type="number"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setYear(e.target.value)}
              value={year}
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

          <div className="flex items-end">
            <button type="submit" className="cursor-pointer rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800">
              Generate
            </button>
          </div>
        </form>
      </div>

      <div className="mt-5 rounded border border-gray-200 bg-white p-4">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-medium">Report Preview</h3>
          <p className="text-sm text-gray-600">Total students: {totalStudents}</p>
        </div>

        {message && <p className="mb-4 text-sm text-gray-700">{message}</p>}

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="py-2 pr-4 font-medium">Rank</th>
                <th className="py-2 pr-4 font-medium">First name</th>
                <th className="py-2 pr-4 font-medium">Last name</th>
                <th className="py-2 pr-4 font-medium">Class</th>
                <th className="py-2 pr-4 font-medium">Total</th>
                <th className="py-2 pr-4 font-medium">Percentage</th>
                <th className="py-2 pr-4 font-medium">Grade</th>
              </tr>
            </thead>
            <tbody>
              {report.map((item)=>(
                <tr key={`${item.firstName}-${item.lastName}-${item.rank}`} className="border-b">
                  <td className="py-3 pr-4">{item.rank}</td>
                  <td className="py-3 pr-4">{item.firstName}</td>
                  <td className="py-3 pr-4">{item.lastName}</td>
                  <td className="py-3 pr-4">{item.className}</td>
                  <td className="py-3 pr-4">{item.totalMarks}</td>
                  <td className="py-3 pr-4">{item.percentage}</td>
                  <td className="py-3 pr-4">{item.grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Reports
