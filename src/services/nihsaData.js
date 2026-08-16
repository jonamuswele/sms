// NIHSA Initial Master Taxonomy & Standard Formats Data Service

export const NIHSA_DEPARTMENTS = [
  {
    id: 'HGIS',
    code: 'HGIS',
    name: 'Hydro-Geo Information System & Data Directorate',
    director: 'Dr. Umar Ibrahim',
    units: [
      {
        id: 'U-HGIS-1',
        name: 'Geospatial Analytics Unit',
        head: 'Engr. Fatima Yusuf',
        tables: [
          { id: 'T-HGIS-1', name: 'GIS Mapping & Remote Sensing Desk', officer: 'Musa Abubakar' },
          { id: 'T-HGIS-2', name: 'Database & Telemetry Server Desk', officer: 'Amina Bello' }
        ]
      },
      {
        id: 'U-HGIS-2',
        name: 'Hydro-Informatics Unit',
        head: 'Dr. Chinedu Okafor',
        tables: [
          { id: 'T-HGIS-3', name: 'Informatics Desk', officer: 'Grace Danjuma' }
        ]
      }
    ]
  },
  {
    id: 'ENG',
    code: 'ENG',
    name: 'Engineering Hydrology Directorate',
    director: 'Engr. Kabiru Mohammed',
    units: [
      {
        id: 'U-ENG-1',
        name: 'Dam Safety & Infrastructure Unit',
        head: 'Engr. Segun Adebayo',
        tables: [
          { id: 'T-ENG-1', name: 'Kainji & Shiroro Monitoring Desk', officer: 'Tunde Lawal' },
          { id: 'T-ENG-2', name: 'Jebba Dam Assessment Desk', officer: 'Halima Sani' }
        ]
      }
    ]
  },
  {
    id: 'OPS',
    code: 'OPS',
    name: 'Hydro-Forecast & Field Operations Directorate',
    director: 'Mrs. Blessing Akpan',
    units: [
      {
        id: 'U-OPS-1',
        name: 'River Basin Telemetry Unit',
        head: 'Mr. Usman Garba',
        tables: [
          { id: 'T-OPS-1', name: 'Benue Basin Field Desk', officer: 'Emeka Nwosu' },
          { id: 'T-OPS-2', name: 'Niger Basin Field Desk', officer: 'Zainab Ahmed' }
        ]
      }
    ]
  },
  {
    id: 'ADMIN',
    code: 'ADMIN',
    name: 'Administration & Human Resources Directorate',
    director: 'Dr. Victoria Eke',
    units: [
      {
        id: 'U-ADMIN-1',
        name: 'Staff Affairs Unit',
        head: 'Mr. Jude Nnamdi',
        tables: [
          { id: 'T-ADMIN-1', name: 'Personnel Records Desk', officer: 'Joy Adams' }
        ]
      }
    ]
  },
  {
    id: 'FIN',
    code: 'FIN',
    name: 'Finance & Accounts Directorate',
    director: 'Mr. Ibrahim Shehu',
    units: [
      {
        id: 'U-FIN-1',
        name: 'Budget & Expenditure Unit',
        head: 'Mrs. Funke Olawale',
        tables: [
          { id: 'T-FIN-1', name: 'Field Operations Audit Desk', officer: 'Samuel Audu' }
        ]
      }
    ]
  }
];

