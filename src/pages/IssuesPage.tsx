"use client"

// import { FilePlus } from "lucide-react"

interface Issue {
  id: string
  accountnumber: string
  category: string
  sysaidID: string
  assignedSysaidResolver: string
  sysaidTicketLogDuration: string
  Impact: string
  resolver: string
  comments: string
  status: "Pending" | "Resolved" | "In Progress"
}

const sampleIssues: Issue[] = [
  {
    id: "1",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
  {
    id: "2",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
  {
    id: "3",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
  {
    id: "4",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
  {
    id: "5",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
  {
    id: "6",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
  {
    id: "7",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
  {
    id: "8",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
  {
    id: "9",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
  {
    id: "10",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
  {
    id: "11",
    accountnumber: "11022033030",
    category: "EPAC",
    sysaidID: "123-SWA-2333",
    assignedSysaidResolver: "Ojo Tolu",
    sysaidTicketLogDuration: "48 Hours",
    Impact: "High",
    resolver: "TOLU OJO",
    comments: "I LOVE GIRLS MUAH",
    status: "Pending",
  },
]

const MyIssues = () => {
  const getStatusClass = (status: Issue["status"]) => {
    switch (status) {
      case "Pending":
        return "inline-block px-4 py-2 rounded-md text-sm font-bold text-black" + " bg-[#F1F10D]"
      case "Resolved":
        return "inline-block px-4 py-2 rounded-md text-sm font-bold bg-green-100 text-green-700"
      case "In Progress":
        return "inline-block px-4 py-2 rounded-md text-sm font-bold bg-blue-100 text-blue-800"
      default:
        return "inline-block px-4 py-2 rounded-md text-sm font-bold"
    }
  }

  // const handleExport = () => {
  //   console.log("Exporting issues...")
  // }

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <div className="flex-shrink-0 px-8 py-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-semibold text-gray-900 m-0">My Issues</h1>
          {/* <button
            onClick={handleExport}
            className="inline-flex items-center gap-3 px-6 py-3 text-white border-none rounded-lg text-base font-semibold cursor-pointer transition-colors duration-200 self-start hover:opacity-90 md:self-auto"
            style={{ backgroundColor: "#1F5D9F" }}
          >
            <FilePlus className="w-5 h-5" />
            Export
          </button> */}
        </div>
      </div>

      <div className="flex flex-col min-h-screen px-8">
        <div className="mt-25 overflow-hidden">
          <div className="h-full overflow-auto">
            <table className="w-full border-collapse">
              <thead className="sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200"style={{ color: "#00567B" }}>Account Number</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Category</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Sysaid ID</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Assigned sysaid resolver</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Sysaid ticket log duration</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Impact</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Resolver</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Comments</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {sampleIssues.map((issue) => (
                  <tr
                    key={issue.id}
                    className="border-b border-gray-200 hover:bg-gray-100 transition-colors duration-150"
                    style={{ backgroundColor: "#F7F7F7" }}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{issue.accountnumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{issue.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{issue.sysaidID}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{issue.assignedSysaidResolver}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{issue.sysaidTicketLogDuration}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{issue.Impact}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{issue.resolver}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{issue.comments}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">
                      <span className={getStatusClass(issue.status)}>{issue.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  )
}

export default MyIssues


