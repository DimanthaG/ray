export interface CompanyAgent {
  code: string
  letterDate: string
  title: "Mr." | "Mrs." | "Ms." | "Company"
  fullName: string
  address: string
  district: string
  phone?: string
  whatsappOnly?: boolean
  email?: string
}

export const companyAgents: CompanyAgent[] = [
  {
    code: "RP001",
    letterDate: "16/12/2026",
    title: "Mrs.",
    fullName: "Pinnaduwa Hewa Dilani Kanchana",
    phone: "071 068 6143",
    email: "dilanikanchana06@gmail.com",
    address: "216/C, Eranawilla, Mitiyagoda, Ambalangoda",
    district: "Galle",
  },
  {
    code: "RP002",
    letterDate: "16/12/2026",
    title: "Mr.",
    fullName: "Korotta Gamage Hemanatha Chandraguptha",
    phone: "070 7663980",
    whatsappOnly: true,
    email: "hemantha.chandraguptha@gmail.com",
    address: "187/1, Berathhuduwa Road, Gonapinuwala, Hikkaduwa",
    district: "Galle",
  },
  {
    code: "RP003",
    letterDate: "16/12/2026",
    title: "Mrs.",
    fullName: "Dersha Agnus Mark",
    phone: "075 224 4157",
    email: "derishmark@gmail.com",
    address: "265, Sri Sandarsanarama Mawatha, Central Junction, Kaluthara South",
    district: "Kaluthara",
  },
  {
    code: "RP004",
    letterDate: "16/12/2026",
    title: "Mr.",
    fullName: "Abdul Jabbar Mohommad Jakkath",
    phone: "077 082 2123",
    email: "mjakkath@gmail.com",
    address: "305A, OPD Road, Kalmunaikudy 12",
    district: "Amparai - Kalmunai",
  },
  {
    code: "RP005",
    letterDate: "16/12/2026",
    title: "Mrs.",
    fullName: "Sinnasamy Nirmali",
    phone: "077 668 1594",
    email: "nirmalisinnasamy@gmail.com",
    address: "No: 237 N, 3rd Lane, Wennawatta, Welampitiya",
    district: "Colombo",
  },
  {
    code: "RP006",
    letterDate: "16/12/2026",
    title: "Mr.",
    fullName: "Sadayan Surenthiran",
    phone: "077 772 2992",
    email: "surenthnews@gmail.com",
    address: "Global Max Networks Private Limited, No. 79, 2nd Floor, Kandasamy Kovil Road, Vavuniya",
    district: "Vavuniya",
  },
  {
    code: "RP007",
    letterDate: "16/12/2026",
    title: "Mr.",
    fullName: "Mudiyanselage Panitha Thushara Ratnayake",
    phone: "071 531 2293",
    email: "panitha155@gmail.com",
    address: "422/13, Sirimangalawatta, Piliyandala",
    district: "Colombo - Suburbs",
  },
  {
    code: "RP008",
    letterDate: "19/12/2026",
    title: "Mr.",
    fullName: "Musarak Mohamed Jeffreyn",
    phone: "075 588 3454",
    email: "jefrin786@gmail.com",
    address: "182, Java Street, Kinniya-06, Trincomalee",
    district: "Trincomalee",
  },
  {
    code: "RP009",
    letterDate: "19/12/2026",
    title: "Mr.",
    fullName: "Herath Bandaalage Sheronne Ivanka",
    phone: "077 136 0058",
    email: "sheronne.slic@gmail.com",
    address: "596/P/7, Paththiniya Waththa, Athurugiriya",
    district: "Colombo",
  },
  {
    code: "RP010",
    letterDate: "19/12/2026",
    title: "Mr.",
    fullName: "Seyyadu Mohamed Zacky",
    phone: "070 492 2611",
    email: "sandru793@gmail.com",
    address: "57/2/A, Batagolladeniya, Kandy",
    district: "Kandy",
  },
  {
    code: "RP011",
    letterDate: "21/12/2026",
    title: "Mr.",
    fullName: "Amila Batuwita",
    phone: "070 343 2525",
    email: "amilabatuwita@gmail.com",
    address: "No. 46/A, Gamini Pura, Hatton",
    district: "Nuwara Eliya",
  },
  {
    code: "RP012",
    letterDate: "21/12/2026",
    title: "Mrs.",
    fullName: "Walisundara Mudiyanselage Padma Kumari",
    phone: "075 553 2679",
    email: "padmiku7@gmail.com",
    address: "No. 145, Narangasthanna, Bokkawala",
    district: "Kandy",
  },
  {
    code: "RP013",
    letterDate: "21/12/2026",
    title: "Mr.",
    fullName: "Chanuka Wishwajith Amarasinghe",
    phone: "075 544 3263",
    email: "wishwajithahalepola@gmail.com",
    address: "No. 145, Narangasthanna, Bokkawala",
    district: "Kandy",
  },
]

export const agentDistricts = Array.from(
  new Set(companyAgents.map((agent) => agent.district))
)