export const INITIAL_USER_ACCOUNTS = [
  {
    id: 'USER-1',
    name: 'Engr. (Dr.) Umar Ibrahim',
    role: 'DG',
    title: 'Director General / CEO',
    departmentId: 'EXECUTIVE',
    departmentName: 'Executive Directorate Command',
    departmentCode: 'DG',
    email: 'dg@nihsa.gov.ng',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'USER-2',
    name: 'Dr. Chinedu Okafor',
    role: 'ITC',
    title: 'ITC & Data Management Chief Administrator',
    departmentId: 'HGIS',
    departmentName: 'Hydro-Geo Information System Directorate',
    departmentCode: 'HGIS',
    email: 'itc.admin@nihsa.gov.ng',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'USER-3',
    name: 'Engr. Kabiru Mohammed',
    role: 'DIRECTOR',
    title: 'Director of Engineering Hydrology',
    departmentId: 'ENG',
    departmentName: 'Engineering Hydrology Directorate',
    departmentCode: 'ENG',
    email: 'director.eng@nihsa.gov.ng',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'USER-4',
    name: 'Engr. Fatima Yusuf',
    role: 'UNIT_HEAD',
    title: 'Head of Geospatial Analytics Unit',
    departmentId: 'HGIS',
    departmentName: 'Hydro-Geo Information System Directorate',
    departmentCode: 'HGIS',
    unitId: 'U-HGIS-1',
    unitName: 'Geospatial Analytics Unit',
    email: 'fatima.yusuf@nihsa.gov.ng',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'USER-5',
    name: 'Musa Abubakar',
    role: 'TABLE_OFFICER',
    title: 'GIS Mapping & Remote Sensing Desk Officer',
    departmentId: 'HGIS',
    departmentName: 'Hydro-Geo Information System Directorate',
    departmentCode: 'HGIS',
    unitId: 'U-HGIS-1',
    unitName: 'Geospatial Analytics Unit',
    tableId: 'T-HGIS-1',
    tableName: 'GIS Mapping & Remote Sensing Desk',
    email: 'musa.abubakar@nihsa.gov.ng',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80'
  }
];

// PRE-DEFINED AGENCY REPORT FORMATS & DATA TEMPLATES
export const INITIAL_REPORT_FORMATS = [
  {
    id: 'FMT-1',
    code: 'FMT-RIVER-GAUGE',
    title: 'River Basin Daily Level & Discharge Sheet',
    category: 'HYDROLOGICAL_DATA',
    description: 'Standard agency telemetry format for daily river height gauge readings and flow velocity discharge rates.',
    createdDept: 'OPS',
    author: 'Mrs. Blessing Akpan',
    columns: ['Station Name', 'River Basin', 'Gauge Height (m)', 'Discharge Velocity (m³/s)', 'Alarm Status', 'Remarks'],
    sampleRows: [
      ['Lokoja Station 1', 'Niger Basin', '8.45', '14,200', 'Alert High', 'Rising trend observed'],
      ['Makurdi Bridge', 'Benue Basin', '6.12', '9,800', 'Normal', 'Stable flow rate'],
      ['Jebba Gauging Point', 'Niger Basin', '4.30', '7,100', 'Normal', 'Controlled dam release']
    ]
  },
  {
    id: 'FMT-2',
    code: 'FMT-DAM-SAFETY',
    title: 'Dam Storage & Reservoir Capacity Log Sheet',
    category: 'INFRASTRUCTURE_REPORT',
    description: 'Engineering safety log format tracking water storage volume, inflow, spillway status, and turbine intake.',
    createdDept: 'ENG',
    author: 'Engr. Kabiru Mohammed',
    columns: ['Dam Facility', 'Reservoir Level (m)', 'Current Capacity (%)', 'Inflow (m³/s)', 'Spillway Status', 'Safety Index'],
    sampleRows: [
      ['Kainji Hydro Dam', '141.80', '92.5%', '2,400', 'Closed', 'Optimal'],
      ['Shiroro Hydro Dam', '384.20', '88.1%', '1,850', 'Closed', 'Optimal'],
      ['Jebba Regulatory Dam', '103.10', '94.0%', '2,900', 'Gate 2 Open', 'Alert Monitor']
    ]
  },
  {
    id: 'FMT-3',
    code: 'FMT-GROUNDWATER-LOG',
    title: 'Groundwater Borehole & Aquifer Level Log',
    category: 'AQUIFER_MONITORING',
    description: 'Hydro-geological spreadsheet tracking static water levels, dynamic drawdowns, and pH salinity measurements.',
    createdDept: 'HGIS',
    author: 'Dr. Chinedu Okafor',
    columns: ['Borehole ID', 'State / LGA', 'Static Water Level (m)', 'pH Balance', 'EC Salinity (µS/cm)', 'Aquifer Health'],
    sampleRows: [
      ['BH-ABJ-004', 'FCT Abuja', '18.4', '7.2', '340', 'Excellent'],
      ['BH-KAN-012', 'Kano / Dala', '34.8', '6.8', '510', 'Fair'],
      ['BH-PHC-009', 'Rivers / PH', '8.2', '6.5', '780', 'Saline Intrusion']
    ]
  }
];

