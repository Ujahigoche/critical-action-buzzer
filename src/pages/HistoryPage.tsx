"use client"

import { FilePlus } from "lucide-react"

interface History {
  id: string
  buzzerType: string
  category: string
  requestTime: string
  urgency: string
  closeTime: string
  dueTime: string
  status: "Pending" | "Done" | "In Progress"
}

const sampleHistory: History[] = [
  {
    id: "1",
    buzzerType: "Panic Button",
    category: "EPAC",
    requestTime: "06/26/2025 08:31:47",
    urgency: "500M",
    closeTime: "Toyota Honda",
    dueTime: "Hugo Odegbami",
    status: "Done",
  },
  {
    id: "2",
    buzzerType: "Panic Button",
    category: "EPAC",
    requestTime: "06/24/2025 15:54:55",
    urgency: "250M",
    closeTime: "Volvo B7R",
    dueTime: "Ezerate Onome",
    status: "Done",
  },
  {
    id: "3",
    buzzerType: "Teams Channel",
    category: "EPAC",
    requestTime: "06/24/2025 14:44:54",
    urgency: "550M",
    closeTime: "Solania Gminicity",
    dueTime: "Gbadebo Johnson",
    status: "Done",
  },
  {
    id: "4",
    buzzerType: "Panic Button",
    category: "EPAC",
    requestTime: "06/24/2025 13:34:53",
    urgency: "120M",
    closeTime: "BYD k9",
    dueTime: "Alaba Seun",
    status: "Done",
  },
  {
    id: "5",
    buzzerType: "Teams Channel",
    category: "EPAC",
    requestTime: "06/24/2025 12:24:52",
    urgency: "230M",
    closeTime: "Yutong ZK6120",
    dueTime: "Ebioma Babatunde",
    status: "Done",
  },
  {
    id: "6",
    buzzerType: "Teams Channel",
    category: "EPAC",
    requestTime: "06/24/2025 11:14:51",
    urgency: "650M",
    closeTime: "Toyota Coaster",
    dueTime: "Ilemobade Ajose",
    status: "Done",
  },
  {
    id: "7",
    buzzerType: "Teams Channel",
    category: "EPAC",
    requestTime: "06/24/2025 10:04:50",
    urgency: "450M",
    closeTime: "Iveco Urbanway",
    dueTime: "Okorie Austin",
    status: "Done",
  },
  {
    id: "8",
    buzzerType: "Teams Channel",
    category: "EPAC",
    requestTime: "06/24/2025 12:24:52",
    urgency: "230M",
    closeTime: "Yutong ZK6120",
    dueTime: "Ebioma Babatunde",
    status: "Done",
  },
  {
    id: "9",
    buzzerType: "Teams Channel",
    category: "EPAC",
    requestTime: "06/24/2025 11:14:51",
    urgency: "650M",
    closeTime: "Toyota Coaster",
    dueTime: "Ilemobade Ajose",
    status: "Done",
  },
  {
    id: "10",
    buzzerType: "Teams Channel",
    category: "EPAC",
    requestTime: "06/24/2025 10:04:50",
    urgency: "450M",
    closeTime: "Iveco Urbanway",
    dueTime: "Okorie Austin",
    status: "Done",
  },
]

const History = () => {
  const getStatusClass = (status: History["status"]) => {
    switch (status) {
      case "Pending":
        return "inline-block px-4 py-2 rounded-md text-sm font-bold text-black" + " bg-[#F1F10D]"
      case "Done":
        return "inline-block px-4 py-2 rounded-md text-sm font-bold bg-green-100 text-green-700"
      case "In Progress":
        return "inline-block px-4 py-2 rounded-md text-sm font-bold bg-blue-100 text-blue-800"
      default:
        return "inline-block px-4 py-2 rounded-md text-sm font-bold"
    }
  }

  const handleExport = () => {
    console.log("Exporting History...")
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      <div className="flex-shrink-0 px-8 py-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-semibold text-gray-900 m-0">History</h1>
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-3 px-6 py-3 text-white border-none rounded-lg text-base font-semibold cursor-pointer transition-colors duration-200 self-start hover:opacity-90 md:self-auto"
            style={{ backgroundColor: "#1F5D9F" }}
          >
            <FilePlus className="w-5 h-5" />
            Export
          </button>
        </div>
      </div>
      
      <div className="flex flex-col min-h-screen px-8">
        <div className="mt-25 overflow-hidden">
          <div className="h-full overflow-auto">
            <table className="w-full border-collapse">
              <thead className="sticky top-0 z-10">
                <tr>
                  <th
                    className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200"
                    style={{ color: "#00567B" }}
                  >
                    Buzzer Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Category</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Request Time</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Urgency</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Close Time</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Due Time</th>
                  <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wide bg-white border-b border-gray-200" style={{ color: "#00567B" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {sampleHistory.map((history) => (
                  <tr
                    key={history.id}
                    className="border-b border-gray-200 hover:bg-gray-100 transition-colors duration-150"
                    style={{ backgroundColor: "#F7F7F7" }}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{history.buzzerType}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{history.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="text-sm text-gray-900 font-medium">{history.requestTime.split(" ")[0]}</span>
                        <span className="text-xs text-gray-500">{history.requestTime.split(" ")[1]}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{history.urgency}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{history.closeTime}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{history.dueTime}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">
                      <span className={getStatusClass(history.status)}>{history.status}</span>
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

export default History
