export interface CompanyAgent {
  code: string
  letterDate: string
  title: "Mr." | "Mrs." | "Ms." | "Company"
  fullName: string
  address: string
  district: string
  phone?: string
}

export const companyAgents: CompanyAgent[] = [
  {
    code: "RP001",
    letterDate: "16/12/2026",
    title: "Mrs.",
    fullName: "Pinnaduwa Hewa Dilani Kanchana",
    address: "216/C, Eranawilla, Mitiyagoda, Ambalangoda",
    district: "Galle",
  },
  {
    code: "RP002",
    letterDate: "16/12/2026",
    title: "Mr.",
    fullName: "Korotta Gamage Hemanatha Chandraguptha",
    address: "187/1, Berathhuduwa Road, Gonapinuwala, Hikkaduwa",
    district: "Galle",
  },
  {
    code: "RP003",
    letterDate: "16/12/2026",
    title: "Mrs.",
    fullName: "Dersha Agnus Mark",
    address: "265, Sri Sandarsanarama Mawatha, Central Junction, Kaluthara South",
    district: "Kaluthara",
  },
  {
    code: "RP004",
    letterDate: "16/12/2026",
    title: "Mr.",
    fullName: "Abdul Jabbar Mohommad Jakkath",
    address: "27 B, Hospital Road, Sainthamaruthu – 09",
    district: "Amparai - Kalmunai",
  },
  {
    code: "RP005",
    letterDate: "16/12/2026",
    title: "Mrs.",
    fullName: "Sinnasamy Nirmali",
    address: "No: 237 N, 3rd Lane, Wennawatta, Welampitiya",
    district: "Colombo",
  },
  {
    code: "RP006",
    letterDate: "16/12/2026",
    title: "Mr.",
    fullName: "Sadayan Surenthiran",
    address: "School Lane, Samalankulam, Vavuniya",
    district: "Vavuniya",
  },
  {
    code: "RP007",
    letterDate: "16/12/2026",
    title: "Mr.",
    fullName: "Mudiyanselage Panitha Tharusha Rathnayaka",
    address: "422/13, Sirimangalawatta, Piliyandala",
    district: "Colombo - Suburbs",
  },
]

export const agentDistricts = Array.from(
  new Set(companyAgents.map((agent) => agent.district))
)