export const INITIAL_REPORTS_AND_DATA = [
  {
    id: 'RPT-101',
    formatId: 'FMT-1',
    formatTitle: 'River Basin Daily Level & Discharge Sheet',
    title: 'Q3 Hydrological River Discharge & Basin Height Audit',
    category: 'HYDROLOGICAL_DATA',
    departmentId: 'HGIS',
    departmentName: 'HGIS — Hydro-Geo Info',
    unitId: 'U-HGIS-1',
    unitName: 'Geospatial Analytics Unit',
    tableId: 'T-HGIS-1',
    tableName: 'GIS Mapping Desk',
    authorName: 'Fatima Yusuf',
    authorRole: 'UNIT_HEAD',
    timestamp: '2026-08-11 09:30 AM',
    status: 'VALIDATED',
    visibility: 'AGENCY_WIDE',
    content: 'Full Q3 hydrological streamflow log for major Nigerian river basins. Telemetry sensors calibrated successfully.',
    excelData: {
      headers: ['Station Name', 'River Basin', 'Gauge Height (m)', 'Discharge Velocity (m³/s)', 'Alarm Status', 'Remarks'],
      rows: [
        ['Lokoja Station 1', 'Niger Basin', '8.45', '14,200', 'Alert High', 'Rising trend observed'],
        ['Makurdi Bridge', 'Benue Basin', '6.12', '9,800', 'Normal', 'Stable flow rate'],
        ['Jebba Gauging Point', 'Niger Basin', '4.30', '7,100', 'Normal', 'Controlled dam release'],
        ['Ibi Gauging Station', 'Benue Basin', '7.80', '11,400', 'Alert High', 'Heavy runoff from Cameroon border']
      ]
    }
  },
  {
    id: 'RPT-102',
    formatId: 'FMT-2',
    formatTitle: 'Dam Storage & Reservoir Capacity Log Sheet',
    title: 'Kainji & Shiroro Reservoir Safety Audit Sheet',
    category: 'ENGINEERING',
    departmentId: 'ENG',
    departmentName: 'ENG — Engineering Hydrology',
    unitId: 'U-ENG-1',
    unitName: 'Dam Safety Unit',
    authorName: 'Engr. Kabiru Mohammed',
    authorRole: 'DIRECTOR',
    timestamp: '2026-08-10 02:15 PM',
    status: 'VALIDATED',
    visibility: 'AGENCY_WIDE',
    content: 'Routine structural integrity check and reservoir level log for Kainji, Shiroro, and Jebba dams.',
    excelData: {
      headers: ['Dam Facility', 'Reservoir Level (m)', 'Current Capacity (%)', 'Inflow (m³/s)', 'Spillway Status', 'Safety Index'],
      rows: [
        ['Kainji Hydro Dam', '141.80', '92.5%', '2,400', 'Closed', 'Optimal'],
        ['Shiroro Hydro Dam', '384.20', '88.1%', '1,850', 'Closed', 'Optimal'],
        ['Jebba Regulatory Dam', '103.10', '94.0%', '2,900', 'Gate 2 Open', 'Alert Monitor']
      ]
    }
  }
];

export const INITIAL_MESSAGES_AND_REQUESTS = [
  {
    id: 'MSG-201',
    type: 'REQUEST',
    formatId: 'FMT-1',
    title: 'Urgent Request for Benue Basin Telemetry Log',
    senderName: 'Engr. (Dr.) Umar Ibrahim',
    senderRole: 'DG',
    senderDept: 'Executive Directorate',
    targetName: 'HGIS — Hydro-Geo Info',
    recipientDept: 'HGIS',
    allowedDepartments: ['HGIS', 'OPS'],
    timestamp: 'Today 08:45 AM',
    status: 'UNREAD',
    details: 'Please dispatch updated River Basin Discharge Log Sheet for Benue Basin at Makurdi.'
  },
  {
    id: 'MSG-202',
    type: 'MESSAGE',
    title: 'Quarterly Inter-Directorate Data Alignment',
    senderName: 'Engr. Kabiru Mohammed',
    senderRole: 'DIRECTOR',
    senderDept: 'Engineering Hydrology',
    targetName: 'HGIS — Hydro-Geo Info',
    recipientDept: 'HGIS',
    allowedDepartments: ['HGIS', 'ENG'],
    timestamp: 'Yesterday 04:20 PM',
    status: 'UNREAD',
    details: 'Requesting joint calibration between GIS Mapping Desk and Dam Safety Unit.'
  }
];
