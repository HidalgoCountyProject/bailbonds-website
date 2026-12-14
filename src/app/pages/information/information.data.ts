// Content adapted from the supplied v4 reference and the county's official directory and detention page.
// https://www.hidalgocounty.us/m/directory/department?did=139
// https://www.hidalgocounty.us/3007/Detention
// Jail contact: https://www.hidalgocounty.us/DocumentCenter/View/69772/Your-Guide-to-Victim-Services
// Review these sources when updating contact details or visitation schedules.
export interface Court {
  name: string; phone: string; fax?: string; floor: string; hours?: string; mailing?: string;
  address?: string;
  staff: [string, string, string, string?, string?][]; url?: string; notes?: string; email?: string;
  tollFree?: string; hideStaffHeading?: boolean; staffPhotos?: Record<string, string>;
  staffInitials?: Record<string, string>;
}

export const COURTS: Court[] = [
  {
    "name": "County Clerk’s Office",
    "phone": "956-318-2100",
    "tollFree": "888-318-2811",
    "hideStaffHeading": true,
    "staffPhotos": { "Arturo Guajardo, Jr.": "assets/images/arturo-guajardo-jr.jpg" },
    "fax": "956-318-2105",
    "floor": "1st Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "mailing": "Hidalgo County Clerk’s Office, P.O. Box 58, Edinburg, TX 78540",
    "staff": [
      [
        "Arturo Guajardo, Jr.",
        "County Clerk",
        "956-318-2100"
      ]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=139"
  },
  {
    "name": "County Court #1",
    "hideStaffHeading": true,
    "staffPhotos": { "Rodolfo Gonzalez": "assets/images/rodolfo-gonzalez.png" },
    "phone": "956-318-2375",
    "fax": "956-318-2373",
    "floor": "4th Floor",
    "hours": "Monday–Friday, 8:00 AM–12:00 PM; 1:00–5:00 PM",
    "staff": [
      [
        "Rodolfo Gonzalez",
        "Judge",
        "956-318-2375"
      ]
    ]
  },
  {
    "name": "County Court #2",
    "hideStaffHeading": true,
    "staffInitials": { "Jaime Palacios": "JP" },
    "phone": "956-318-2380",
    "fax": "956-318-2384",
    "floor": "4th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      [
        "Jaime Palacios",
        "Judge Court of Law",
        "956-318-2380"
      ]
    ]
  },
  {
    "name": "County Court #4",
    "hideStaffHeading": true,
    "staffPhotos": { "Fred Garza": "assets/images/fred-garza.jpg" },
    "phone": "956-318-2390",
    "floor": "4th Floor",
    "staff": [
      [
        "Fred Garza",
        "Judge Court at Law",
        "956-318-2390"
      ]
    ]
  },
  {
    "name": "County Court #5",
    "hideStaffHeading": true,
    "staffPhotos": { "Arnoldo Cantu": "assets/images/arnoldo-cantu.jpg" },
    "phone": "956-318-2460",
    "fax": "956-318-2463",
    "floor": "4th Floor",
    "staff": [
      [
        "Arnoldo Cantu",
        "Judge Court at Law",
        "956-318-2460"
      ]
    ]
  },
  {
    "name": "County Court #6",
    "hideStaffHeading": true,
    "staffPhotos": { "Albert Garcia": "assets/images/albert-garcia.jpg" },
    "staffInitials": { "Pedro Lobato": "PL" },
    "phone": "956-289-7400",
    "fax": "956-289-7812",
    "floor": "4th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      [
        "Albert Garcia",
        "Judge",
        "956-289-7400"
      ],
      [
        "Pedro Lobato",
        "Court Coordinator",
        "",
        "pedro.lobato@co.hidalgo.tx.us"
      ]
    ]
  },
  {
    "name": "County Court #7",
    "hideStaffHeading": true,
    "staffInitials": { "Sergio Valdez": "SV" },
    "phone": "956-292-7780",
    "floor": "5th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      [
        "Sergio Valdez",
        "Judge",
        "956-292-7780"
      ]
    ]
  },
  {
    "name": "County Court #8",
    "hideStaffHeading": true,
    "staffInitials": { "Omar Maldonado": "OM" },
    "phone": "956-292-7740",
    "floor": "5th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      [
        "Omar Maldonado",
        "Judge",
        "956-292-7740"
      ]
    ]
  },
  {
    "name": "County Court #9",
    "hideStaffHeading": true,
    "staffPhotos": { "Patricia O’Caña-Olivarez": "assets/images/patricia-ocana-olivarez.jpg" },
    "staffInitials": {
      "Letty Castañeda": "LC",
      "Francisco Javier Fuentes Jr.": "FF",
      "Lisa M. Flores": "LF",
      "Robert Rodriguez Jr.": "RR"
    },
    "phone": "956-292-7036",
    "floor": "5th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      [
        "Patricia O’Caña-Olivarez",
        "Judge",
        "956-292-7036"
      ],
      [
        "Letty Castañeda",
        "Court Coordinator",
        "956-292-7036 Ext. 6662"
      ],
      [
        "Francisco Javier Fuentes Jr.",
        "Assistant Court Coordinator",
        "956-292-7036 Ext. 6661"
      ],
      [
        "Lisa M. Flores",
        "Court Reporter",
        "956-292-7036 Ext. 6665"
      ],
      [
        "Robert Rodriguez Jr.",
        "Bailiff",
        "956-292-7036 Ext. 6663"
      ]
    ]
  },
  {
    "name": "County Court #10",
    "hideStaffHeading": true,
    "staffInitials": {
      "Armando J. Marroquin": "AM",
      "Robert Ramon": "RR",
      "Brenda Gonzalez": "BG",
      "Jovanny Cruz": "JC",
      "Alex Garcia": "AG"
    },
    "phone": "956-292-7042",
    "floor": "5th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "mailing": "100 N. Closner Blvd., 5th Floor, Edinburg, TX 78539",
    "staff": [
      [
        "Armando J. Marroquin",
        "Judge",
        "956-292-7042"
      ],
      [
        "Robert Ramon",
        "Court Coordinator",
        "Ext. 6653",
        "robert.ramon@co.hidalgo.tx.us"
      ],
      [
        "Brenda Gonzalez",
        "Assistant Court Coordinator",
        "Ext. 6654",
        "brenda.gonzalez@co.hidalgo.tx.us"
      ],
      [
        "Jovanny Cruz",
        "Court Reporter",
        "Ext. 6652",
        "jovanny.cruz@co.hidalgo.tx.us"
      ],
      [
        "Alex Garcia",
        "Bailiff",
        ""
      ]
    ]
  },
  {
    "name": "District Clerk’s Office",
    "phone": "956-318-2200",
    "fax": "956-318-2251",
    "floor": "2nd Floor",
    "mailing": "District Clerks Office, P.O. Box 87, Edinburg, TX 78539",
    "staff": [],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=139"
  },
  {
    "name": "District Clerk",
    "staffInitials": { "Laura Hinojosa": "LH" },
    "hideStaffHeading": true,
    "email": "districtclerk@co.hidalgo.tx.us",
    "phone": "956-318-2200",
    "fax": "956-318-2251",
    "floor": "Not listed",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "mailing": "P.O. Box 87, Edinburg, TX 78539",
    "staff": [
      [
        "Laura Hinojosa",
        "District Clerk",
        "956-318-2200",
        "districtclerk@co.hidalgo.tx.us",
        "Email Laura Hinojosa"
      ]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=139"
  },
  {
    "name": "92nd District Court",
    "hideStaffHeading": true,
    "staffPhotos": { "Luis M. Singleterry": "assets/images/luis-singleterry.png" },
    "staffInitials": { "Luis M. Singleterry": "LS", "Victor Hernandez": "VH", "Heriberto Perez": "HP" },
    "phone": "956-318-2250",
    "fax": "956-318-2345",
    "floor": "6th Floor",
    "staff": [
      ["Luis M. Singleterry", "Judge", "956-318-2250"],
      ["Victor Hernandez", "Court Coordinator", "956-318-2250", "victor.hernandez@co.hidalgo.tx.us"],
      ["Heriberto Perez", "Bailiff", "956-318-2250", "heriberto.perez@co.hidalgo.tx.us"]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=33"
  },
  {
    "name": "93rd District Court",
    "hideStaffHeading": true,
    "staffPhotos": { "Fernando Mancias": "assets/images/fernando-mancias.jpg" },
    "staffInitials": { "Fernando Mancias": "FM" },
    "phone": "956-318-2255",
    "fax": "956-318-2552",
    "floor": "6th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      ["Fernando Mancias", "Judge", "956-318-2255"]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=50"
  },
  {
    "name": "139th District Court",
    "hideStaffHeading": true,
    "staffPhotos": { "J.R. \"Bobby\" Flores": "assets/images/bobby-flores.jpg" },
    "staffInitials": {
      "J.R. \"Bobby\" Flores": "JF",
      "Norberto Gonzalez": "NG",
      "Cecilia Paz": "CP",
      "Maria Ramirez": "MR",
      "Victoria Rodriguez": "VR"
    },
    "phone": "956-318-2260",
    "fax": "956-383-7608",
    "floor": "6th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      ["J.R. \"Bobby\" Flores", "Judge", "956-318-2260"],
      ["Norberto Gonzalez", "Bailiff", ""],
      ["Cecilia Paz", "Court Coordinator", ""],
      ["Maria Ramirez", "Assistant Court Coordinator", ""],
      ["Victoria Rodriguez", "Court Reporter", ""]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=46"
  },
  {
    "name": "206th District Court",
    "hideStaffHeading": true,
    "staffPhotos": { "Rose Guerra Reyna": "assets/images/rose-guerra-reyna.jpg" },
    "staffInitials": {
      "Rose Guerra Reyna": "RR",
      "Diana Thrash": "DT",
      "Delma Silva": "DS",
      "Leobardo Romero": "LR"
    },
    "phone": "956-318-2265",
    "fax": "956-318-2005",
    "floor": "6th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      ["Rose Guerra Reyna", "Judge", "956-318-2265"],
      ["Diana Thrash", "Court Reporter", "956-318-2265"],
      ["Delma Silva", "Court Coordinator", "956-318-2265"],
      ["Leobardo Romero", "Assistant Court Coordinator", "956-318-2265"]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=51"
  },
  {
    "name": "275th District Court",
    "hideStaffHeading": true,
    "staffPhotos": { "Marla Cuellar": "assets/images/marla-cuellar.jpg" },
    "staffInitials": { "Marla Cuellar": "MC" },
    "phone": "956-318-2270",
    "fax": "956-318-2589",
    "floor": "6th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      ["Marla Cuellar", "Judge", "956-318-2270"]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=52"
  },
  {
    "name": "332nd District Court",
    "hideStaffHeading": true,
    "staffInitials": {
      "Juan R. Alvarez": "JA",
      "Mona Rodriguez": "MR",
      "Lizette Gonzalez": "LG",
      "Hector Trevino": "HT",
      "Emily E. Cardenas": "EC"
    },
    "phone": "956-318-2275",
    "fax": "956-318-2698",
    "floor": "6th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      ["Juan R. Alvarez", "Judge", ""],
      ["Mona Rodriguez", "Court Coordinator", "", "mona.rodriguez@co.hidalgo.tx.us"],
      ["Lizette Gonzalez", "Assistant Court Coordinator", "", "lizette.gonzalez@co.hidalgo.tx.us"],
      ["Hector Trevino", "Court Officer", "", "hector.trevino@hidalgocountycscd.org"],
      ["Emily E. Cardenas", "Court Reporter", "", "emily.cardenas@co.hidalgo.tx.us"]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=34"
  },
  {
    "name": "370th District Court",
    "hideStaffHeading": true,
    "staffPhotos": { "Noe Gonzalez": "assets/images/noe-gonzalez.jpg" },
    "staffInitials": { "Noe Gonzalez": "NG" },
    "phone": "956-318-2280",
    "fax": "956-318-2285",
    "floor": "7th Floor",
    "staff": [
      ["Noe Gonzalez", "Judge", "956-318-2280"]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=53"
  },
  {
    "name": "389th District Court",
    "hideStaffHeading": true,
    "staffPhotos": { "Leticia \"Letty\" Lopez": "assets/images/letty-lopez.jpg" },
    "staffInitials": {
      "Leticia \"Letty\" Lopez": "LL",
      "Alfredo A. Cantu": "AC",
      "Aida Rodriguez": "AR",
      "Raquel Flores": "RF",
      "Regina Vasquez": "RV"
    },
    "phone": "956-318-2080",
    "fax": "956-318-2084",
    "floor": "7th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      ["Leticia \"Letty\" Lopez", "Judge", "956-318-2080"],
      ["Alfredo A. Cantu", "Assistant Court Coordinator", "956-318-2080"],
      ["Aida Rodriguez", "Court Coordinator", "956-318-2080"],
      ["Raquel Flores", "Bailiff", "956-318-2080"],
      ["Regina Vasquez", "Court Reporter", ""]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=54"
  },
  {
    "name": "398th District Court",
    "hideStaffHeading": true,
    "staffPhotos": { "Keno Vasquez": "assets/images/keno-vasquez.jpg" },
    "staffInitials": { "Keno Vasquez": "KV" },
    "phone": "956-318-2470",
    "fax": "956-318-2475",
    "floor": "7th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      ["Keno Vasquez", "Judge", "956-318-2470"]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=35"
  },
  {
    "name": "430th District Court",
    "hideStaffHeading": true,
    "staffInitials": {
      "Orlando J. Esquivel": "OE",
      "Jessica Maye": "JM",
      "Taylor Ramirez": "TR",
      "Roman Rodriguez": "RR",
      "Annett Avalos": "AA"
    },
    "phone": "956-318-2900",
    "fax": "956-381-0477",
    "floor": "7th Floor",
    "staff": [
      ["Orlando J. Esquivel", "Judge", ""],
      ["Jessica Maye", "Court Coordinator", "", "jessica.maye@co.hidalgo.tx.us"],
      ["Taylor Ramirez", "Assistant Court Coordinator", "", "taylor.ramirez@co.hidalgo.tx.us"],
      ["Roman Rodriguez", "Bailiff", "", "roman.grodriguez@co.hidalgo.tx.us"],
      ["Annett Avalos", "Court Reporter", "", "annett.avalos@co.hidalgo.tx.us"]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=55"
  },
  {
    "name": "449th District Court",
    "hideStaffHeading": true,
    "staffPhotos": { "Renee R. Betancourt": "assets/images/renee-betancourt.jpg" },
    "staffInitials": { "Renee R. Betancourt": "RB", "Melissa Flores": "MF" },
    "phone": "956-381-0744",
    "fax": "956-381-0730",
    "floor": "Not listed",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "address": "1001 N. Doolittle Rd.",
    "staff": [
      ["Renee R. Betancourt", "Judge", "956-381-0744"],
      ["Melissa Flores", "Court Coordinator", ""]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=56"
  },
  {
    "name": "464th District Court",
    "hideStaffHeading": true,
    "staffInitials": {
      "Angela Zuniga": "AZ",
      "Orlando Cantu": "OC",
      "Alexa Leal": "AL",
      "Damian Carranza": "DC"
    },
    "phone": "956-292-7046",
    "floor": "7th Floor",
    "staff": [
      ["Angela Zuniga", "Court Reporter", "", "angela.zuniga@co.hidalgo.tx.us"],
      ["Orlando Cantu", "Bailiff/Interpreter", "", "orlando.cantu@co.hidalgo.tx.us"],
      ["Alexa Leal", "Court Coordinator", "", "alexa.leal@co.hidalgo.tx.us"],
      ["Damian Carranza", "Assistant Court Coordinator", "", "damian.carranza1@co.hidalgo.tx.us"]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=137"
  },
  {
    "name": "476th District Court",
    "hideStaffHeading": true,
    "staffInitials": {
      "Ysmael D. Fonseca": "YF",
      "Nereida Lopez-Singleterry": "NL"
    },
    "phone": "956-292-7044",
    "floor": "7th Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      ["Ysmael D. Fonseca", "Judge", ""],
      ["Nereida Lopez-Singleterry", "Judge", ""]
    ],
    "url": "https://www.hidalgocounty.us/m/directory/department?did=143"
  },
  {
    "name": "Probate Court",
    "hideStaffHeading": true,
    "staffInitials": { "Regina Moreno": "RM" },
    "staffPhotos": { "JoAnne Garcia": "assets/images/joanne-garcia.jpg" },
    "phone": "956-318-2385",
    "floor": "3rd Floor",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      [
        "JoAnne Garcia",
        "Probate Judge",
        "956-318-2385"
      ],
      [
        "Regina Moreno",
        "Court Coordinator",
        "956-318-2385"
      ]
    ]
  },
  {
    "name": "Probate Court 2",
    "hideStaffHeading": true,
    "staffPhotos": { "Aissa I. Garza": "assets/images/aissa-garza.jpg" },
    "phone": "956-292-7631",
    "floor": "Room 3A-100",
    "hours": "Monday–Friday, 8:00 AM–5:00 PM",
    "staff": [
      [
        "Aissa I. Garza",
        "Judge",
        ""
      ]
    ]
  }
];

export interface VisitationArea {
  location?: string;
  items: string[];
  /** Official county list numbering when it does not start at 1 */
  listStart?: number;
}

export type VisitationSlot = VisitationArea[] | null;

/** Weekly slots synced with https://www.hidalgocounty.us/3007/Detention */
export const VISITATION: VisitationSlot[][] = [
  [
    [
      { location: 'Alpha/Bravo', items: ['Bravo 12 thru 21', 'Infirmary Females Only'] },
      { location: 'Charlie', items: ['Charlie 1 thru 12'] },
      { location: 'Main Lobby', items: ['Echo (Non P/C or Disciplinary)', 'Infirmary Males'] }
    ],
    [
      { location: 'Alpha/Bravo', items: ['Alpha', 'Bravo General Population', 'Bravo 1 thru 11'] },
      { location: 'Charlie', items: ['Charlie General Population', 'Charlie 13 thru 24'] }
    ]
  ],
  [
    [
      { location: 'Alpha/Bravo', items: ['Alpha', 'Bravo General Population', 'Bravo 1 thru 11'] },
      { location: 'Charlie', items: ['Charlie General Population', 'Charlie 13 thru 24'] }
    ],
    [
      { location: 'Alpha/Bravo', items: ['Bravo 12 thru 21', 'Infirmary Females Only'] },
      { location: 'Charlie', items: ['Charlie 1 thru 12'] },
      { location: 'Main Lobby', items: ['Echo (Non P/C or Disciplinary)', 'Infirmary Males'] }
    ]
  ],
  [
    [{ location: 'Main Lobby', items: ['Gulf Section', 'Charlie 13 thru 30', 'Hotel 2'] }],
    [{ location: 'Main Lobby', items: ['Protective Custody Inmates'] }]
  ],
  [
    [{ location: 'Main Lobby', items: ['Protective Custody Inmates'] }],
    [{ location: 'Main Lobby', items: ['Foxtrot Section', 'Hotel 1'] }]
  ],
  [
    [{ location: 'Main Lobby', items: ['Foxtrot Section', 'Hotel 1'] }],
    [{ location: 'Main Lobby', items: ['Gulf Section', 'Charlie 13 thru 30 (Ex-Gang/Sex Off Only)', 'Hotel 2 (Ex-Gang Only)'] }]
  ],
  [[{ location: 'Main Lobby', items: ['Delta Section'] }], null],
  [null, [{ location: 'Main Lobby', items: ['Delta Section'], listStart: 2 }]]
];

export const VISITATION_SLOT_HOURS = ['8:00 AM – 2:00 PM', '3:00 PM – 9:00 PM'] as const;
