// Authoritative Dataset for ECOWAS Multi-Hazard Early Warning & Response System (E-MHEWS)
// Complete Data for All 15 West African Member States

export const ECOWAS_COUNTRIES = [
  {
    id: 'nigeria',
    name: 'Nigeria',
    code: 'NGA',
    capital: 'Abuja',
    flag: '🇳🇬',
    coords: { lat: 9.0820, lng: 8.6753 },
    capitalCoords: { lat: 9.0765, lng: 7.3986 },
    zoomLevel: 5.2,
    riskLevel: 'critical',
    primaryAgency: 'NEMA (National Emergency Management Agency)',
    subPartnersCount: 3,
    activeHazards: [
      { id: 'h-nga-1', type: 'Floods', severity: 'Severe', location: 'Benue & Niger River Basins', coords: { lat: 7.7322, lng: 8.5391 }, affected: 142000, riskScore: 88, status: 'Active Emergency' },
      { id: 'h-nga-2', type: 'Drought', severity: 'Moderate', location: 'Borno & Yobe North', coords: { lat: 11.8333, lng: 13.1500 }, affected: 65000, riskScore: 62, status: 'Monitoring' },
      { id: 'h-nga-3', type: 'Epidemics', severity: 'High', location: 'Kano & Jigawa', coords: { lat: 12.0022, lng: 8.5920 }, affected: 1850, riskScore: 74, status: 'Contained Action' }
    ],
    summaryStats: { activeAlerts: 4, totalAffected: 208850, idpCount: 45200, riskZoneCount: 14 }
  },
  {
    id: 'ghana',
    name: 'Ghana',
    code: 'GHA',
    capital: 'Accra',
    flag: '🇬🇭',
    coords: { lat: 7.9465, lng: -1.0232 },
    capitalCoords: { lat: 5.6037, lng: -0.1870 },
    zoomLevel: 5.6,
    riskLevel: 'warning',
    primaryAgency: 'NADMO (National Disaster Management Organisation)',
    subPartnersCount: 2,
    activeHazards: [
      { id: 'h-gha-1', type: 'Floods', severity: 'High', location: 'White Volta Basin (Bolgatanga)', coords: { lat: 10.7856, lng: -0.8514 }, affected: 34000, riskScore: 78, status: 'Active Emergency' },
      { id: 'h-gha-2', type: 'Coastal Erosion', severity: 'Moderate', location: 'Keta & Ada Foah', coords: { lat: 5.9189, lng: 0.9882 }, affected: 8500, riskScore: 58, status: 'Watch' }
    ],
    summaryStats: { activeAlerts: 2, totalAffected: 42500, idpCount: 8200, riskZoneCount: 6 }
  },
  {
    id: 'senegal',
    name: 'Senegal',
    code: 'SEN',
    capital: 'Dakar',
    flag: '🇸🇳',
    coords: { lat: 14.4974, lng: -14.4524 },
    capitalCoords: { lat: 14.7167, lng: -17.4677 },
    zoomLevel: 5.8,
    riskLevel: 'warning',
    primaryAgency: 'DGPC Senegal (Direction Générale de la Protection Civile)',
    subPartnersCount: 2,
    activeHazards: [
      { id: 'h-sen-1', type: 'Floods', severity: 'High', location: 'Dakar Suburbs & Saint-Louis', coords: { lat: 16.0326, lng: -16.5018 }, affected: 28000, riskScore: 75, status: 'Active Emergency' },
      { id: 'h-sen-2', type: 'Locust Outbreaks', severity: 'Moderate', location: 'Matam & Podor', coords: { lat: 15.6559, lng: -13.2554 }, affected: 15000, riskScore: 54, status: 'Monitoring' }
    ],
    summaryStats: { activeAlerts: 3, totalAffected: 43000, idpCount: 5400, riskZoneCount: 5 }
  },
  {
    id: 'cote-divoire',
    name: "Côte d'Ivoire",
    code: 'CIV',
    capital: 'Yamoussoukro',
    flag: '🇨🇮',
    coords: { lat: 7.5400, lng: -5.5471 },
    capitalCoords: { lat: 6.8276, lng: -5.2893 },
    zoomLevel: 5.6,
    riskLevel: 'watch',
    primaryAgency: 'ONPC (Office National de la Protection Civile)',
    subPartnersCount: 2,
    activeHazards: [
      { id: 'h-civ-1', type: 'Tropical Storms', severity: 'Moderate', location: 'Abidjan & San Pédro Coastal Zone', coords: { lat: 5.3600, lng: -4.0083 }, affected: 19500, riskScore: 59, status: 'Watch' },
      { id: 'h-civ-2', type: 'Floods', severity: 'High', location: 'Bandama River Basin (Bouaké)', coords: { lat: 7.6924, lng: -5.0347 }, affected: 12000, riskScore: 68, status: 'Active Emergency' }
    ],
    summaryStats: { activeAlerts: 2, totalAffected: 31500, idpCount: 4100, riskZoneCount: 5 }
  },
  {
    id: 'mali',
    name: 'Mali',
    code: 'MLI',
    capital: 'Bamako',
    flag: '🇲🇱',
    coords: { lat: 17.5707, lng: -3.9962 },
    capitalCoords: { lat: 12.6392, lng: -8.0029 },
    zoomLevel: 4.5,
    riskLevel: 'critical',
    primaryAgency: 'DGPC Mali (Direction Générale de la Protection Civile)',
    subPartnersCount: 2,
    activeHazards: [
      { id: 'h-mli-1', type: 'Drought', severity: 'Severe', location: 'Gao, Tombouctou & Kidal', coords: { lat: 16.2717, lng: -0.0447 }, affected: 198000, riskScore: 92, status: 'Active Emergency' },
      { id: 'h-mli-2', type: 'Floods', severity: 'High', location: 'Niger River Inner Delta (Mopti)', coords: { lat: 14.4843, lng: -4.1819 }, affected: 41000, riskScore: 80, status: 'Active Emergency' },
      { id: 'h-mli-3', type: 'Locust Outbreaks', severity: 'Severe', location: 'Sahelian Border Belt', coords: { lat: 18.4411, lng: 1.4078 }, affected: 85000, riskScore: 84, status: 'Active Emergency' }
    ],
    summaryStats: { activeAlerts: 5, totalAffected: 324000, idpCount: 94000, riskZoneCount: 18 }
  },
  {
    id: 'niger',
    name: 'Niger',
    code: 'NER',
    capital: 'Niamey',
    flag: '🇳🇪',
    coords: { lat: 17.6078, lng: 8.0817 },
    capitalCoords: { lat: 13.5116, lng: 2.1254 },
    zoomLevel: 4.5,
    riskLevel: 'critical',
    primaryAgency: 'DNPGCA Niger (Dispositif National de Prévention des Crises Alimentaires)',
    subPartnersCount: 2,
    activeHazards: [
      { id: 'h-ner-1', type: 'Drought', severity: 'Severe', location: 'Agadez, Diffa & Tahoua', coords: { lat: 16.9706, lng: 7.9911 }, affected: 215000, riskScore: 94, status: 'Active Emergency' },
      { id: 'h-ner-2', type: 'Floods', severity: 'High', location: 'Niamey & River Niger Floodplains', coords: { lat: 13.5116, lng: 2.1254 }, affected: 62000, riskScore: 83, status: 'Active Emergency' }
    ],
    summaryStats: { activeAlerts: 4, totalAffected: 277000, idpCount: 68000, riskZoneCount: 15 }
  },
  {
    id: 'burkina-faso',
    name: 'Burkina Faso',
    code: 'BFA',
    capital: 'Ouagadougou',
    flag: '🇧🇫',
    coords: { lat: 12.2383, lng: -1.5616 },
    capitalCoords: { lat: 12.3714, lng: -1.5197 },
    zoomLevel: 5.5,
    riskLevel: 'critical',
    primaryAgency: 'CONASUR (Conseil National de Secours d’Urgence et de Réhabilitation)',
    subPartnersCount: 2,
    activeHazards: [
      { id: 'h-bfa-1', type: 'Drought', severity: 'Severe', location: 'Sahel & North Regions (Dori)', coords: { lat: 14.0354, lng: -0.0346 }, affected: 165000, riskScore: 90, status: 'Active Emergency' },
      { id: 'h-bfa-2', type: 'Floods', severity: 'High', location: 'Volta River Basin (Bagré Dam)', coords: { lat: 11.8152, lng: -0.5891 }, affected: 38000, riskScore: 82, status: 'Active Emergency' }
    ],
    summaryStats: { activeAlerts: 4, totalAffected: 203000, idpCount: 82000, riskZoneCount: 14 }
  },
  {
    id: 'guinea',
    name: 'Guinea',
    code: 'GIN',
    capital: 'Conakry',
    flag: '🇬🇳',
    coords: { lat: 11.0, lng: -10.9408 },
    capitalCoords: { lat: 9.5370, lng: -13.6773 },
    zoomLevel: 5.5,
    riskLevel: 'warning',
    primaryAgency: 'ANPC Guinée (Agence Nationale de la Protection Civile)',
    subPartnersCount: 2,
    activeHazards: [
      { id: 'h-gin-1', type: 'Floods', severity: 'High', location: 'Conakry & Kindia Urban Basin', coords: { lat: 10.0572, lng: -12.6080 }, affected: 47000, riskScore: 79, status: 'Active Emergency' },
      { id: 'h-gin-2', type: 'Landslides', severity: 'Moderate', location: 'Fouta Djallon Highlands (Mamou)', coords: { lat: 10.3762, lng: -12.0839 }, affected: 8200, riskScore: 61, status: 'Watch' },
      { id: 'h-gin-3', type: 'Epidemics', severity: 'Moderate', location: 'Nzérékoré Forest Zone', coords: { lat: 7.7564, lng: -8.8194 }, affected: 3500, riskScore: 55, status: 'Monitoring' }
    ],
    summaryStats: { activeAlerts: 3, totalAffected: 58700, idpCount: 11200, riskZoneCount: 7 }
  },
  {
    id: 'sierra-leone',
    name: 'Sierra Leone',
    code: 'SLE',
    capital: 'Freetown',
    flag: '🇸🇱',
    coords: { lat: 8.4606, lng: -11.7799 },
    capitalCoords: { lat: 8.4720, lng: -13.2340 },
    zoomLevel: 6.0,
    riskLevel: 'warning',
    primaryAgency: 'NDMA Sierra Leone (National Disaster Management Agency)',
    subPartnersCount: 1,
    activeHazards: [
      { id: 'h-sle-1', type: 'Landslides', severity: 'High', location: 'Freetown Peninsula & Regent Hills', coords: { lat: 8.4720, lng: -13.2340 }, affected: 22000, riskScore: 81, status: 'Active Emergency' },
      { id: 'h-sle-2', type: 'Floods', severity: 'Moderate', location: 'Sewa River Basin (Bo & Kenema)', coords: { lat: 7.9553, lng: -11.7383 }, affected: 14500, riskScore: 65, status: 'Watch' }
    ],
    summaryStats: { activeAlerts: 2, totalAffected: 36500, idpCount: 7800, riskZoneCount: 5 }
  },
  {
    id: 'liberia',
    name: 'Liberia',
    code: 'LBR',
    capital: 'Monrovia',
    flag: '🇱🇷',
    coords: { lat: 6.4281, lng: -9.4295 },
    capitalCoords: { lat: 6.3007, lng: -10.7969 },
    zoomLevel: 6.0,
    riskLevel: 'watch',
    primaryAgency: 'NDMA Liberia (National Disaster Management Agency)',
    subPartnersCount: 1,
    activeHazards: [
      { id: 'h-lbr-1', type: 'Floods', severity: 'Moderate', location: 'Monrovia Waterside & Congo Town', coords: { lat: 6.3007, lng: -10.7969 }, affected: 18000, riskScore: 62, status: 'Watch' },
      { id: 'h-lbr-2', type: 'Epidemics', severity: 'Low', location: 'Nimba & Lofa Counties', coords: { lat: 6.9203, lng: -8.9057 }, affected: 2800, riskScore: 40, status: 'Monitoring' }
    ],
    summaryStats: { activeAlerts: 1, totalAffected: 20800, idpCount: 3200, riskZoneCount: 4 }
  },
  {
    id: 'togo',
    name: 'Togo',
    code: 'TGO',
    capital: 'Lomé',
    flag: '🇹🇬',
    coords: { lat: 8.6195, lng: 0.8248 },
    capitalCoords: { lat: 6.1375, lng: 1.2123 },
    zoomLevel: 5.8,
    riskLevel: 'warning',
    primaryAgency: 'ANPC Togo (Agence Nationale de la Protection Civile)',
    subPartnersCount: 1,
    activeHazards: [
      { id: 'h-tgo-1', type: 'Floods', severity: 'High', location: 'Oti River Valley (Kara & Savanes)', coords: { lat: 10.5697, lng: 0.7825 }, affected: 31000, riskScore: 77, status: 'Active Emergency' },
      { id: 'h-tgo-2', type: 'Coastal Erosion', severity: 'Moderate', location: 'Lomé Gulf of Guinea Shoreline', coords: { lat: 6.1375, lng: 1.2123 }, affected: 9500, riskScore: 56, status: 'Watch' }
    ],
    summaryStats: { activeAlerts: 2, totalAffected: 40500, idpCount: 6400, riskZoneCount: 5 }
  },
  {
    id: 'benin',
    name: 'Benin',
    code: 'BEN',
    capital: 'Porto-Novo',
    flag: '🇧🇯',
    coords: { lat: 9.3077, lng: 2.3158 },
    capitalCoords: { lat: 6.3654, lng: 2.4183 },
    zoomLevel: 5.8,
    riskLevel: 'watch',
    primaryAgency: 'ANPC Bénin (Agence Nationale de la Protection Civile)',
    subPartnersCount: 1,
    activeHazards: [
      { id: 'h-ben-1', type: 'Floods', severity: 'High', location: 'Ouémé River Delta & Cotonou Coast', coords: { lat: 6.3654, lng: 2.4183 }, affected: 25000, riskScore: 73, status: 'Active Emergency' },
      { id: 'h-ben-2', type: 'Drought', severity: 'Low', location: 'Alibori & Borgou (Sahel North)', coords: { lat: 11.2830, lng: 2.7256 }, affected: 7200, riskScore: 41, status: 'Monitoring' }
    ],
    summaryStats: { activeAlerts: 1, totalAffected: 32200, idpCount: 5100, riskZoneCount: 4 }
  },
  {
    id: 'gambia',
    name: 'The Gambia',
    code: 'GMB',
    capital: 'Banjul',
    flag: '🇬🇲',
    coords: { lat: 13.4432, lng: -15.3101 },
    capitalCoords: { lat: 13.4531, lng: -16.5775 },
    zoomLevel: 7.0,
    riskLevel: 'watch',
    primaryAgency: 'NDMA Gambia (National Disaster Management Agency)',
    subPartnersCount: 1,
    activeHazards: [
      { id: 'h-gmb-1', type: 'Tidal Flooding', severity: 'Moderate', location: 'Gambia River Tidal Estuary (Banjul)', coords: { lat: 13.4531, lng: -16.5775 }, affected: 12000, riskScore: 58, status: 'Watch' },
      { id: 'h-gmb-2', type: 'Drought', severity: 'Low', location: 'Upper River Region (Basse)', coords: { lat: 13.3115, lng: -14.2162 }, affected: 4500, riskScore: 38, status: 'Monitoring' }
    ],
    summaryStats: { activeAlerts: 1, totalAffected: 16500, idpCount: 1800, riskZoneCount: 3 }
  },
  {
    id: 'guinea-bissau',
    name: 'Guinea-Bissau',
    code: 'GNB',
    capital: 'Bissau',
    flag: '🇬🇼',
    coords: { lat: 11.8037, lng: -15.1804 },
    capitalCoords: { lat: 11.8636, lng: -15.5977 },
    zoomLevel: 6.3,
    riskLevel: 'watch',
    primaryAgency: 'SNPCB Guinea-Bissau (Serviço Nacional de Proteção Civil e Bombeiros)',
    subPartnersCount: 1,
    activeHazards: [
      { id: 'h-gnb-1', type: 'Cyclone / Tropical Storm', severity: 'Moderate', location: 'Bijagós Archipelago & Coastal Zones', coords: { lat: 11.2634, lng: -15.8566 }, affected: 9800, riskScore: 61, status: 'Watch' },
      { id: 'h-gnb-2', type: 'Floods', severity: 'Moderate', location: 'Geba River Delta (Bissau Baixa)', coords: { lat: 11.8636, lng: -15.5977 }, affected: 6400, riskScore: 55, status: 'Watch' }
    ],
    summaryStats: { activeAlerts: 1, totalAffected: 16200, idpCount: 2100, riskZoneCount: 3 }
  },
  {
    id: 'cabo-verde',
    name: 'Cabo Verde',
    code: 'CPV',
    capital: 'Praia',
    flag: '🇨🇻',
    coords: { lat: 16.0, lng: -24.0 },
    capitalCoords: { lat: 14.9330, lng: -23.5133 },
    zoomLevel: 7.0,
    riskLevel: 'normal',
    primaryAgency: 'SNPC Cabo Verde (Serviço Nacional de Proteção Civil)',
    subPartnersCount: 1,
    activeHazards: [
      { id: 'h-cpv-1', type: 'Drought', severity: 'Moderate', location: 'Santiago & Fogo Islands (Interior)', coords: { lat: 15.0690, lng: -23.6100 }, affected: 14000, riskScore: 52, status: 'Monitoring' },
      { id: 'h-cpv-2', type: 'Volcanic Unrest', severity: 'Low', location: 'Fogo Volcano (Pico do Fogo, 2,829m)', coords: { lat: 14.9490, lng: -24.3478 }, affected: 2200, riskScore: 35, status: 'Monitoring' }
    ],
    summaryStats: { activeAlerts: 1, totalAffected: 16200, idpCount: 800, riskZoneCount: 2 }
  }
];

export const OFFICIAL_ALERTS = [
  {
    id: 'alt-001',
    code: 'WARN-2026-BNE-09',
    country: 'Nigeria',
    countryCode: 'NGA',
    hazard: 'Floods',
    severity: 'Red Alert',
    headline: 'Catastrophic River Overflow Warning - Benue & Niger Confluence',
    description: 'Upstream hydro-reservoir discharge combined with 72-hour torrential rainfall has pushed River Benue above peak flood stage (13.4m). Immediate evacuation ordered for Lokoja, Makurdi and surrounding communities.',
    issuedBy: 'NEMA Nigeria / NIHSA',
    validUntil: '2026-08-04T18:00:00Z',
    timestamp: '2026-07-31T08:15:00Z',
    affectedEstimate: 142000,
    actionRequired: 'Immediate High-Ground Evacuation & Emergency Shelter Activation',
    status: 'Active'
  },
  {
    id: 'alt-002',
    code: 'WARN-2026-GIN-04',
    country: 'Guinea',
    countryCode: 'GIN',
    hazard: 'Floods',
    severity: 'Orange Warning',
    headline: 'Urban Flash Flood Emergency - Conakry & Kindia',
    description: 'Heavy monsoon rains of 180mm in 24 hours have triggered flash flooding across Conakry communes. Drainage infrastructure overwhelmed. Vulnerable hillside settlements at landslide risk.',
    issuedBy: 'ANPC Guinée / SMNG (Service Météorologique National de Guinée)',
    validUntil: '2026-08-03T06:00:00Z',
    timestamp: '2026-07-31T07:00:00Z',
    affectedEstimate: 47000,
    actionRequired: 'Urban Flood Response & Hillside Community Evacuation',
    status: 'Active'
  },
  {
    id: 'alt-003',
    code: 'WARN-2026-GHA-03',
    country: 'Ghana',
    countryCode: 'GHA',
    hazard: 'Floods',
    severity: 'Orange Warning',
    headline: 'Spillway Clearance Advisory - Bagré Dam Surge into White Volta',
    description: 'Bagré Dam reservoir has reached trigger depth. Controlled spillage initiated into White Volta channel affecting Upper East and North East regions.',
    issuedBy: 'NADMO Ghana / GMet',
    validUntil: '2026-08-06T12:00:00Z',
    timestamp: '2026-07-30T09:00:00Z',
    affectedEstimate: 34000,
    actionRequired: 'Move Livestock & Harvest Ripened Crops along Floodplain',
    status: 'Active'
  },
  {
    id: 'alt-004',
    code: 'WARN-2026-MLI-08',
    country: 'Mali',
    countryCode: 'MLI',
    hazard: 'Drought',
    severity: 'Red Alert',
    headline: 'Severe Drought & Crop Failure Emergency - Sahelian Belt',
    description: 'Extended dry spell across Gao, Tombouctou, and Kidal regions has ruined 70% of rainfed millet and sorghum crops. Pasture index critically low.',
    issuedBy: 'DGPC Mali / SAP Mali',
    validUntil: '2026-08-15T00:00:00Z',
    timestamp: '2026-07-31T04:00:00Z',
    affectedEstimate: 198000,
    actionRequired: 'Emergency Food Relief & Fodder Bank Pre-positioning',
    status: 'Active'
  },
  {
    id: 'alt-005',
    code: 'WARN-2026-NER-05',
    country: 'Niger',
    countryCode: 'NER',
    hazard: 'Drought',
    severity: 'Red Alert',
    headline: 'Acute Pastoral & Agricultural Drought Emergency - Agadez & Diffa',
    description: 'Rainfall deficits exceeding 45% of 30-year mean. Water points drying rapidly. Immediate emergency livestock feed and humanitarian food assistance required.',
    issuedBy: 'DNPGCA Niger / EWS',
    validUntil: '2026-08-12T00:00:00Z',
    timestamp: '2026-07-31T03:30:00Z',
    affectedEstimate: 215000,
    actionRequired: 'Pastoral Relief Emergency Operation & Borehole Reactivation',
    status: 'Active'
  },
  {
    id: 'alt-006',
    code: 'WARN-2026-SLE-02',
    country: 'Sierra Leone',
    countryCode: 'SLE',
    hazard: 'Landslides',
    severity: 'Orange Warning',
    headline: 'Freetown Peninsula Slope Failure & Landslide Risk',
    description: 'Saturated soils on steep hills above Regent and Leicester communities create high probability of slope failure. Evacuation corridors activated.',
    issuedBy: 'NDMA Sierra Leone / MET-SL',
    validUntil: '2026-08-02T00:00:00Z',
    timestamp: '2026-07-31T06:30:00Z',
    affectedEstimate: 22000,
    actionRequired: 'Pre-emptive Evacuation of High-Risk Hillside Communities',
    status: 'Active'
  }
];

export const REPORTED_ALERTS = [
  {
    id: 'rep-101',
    location: 'Makurdi South, Benue State',
    country: 'Nigeria',
    hazard: 'Floods',
    reporter: 'Local Red Cross Patrol Team 4',
    summary: 'Water level breached community dike along Abinsi axis. 45 homes submerged.',
    verificationStatus: 'Verified by NEMA Patrol',
    time: '25 mins ago',
    urgency: 'Critical',
    coordinates: '7.7322° N, 8.5391° E'
  },
  {
    id: 'rep-102',
    location: 'Mopti Inner Delta, Mopti Region',
    country: 'Mali',
    hazard: 'Floods',
    reporter: 'DGPC Mali River Unit',
    summary: 'Niger River overflow in Mopti urban area. Rice fields inundated across 1,200 hectares.',
    verificationStatus: 'Verified by DGPC',
    time: '40 mins ago',
    urgency: 'High',
    coordinates: '14.4843° N, 4.1819° W'
  },
  {
    id: 'rep-103',
    location: 'Regent, Western Area, Freetown',
    country: 'Sierra Leone',
    hazard: 'Landslides',
    reporter: 'NDMA Sierra Leone Field Monitor',
    summary: 'Significant soil movement detected on Regent Hill northern face. Cracks widening.',
    verificationStatus: 'Pending Verification',
    time: '1 hr ago',
    urgency: 'High',
    coordinates: '8.5014° N, 13.2120° W'
  },
  {
    id: 'rep-104',
    location: 'Niamey Right Bank (Harobanda)',
    country: 'Niger',
    hazard: 'Floods',
    reporter: 'DNPGCA Field Team',
    summary: 'Protection dyke along Harobanda district taking heavy erosion. Water entering 30 compounds.',
    verificationStatus: 'Verified by DNPGCA',
    time: '1.5 hrs ago',
    urgency: 'High',
    coordinates: '13.5116° N, 2.1254° E'
  }
];

export const SYSTEM_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'telemetry_alert',
    title: 'NiMET Hydrometric Telemetry Ingestion Complete',
    details: 'Received 148 automated weather station (AWS) sensor readings across Nigeria.',
    timestamp: '10 mins ago',
    priority: 'Normal'
  },
  {
    id: 'notif-2',
    type: 'agency_upload',
    title: 'DGPC Mali - Emergency Drought & Flood SitRep Uploaded',
    details: 'Mopti Inner Delta flood assessment & Gao drought report submitted.',
    timestamp: '20 mins ago',
    priority: 'High'
  },
  {
    id: 'notif-3',
    type: 'boundary_sync',
    title: 'All 15 ECOWAS GIS Boundary Shapefiles Synchronized',
    details: 'High-resolution official GeoJSON boundary shapefiles loaded for all 15 West African countries.',
    timestamp: '45 mins ago',
    priority: 'Normal'
  }
];

export const AGENCY_FORECASTS = [
  {
    id: 'fc-01',
    agency: 'NiMET',
    agencyFull: 'Nigerian Meteorological Agency',
    country: 'Nigeria',
    countryCode: 'NGA',
    forecastType: '72-Hour Precipitation & Heavy Rainfall Outlook',
    summary: 'High-intensity monsoon downpours exceeding 120mm projected across Benue, Kogi, Anambra, and Bayelsa States. High risk of flash flooding.',
    validityWindow: 'Next 72 Hours (Aug 1 - Aug 3)',
    confidence: '94% Probability',
    timePushed: '15 mins ago',
    category: 'Weather Forecast',
    affectedEstimate: 85000
  },
  {
    id: 'fc-02',
    agency: 'NIHSA',
    agencyFull: 'Nigeria Hydrological Services Agency',
    country: 'Nigeria',
    countryCode: 'NGA',
    forecastType: 'Hydro-Reservoir Inflow & Peak Discharge Forecast',
    summary: 'Water level at Lokoja Hydrometric Station forecasted to reach 13.8m peak threshold by Aug 2 due to upstream discharge from Kainji Reservoir.',
    validityWindow: 'Aug 2 - Aug 5',
    confidence: '98% Hydrological Model Accuracy',
    timePushed: '40 mins ago',
    category: 'River Hydrometry',
    affectedEstimate: 140000
  },
  {
    id: 'fc-03',
    agency: 'ANAM Mali',
    agencyFull: 'Agence Nationale de la Météorologie du Mali',
    country: 'Mali',
    countryCode: 'MLI',
    forecastType: 'Sahelian Drought & High Temperature Warning',
    summary: 'Temperatures reaching 44°C accompanied by dry harmattan winds over Gao and Tombouctou. Zero effective rainfall expected for 14 days.',
    validityWindow: 'Next 14 Days',
    confidence: '92%',
    timePushed: '1 hr ago',
    category: 'Agrometeorology',
    affectedEstimate: 32000
  },
  {
    id: 'fc-04',
    agency: 'DMN Niger',
    agencyFull: 'Direction de la Météorologie Nationale du Niger',
    country: 'Niger',
    countryCode: 'NER',
    forecastType: 'River Niger Hydrometric Surge Forecast',
    summary: 'River Niger level at Niamey gauge expected to exceed red mark (620cm) by Aug 3 as upstream waters from Mali inner delta reach Niamey.',
    validityWindow: 'Aug 3 - Aug 7',
    confidence: '95%',
    timePushed: '1.5 hrs ago',
    category: 'River Hydrometry',
    affectedEstimate: 62000
  }
];

export const AGENCY_REPORTS = [
  {
    id: 'ar-101',
    agency: 'NEMA Nigeria EOC',
    country: 'Nigeria',
    reporter: 'Engr. Mustapha Maihaja (Director General)',
    title: 'Displacement Response Unit Deployed to Makurdi Shelter Camp 2',
    summary: '2,500 emergency tents, 4,000 blanket kits, and 3 mobile water purification trucks dispatched to Benue State flood victims.',
    timestamp: '30 mins ago',
    status: 'Verified Agency Report',
    priority: 'Critical Emergency'
  },
  {
    id: 'ar-102',
    agency: 'DGPC Mali EOC',
    country: 'Mali',
    reporter: 'Col.-Maj. Seydou Doumbia (Directeur Général)',
    title: 'Mopti Inner Delta Relief Distribution Update',
    summary: '1,800 food parcels and water purification tablets delivered to flood-affected communities along the Niger River axis.',
    timestamp: '50 mins ago',
    status: 'Verified Agency Report',
    priority: 'High Emergency'
  },
  {
    id: 'ar-103',
    agency: 'DNPGCA Niger',
    country: 'Niger',
    reporter: 'Dr. Yabilan Maman (Coordonnateur National)',
    title: 'Pastoral Emergency Fodder Dispatch - Agadez',
    summary: '320 metric tons of livestock feed concentrate dispatched to drought-stricken pastoralists in northern Agadez region.',
    timestamp: '1.2 hrs ago',
    status: 'Verified Agency Report',
    priority: 'High Emergency'
  }
];

export const FOCAL_PERSONS = [
  {
    id: 'fp-01',
    name: 'Dr. Fatima Al-Hassan',
    role: 'ECOWAS Regional DRR Director & EOC Lead',
    institution: 'ECOWAS Commission - Directorate of Humanitarian & Social Affairs',
    country: 'Regional (ECOWAS HQ)',
    countryCode: 'ECOWAS',
    email: 'falhassan@ecowas.int',
    phone: '+234 9 314 7420 / ext 401',
    hazardSpecialty: 'Multi-Hazard Early Warning & Regional Response Coordination',
    status: 'On Duty (Shift Lead)',
    location: 'ECOWAS Commission HQ, Abuja, Nigeria',
    dutyRoster: '24/7 Regional EOC Shift A Lead',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-02',
    name: 'Engr. Mustapha Maihaja',
    role: 'Director General, NEMA Nigeria',
    institution: 'National Emergency Management Agency (NEMA)',
    country: 'Nigeria',
    countryCode: 'NGA',
    email: 'dg@nema.gov.ng',
    phone: '+234 9 290 5777',
    hazardSpecialty: 'Flood Response, IDP Management & Mass Casualty Operations',
    status: 'On Duty (Active Emergency)',
    location: 'NEMA EOC, Abuja, Nigeria',
    dutyRoster: 'National EOC 24/7 Emergency Shift',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-03',
    name: 'Col.-Maj. Seydou Doumbia',
    role: 'Directeur Général, DGPC Mali',
    institution: 'Direction Générale de la Protection Civile - Mali',
    country: 'Mali',
    countryCode: 'MLI',
    email: 'dg@protectioncivile.gouv.ml',
    phone: '+223 20 22 20 50',
    hazardSpecialty: 'Drought, Floods & Desert Locust Control',
    status: 'On Duty (Active Emergency)',
    location: 'DGPC HQ, Bamako, Mali',
    dutyRoster: 'National Crisis Director',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-04',
    name: 'Dr. Yabilan Maman',
    role: 'Coordonnateur National, DNPGCA Niger',
    institution: 'Dispositif National de Prévention des Crises Alimentaires - Niger',
    country: 'Niger',
    countryCode: 'NER',
    email: 'coordonnateur@dnpgca.ne',
    phone: '+227 20 72 26 40',
    hazardSpecialty: 'Food Security, Pastoral Drought & River Floods',
    status: 'On Duty (Active Emergency)',
    location: 'DNPGCA, Niamey, Niger',
    dutyRoster: 'National Crisis Lead',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-05',
    name: 'Col. Boubacar Diallo',
    role: 'Secrétaire Permanent, CONASUR Burkina Faso',
    institution: 'Conseil National de Secours d’Urgence et de Réhabilitation',
    country: 'Burkina Faso',
    countryCode: 'BFA',
    email: 'sp@conasur.gov.bf',
    phone: '+226 25 31 20 00',
    hazardSpecialty: 'IDP Emergency Relief, Food Security & Drought',
    status: 'On Duty (Active Emergency)',
    location: 'CONASUR, Ouagadougou, Burkina Faso',
    dutyRoster: 'National Emergency Coordinator',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-06',
    name: 'Kwabena Nketia Yirenkyi',
    role: 'Executive Director, NADMO Ghana',
    institution: 'National Disaster Management Organisation (NADMO)',
    country: 'Ghana',
    countryCode: 'GHA',
    email: 'ed@nadmo.gov.gh',
    phone: '+233 30 277 2926',
    hazardSpecialty: 'Floods, Coastal Erosion & Community Disaster Preparedness',
    status: 'On Duty (Active Monitoring)',
    location: 'NADMO HQ, Accra, Ghana',
    dutyRoster: 'National Operations Lead',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-07',
    name: 'Col. Ibrahima Kourouma',
    role: 'Directeur Général, ANPC Guinée',
    institution: 'Agence Nationale de la Protection Civile - Guinea',
    country: 'Guinea',
    countryCode: 'GIN',
    email: 'dg@anpc.gov.gn',
    phone: '+224 622 00 11 22',
    hazardSpecialty: 'Urban Flooding, Landslides & Search & Rescue Operations',
    status: 'On Duty (Active Emergency)',
    location: 'ANPC EOC, Conakry, Guinea',
    dutyRoster: 'National Emergency Incident Commander',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-08',
    name: 'Ret. Brig. Brima Kuyateh',
    role: 'Director General, NDMA Sierra Leone',
    institution: 'National Disaster Management Agency - Sierra Leone',
    country: 'Sierra Leone',
    countryCode: 'SLE',
    email: 'dg@ndma.gov.sl',
    phone: '+232 76 601 000',
    hazardSpecialty: 'Landslides, Flash Floods & Hillside Community Early Warning',
    status: 'On Duty (Active Emergency)',
    location: 'NDMA EOC, Freetown, Sierra Leone',
    dutyRoster: 'National Crisis Coordination Lead',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-09',
    name: 'Dr. Sidy Gueye',
    role: 'Directeur Général, ANACIM Senegal',
    institution: 'Agence Nationale de l\'Aviation Civile et de la Météorologie',
    country: 'Senegal',
    countryCode: 'SEN',
    email: 'dg@anacim.sn',
    phone: '+221 33 869 25 00',
    hazardSpecialty: 'Coastal Weather, Marine Forecasting & Monsoon Early Warning',
    status: 'Available',
    location: 'ANACIM HQ, Dakar, Senegal',
    dutyRoster: 'Meteorological Advisory Lead',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-10',
    name: 'Mme Akofa Akpegba',
    role: 'Directrice Générale, ANPC Togo',
    institution: 'Agence Nationale de la Protection Civile - Togo',
    country: 'Togo',
    countryCode: 'TGO',
    email: 'dg@anpc.gov.tg',
    phone: '+228 22 21 26 00',
    hazardSpecialty: 'River Flooding, Coastal Erosion & Civil Protection',
    status: 'Available',
    location: 'ANPC Siège, Lomé, Togo',
    dutyRoster: 'National Operations Coordinator',
    avatar: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-11',
    name: 'Comdt. Patrice Hounsou',
    role: 'Directeur Général, ANPC Bénin',
    institution: 'Agence Nationale de la Protection Civile - Bénin',
    country: 'Benin',
    countryCode: 'BEN',
    email: 'dg@anpc.bj',
    phone: '+229 21 31 10 00',
    hazardSpecialty: 'River Delta Flooding, Coastal Hazards & Disaster Response',
    status: 'Available',
    location: 'ANPC HQ, Cotonou, Bénin',
    dutyRoster: 'National Operations Coordinator',
    avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fp-12',
    name: 'Ousman Bojang',
    role: 'Director General, NDMA Gambia',
    institution: 'National Disaster Management Agency - The Gambia',
    country: 'The Gambia',
    countryCode: 'GMB',
    email: 'dg@ndma.gm',
    phone: '+220 422 22 86',
    hazardSpecialty: 'Tidal Flooding, Drought & Coastal Resilience',
    status: 'Available',
    location: 'NDMA HQ, Banjul, The Gambia',
    dutyRoster: 'National DRR Coordinator',
    avatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=400&q=80'
  }
];

export const PARTNERS_AGENCIES = [
  {
    id: 'p-nga',
    country: 'Nigeria',
    countryCode: 'NGA',
    flag: '🇳🇬',
    coords: { lat: 9.0820, lng: 8.6753 },
    zoomLevel: 5.5,
    primaryAgency: {
      id: 'nema-nga',
      name: 'NEMA - National Emergency Management Agency',
      acronym: 'NEMA',
      role: 'Lead Disaster Operations & Emergency Response Authority in Nigeria',
      hq: 'Abuja, Nigeria',
      website: 'nema.gov.ng',
      contact: 'info@nema.gov.ng | +234 9 290 5777',
      statCoverage: '36 States + Federal Capital Territory',
      personnel: '2,400+ Active Responders',
      budget: '$45M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-nimet',
        name: 'NiMET - Nigerian Meteorological Agency',
        acronym: 'NiMET',
        type: 'Hydrometeorological & Weather Early Warning Data Provider',
        description: 'National weather service providing daily atmospheric updates, seasonal rainfall predictions, Doppler radar imagery, and severe weather warnings.',
        leadOfficer: 'Prof. Charles Anosike (Director General)',
        hq: 'Nnamdi Azikiwe Int. Airport, Abuja',
        contact: 'info@nimet.gov.ng',
        telemetryFeeds: [
          { name: 'Abuja Airport Doppler Weather Radar', coords: { lat: 9.0067, lng: 7.2631 }, status: 'Operational', uptime: '99.4%', reading: 'Precipitation Eco: 45 dBZ' },
          { name: 'Kano Synoptic AWS Station', coords: { lat: 12.0022, lng: 8.5920 }, status: 'Operational', uptime: '98.8%', reading: 'Temp: 34°C, Rain: 18mm/24h' },
          { name: 'Port Harcourt Coastal AWS', coords: { lat: 4.8156, lng: 7.0498 }, status: 'Operational', uptime: '99.1%', reading: 'Rainfall: 110mm/24h (High)' }
        ],
        stats: { dailyLogsIngested: '24,500 Sensor Points', updateFrequency: 'Every 15 mins', latency: '2.4 mins', dataReliabilityScore: 98.7 },
        recentBulletins: ['High Intensity Rainfall Advisory for Southern Coastal States', 'Flash Flood Early Warning Bulletin #2026-08']
      },
      {
        id: 'sp-nihsa',
        name: 'NIHSA - Nigeria Hydrological Services Agency',
        acronym: 'NIHSA',
        type: 'River Hydrometry & Flood Modeling Specialist',
        description: 'Monitors river discharge, water levels along Rivers Niger and Benue, dam reservoir volumes, and produces the Annual Flood Outlook (AFO).',
        leadOfficer: 'Architect Umar Ibrahim Kubau (Director General)',
        hq: 'Federal Secretariat Complex, Abuja',
        contact: 'info@nihsa.gov.ng',
        telemetryFeeds: [
          { name: 'Lokoja Niger/Benue Confluence Gauge', coords: { lat: 7.8023, lng: 6.7430 }, status: 'Operational', uptime: '100%', reading: 'Water Level: 13.4m (CRITICAL)' },
          { name: 'Makurdi Benue Bridge Hydro Station', coords: { lat: 7.7322, lng: 8.5391 }, status: 'Operational', uptime: '98.5%', reading: 'Discharge: 4,150 m³/s' },
          { name: 'Kainji Reservoir Hydro DCP', coords: { lat: 9.8631, lng: 4.5678 }, status: 'Operational', uptime: '99.0%', reading: 'Head: 141.2m' }
        ],
        stats: { dailyLogsIngested: '18,200 Discharge Ratings', updateFrequency: 'Hourly telemetry', latency: '4.1 mins', dataReliabilityScore: 97.9 },
        recentBulletins: ['River Benue Peak Stage Discharge Alert (Lokoja Station)', 'Kainji & Jebba Dam Spillway Inflow Telemetry Report']
      }
    ]
  },
  {
    id: 'p-mli',
    country: 'Mali',
    countryCode: 'MLI',
    flag: '🇲🇱',
    coords: { lat: 17.5707, lng: -3.9962 },
    zoomLevel: 5.0,
    primaryAgency: {
      id: 'dgpc-mli',
      name: 'DGPC Mali - Direction Générale de la Protection Civile',
      acronym: 'DGPC-MLI',
      role: 'National Civil Protection, Crisis Command & Disaster Management in Mali',
      hq: 'Bamako, Mali',
      website: 'protectioncivile.gouv.ml',
      contact: 'info@protectioncivile.gouv.ml | +223 20 22 20 50',
      statCoverage: '10 Regions & Bamako District',
      personnel: '1,850+ Responders',
      budget: '$24M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-anam-mli',
        name: 'ANAM Mali - Agence Nationale de la Météorologie',
        acronym: 'ANAM-MLI',
        type: 'Hydrometeorological & Agrometeorological Data Provider',
        description: 'Monitors precipitation, desert locust breeding environments, Niger river inner delta water levels, and drought indices across Mali.',
        leadOfficer: 'Dr. Djibrilla Maïga (Directeur Général)',
        hq: 'Bamako-Sénou, Mali',
        contact: 'anam@meteo.ml',
        telemetryFeeds: [
          { name: 'Bamako Niger River Hydro Gauge', coords: { lat: 12.6392, lng: -8.0029 }, status: 'Operational', uptime: '98.5%', reading: 'Water Level: 4.8m (Rising)' },
          { name: 'Mopti Inner Delta AWS', coords: { lat: 14.4843, lng: -4.1819 }, status: 'Operational', uptime: '97.2%', reading: 'Rainfall: 62mm/24h' },
          { name: 'Gao Sahelian Drought Monitor', coords: { lat: 16.2717, lng: -0.0447 }, status: 'Operational', uptime: '96.0%', reading: 'Soil Moisture: CRITICAL LOW (8%)' }
        ],
        stats: { dailyLogsIngested: '14,800 Data Points', updateFrequency: 'Every 30 mins', latency: '3.6 mins', dataReliabilityScore: 96.8 },
        recentBulletins: ['Bulletin Sécheresse Sahel #2026-07', 'Alerte Inondation Delta Intérieur du Niger']
      }
    ]
  },
  {
    id: 'p-ner',
    country: 'Niger',
    countryCode: 'NER',
    flag: '🇳🇪',
    coords: { lat: 17.6078, lng: 8.0817 },
    zoomLevel: 5.0,
    primaryAgency: {
      id: 'dnpgca-ner',
      name: 'DNPGCA Niger - Dispositif National de Prévention des Crises Alimentaires',
      acronym: 'DNPGCA',
      role: 'National Early Warning, Food Crisis Prevention & Disaster Response Command in Niger',
      hq: 'Niamey, Niger',
      website: 'dnpgca.ne',
      contact: 'contact@dnpgca.ne | +227 20 72 26 40',
      statCoverage: '8 Regions & 63 Departments',
      personnel: '1,600+ Responders',
      budget: '$28M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-dmn-ner',
        name: 'DMN Niger - Direction de la Météorologie Nationale',
        acronym: 'DMN-Niger',
        type: 'Hydrometeorology & Climate Monitoring Agency',
        description: 'Monitors River Niger flood stages at Niamey, pastoral drought conditions in Agadez and Diffa, and severe weather warnings.',
        leadOfficer: 'Katiellou Gaptia Lawan (Directeur National)',
        hq: 'Niamey, Niger',
        contact: 'dmn@meteo-niger.ne',
        telemetryFeeds: [
          { name: 'Niamey Niger River Hydro Station', coords: { lat: 13.5116, lng: 2.1254 }, status: 'Operational', uptime: '99.2%', reading: 'Water Level: 610cm (RED WARNING)' },
          { name: 'Agadez Pastoral AWS', coords: { lat: 16.9706, lng: 7.9911 }, status: 'Operational', uptime: '95.8%', reading: 'Temp: 43°C, Rain Deficit: -52%' }
        ],
        stats: { dailyLogsIngested: '13,200 Sensor Points', updateFrequency: 'Every 30 mins', latency: '4.0 mins', dataReliabilityScore: 95.9 },
        recentBulletins: ['Alerte Crue Fleuve Niger - Station de Niamey', 'Bulletin de Suivi de la Sécheresse Pastorale']
      }
    ]
  },
  {
    id: 'p-bfa',
    country: 'Burkina Faso',
    countryCode: 'BFA',
    flag: '🇧🇫',
    coords: { lat: 12.2383, lng: -1.5616 },
    zoomLevel: 6.0,
    primaryAgency: {
      id: 'conasur-bfa',
      name: 'CONASUR Burkina Faso - Conseil National de Secours d’Urgence',
      acronym: 'CONASUR',
      role: 'National Emergency Relief, IDP Management & Disaster Coordination Council in Burkina Faso',
      hq: 'Ouagadougou, Burkina Faso',
      website: 'conasur.gov.bf',
      contact: 'info@conasur.gov.bf | +226 25 31 20 00',
      statCoverage: '13 Regions & 45 Provinces',
      personnel: '1,700+ Responders',
      budget: '$26M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-anam-bfa',
        name: 'ANAM Burkina Faso - Agence Nationale de la Météorologie',
        acronym: 'ANAM-BFA',
        type: 'National Weather & Climate Early Warning Service',
        description: 'Monitors Volta river basin rainfall, Bagré dam inflow, and pastoral drought conditions across Burkina Faso.',
        leadOfficer: 'Dr. Ernest Ouédraogo (Directeur Général)',
        hq: 'Ouagadougou, Burkina Faso',
        contact: 'anam@meteoburkina.bf',
        telemetryFeeds: [
          { name: 'Bagré Dam Hydro Station', coords: { lat: 11.8152, lng: -0.5891 }, status: 'Operational', uptime: '98.8%', reading: 'Reservoir Level: 234.8m (SPILLWAY ACTIVE)' },
          { name: 'Dori Sahelian AWS (North Region)', coords: { lat: 14.0354, lng: -0.0346 }, status: 'Operational', uptime: '94.5%', reading: 'Rainfall: 12mm/month (SEVERE DEFICIT)' }
        ],
        stats: { dailyLogsIngested: '11,800 Records', updateFrequency: 'Every 30 mins', latency: '4.2 mins', dataReliabilityScore: 96.1 },
        recentBulletins: ['Communiqué Spécifique: Lâcher d\'eau du Barrage de Bagré', 'Alerte Sécheresse Agricole Région du Sahel']
      }
    ]
  },
  {
    id: 'p-gha',
    country: 'Ghana',
    countryCode: 'GHA',
    flag: '🇬🇭',
    coords: { lat: 7.9465, lng: -1.0232 },
    zoomLevel: 6.2,
    primaryAgency: {
      id: 'nadmo-gha',
      name: 'NADMO - National Disaster Management Organisation',
      acronym: 'NADMO',
      role: 'Primary Disaster Preparedness, Relief & Emergency Prevention Agency in Ghana',
      hq: 'Accra, Ghana',
      website: 'nadmo.gov.gh',
      contact: 'info@nadmo.gov.gh | +233 30 277 2926',
      statCoverage: '16 Administrative Regions',
      personnel: '1,800+ Responders',
      budget: '$22M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-gmet',
        name: 'GMet - Ghana Meteorological Agency',
        acronym: 'GMet',
        type: 'Atmospheric Science & Climate Forecasting Service',
        description: 'Issues severe storm alerts, coastal swell forecasts, and agricultural monsoon onset predictions across Ghana.',
        leadOfficer: 'Eric Asuman (Ag. Director-General)',
        hq: 'Legon, Accra, Ghana',
        contact: 'info@meteo.gov.gh',
        telemetryFeeds: [
          { name: 'Bolgatanga Upper East AWS', coords: { lat: 10.7856, lng: -0.8514 }, status: 'Operational', uptime: '98.2%', reading: 'Rainfall: 85mm/24h' },
          { name: 'Keta Coastal Wave Buoy', coords: { lat: 5.9189, lng: 0.9882 }, status: 'Operational', uptime: '97.5%', reading: 'Wave Swell: 2.8m Peak' }
        ],
        stats: { dailyLogsIngested: '12,400 Weather Records', updateFrequency: 'Every 30 mins', latency: '3.5 mins', dataReliabilityScore: 97.4 },
        recentBulletins: ['Squall Line Thunderstorm Alert for Middle & Coastal Belt', 'Heavy Downpour Advisory for Greater Accra Region']
      }
    ]
  },
  {
    id: 'p-sen',
    country: 'Senegal',
    countryCode: 'SEN',
    flag: '🇸🇳',
    coords: { lat: 14.4974, lng: -14.4524 },
    zoomLevel: 6.5,
    primaryAgency: {
      id: 'dgpc-sen',
      name: 'DGPC Senegal - Direction Générale de la Protection Civile',
      acronym: 'DGPC-SEN',
      role: 'Civil Protection & National Crisis Management Command in Senegal',
      hq: 'Dakar, Senegal',
      website: 'protectioncivile.sn',
      contact: 'contact@bngrc.sn | +221 33 823 00 00',
      statCoverage: '14 Administrative Regions',
      personnel: '1,450+ Officers',
      budget: '$18M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-anacim',
        name: 'ANACIM - Agence Nationale de l\'Aviation Civile et de la Météorologie',
        acronym: 'ANACIM',
        type: 'National Meteorological & Aeronautical Service',
        description: 'Provides marine swell warnings, monsoonal squall line alerts, and agrometeorological rain forecasts.',
        leadOfficer: 'Dr. Sidy Gueye (Directeur Général)',
        hq: 'Aéroport Léopold Sédar Senghor, Dakar',
        contact: 'anacim@anacim.sn',
        telemetryFeeds: [
          { name: 'Dakar Yoff Coastal AWS & Radar', coords: { lat: 14.7483, lng: -17.4902 }, status: 'Operational', uptime: '98.9%', reading: 'Rainfall: 110mm / High Tide 1.9m' }
        ],
        stats: { dailyLogsIngested: '11,200 Weather Data Points', updateFrequency: 'Every 20 mins', latency: '2.8 mins', dataReliabilityScore: 98.1 },
        recentBulletins: ['Bulletin Météo Spécial: Fortes Pluies sur le Coastal Nord', 'Alerte Houle Dangereuse sur la Petite Côte']
      }
    ]
  },
  {
    id: 'p-civ',
    country: "Côte d'Ivoire",
    countryCode: 'CIV',
    flag: '🇨🇮',
    coords: { lat: 7.5400, lng: -5.5471 },
    zoomLevel: 6.2,
    primaryAgency: {
      id: 'onpc-civ',
      name: 'ONPC - Office National de la Protection Civile',
      acronym: 'ONPC',
      role: 'National Disaster Risk Reduction & Civil Protection Authority in Côte d\'Ivoire',
      hq: 'Abidjan, Côte d\'Ivoire',
      website: 'onpc.gouv.ci',
      contact: 'info@onpc.gouv.ci | +225 27 20 34 68 00',
      statCoverage: '14 Districts & 31 Regions',
      personnel: '1,100+ Agents',
      budget: '$16M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-sodexam',
        name: 'SODEXAM - Weather & Aeronautical Services',
        acronym: 'SODEXAM',
        type: 'Meteorological & Aeronautical Services',
        description: 'Provides weather forecasts, coastal storm alerts, and monsoon tracking for Côte d\'Ivoire.',
        leadOfficer: 'Col. Bamba Soungalo (Directeur Général)',
        hq: 'Abidjan, Côte d\'Ivoire',
        contact: 'meteo@sodexam.com',
        telemetryFeeds: [
          { name: 'Abidjan Port Coastal AWS', coords: { lat: 5.3099, lng: -4.0167 }, status: 'Operational', uptime: '97.8%', reading: 'Rainfall: 78mm / Wave: 1.6m' }
        ],
        stats: { dailyLogsIngested: '8,800 Sensor Records', updateFrequency: 'Every 30 mins', latency: '3.8 mins', dataReliabilityScore: 96.2 },
        recentBulletins: ['Alerte Pluies Abondantes - Sud du Pays']
      }
    ]
  },
  {
    id: 'p-gin',
    country: 'Guinea',
    countryCode: 'GIN',
    flag: '🇬🇳',
    coords: { lat: 11.0, lng: -10.9408 },
    zoomLevel: 6.0,
    primaryAgency: {
      id: 'anpc-gin',
      name: 'ANPC - Agence Nationale de la Protection Civile',
      acronym: 'ANPC Guinée',
      role: 'National Civil Protection & Disaster Response in Guinea',
      hq: 'Conakry, Guinea',
      website: 'anpc.gov.gn',
      contact: 'info@anpc.gov.gn | +224 622 00 11 22',
      statCoverage: '33 Prefectures',
      personnel: '900+ Agents',
      budget: '$9M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-smng',
        name: 'SMNG - Service Météorologique National de Guinée',
        acronym: 'SMNG',
        type: 'National Meteorological Service',
        description: 'Provides precipitation forecasts and urban flood risk alerts for Guinea.',
        leadOfficer: 'Dr. Mamadou Bah (Directeur Général)',
        hq: 'Conakry, Guinea',
        contact: 'smng@meteo.gn',
        telemetryFeeds: [
          { name: 'Conakry Gbessia Airport AWS', coords: { lat: 9.5769, lng: -13.6119 }, status: 'Operational', uptime: '96.3%', reading: 'Rainfall: 180mm/24h (EXTREME)' }
        ],
        stats: { dailyLogsIngested: '6,500 Weather Points', updateFrequency: 'Every 30 mins', latency: '5.2 mins', dataReliabilityScore: 93.8 },
        recentBulletins: ['Alerte Flash Flood Extrême - Conakry']
      }
    ]
  },
  {
    id: 'p-sle',
    country: 'Sierra Leone',
    countryCode: 'SLE',
    flag: '🇸🇱',
    coords: { lat: 8.4606, lng: -11.7799 },
    zoomLevel: 6.5,
    primaryAgency: {
      id: 'ndma-sle',
      name: 'NDMA - National Disaster Management Agency',
      acronym: 'NDMA-SLE',
      role: 'National Disaster Risk Reduction & Emergency Response in Sierra Leone',
      hq: 'Freetown, Sierra Leone',
      website: 'ndma.gov.sl',
      contact: 'info@ndma.gov.sl | +232 76 601 000',
      statCoverage: '4 Provinces & Western Area',
      personnel: '650+ Officers',
      budget: '$7M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-metsl',
        name: 'MET-SL - Sierra Leone Meteorological Agency',
        acronym: 'MET-SL',
        type: 'National Weather Services',
        description: 'Issues storm warnings and landslide risk advisories for Sierra Leone.',
        leadOfficer: 'Samuel Koroma (Ag. Director General)',
        hq: 'Lungi, Sierra Leone',
        contact: 'met@meteo.gov.sl',
        telemetryFeeds: [
          { name: 'Freetown Peninsula AWS', coords: { lat: 8.4720, lng: -13.2340 }, status: 'Operational', uptime: '94.7%', reading: 'Rainfall: 140mm/24h (EXTREME)' }
        ],
        stats: { dailyLogsIngested: '5,200 Weather Records', updateFrequency: 'Every 30 mins', latency: '5.8 mins', dataReliabilityScore: 92.1 },
        recentBulletins: ['Extreme Rainfall Alert - Western Peninsula']
      }
    ]
  },
  {
    id: 'p-lbr',
    country: 'Liberia',
    countryCode: 'LBR',
    flag: '🇱🇷',
    coords: { lat: 6.4281, lng: -9.4295 },
    zoomLevel: 6.5,
    primaryAgency: {
      id: 'ndma-lbr',
      name: 'NDMA - National Disaster Management Agency',
      acronym: 'NDMA-LBR',
      role: 'National Disaster Management Authority in Liberia',
      hq: 'Monrovia, Liberia',
      website: 'ndma.gov.lr',
      contact: 'info@ndma.gov.lr | +231 886 512 345',
      statCoverage: '15 Counties',
      personnel: '480+ Officers',
      budget: '$5.5M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-lmsa',
        name: 'LiMet - Liberia Meteorological Service',
        acronym: 'LiMet',
        type: 'National Weather Service',
        description: 'Provides weather observations and rainfall forecasts across Liberia.',
        leadOfficer: 'Emmanuel Kollie (Director General)',
        hq: 'Robertsport / Monrovia, Liberia',
        contact: 'limet@weather.gov.lr',
        telemetryFeeds: [
          { name: 'Monrovia Roberts Airport AWS', coords: { lat: 6.2330, lng: -10.3623 }, status: 'Operational', uptime: '94.1%', reading: 'Rain: 68mm/24h' }
        ],
        stats: { dailyLogsIngested: '4,100 Records', updateFrequency: 'Every 60 mins', latency: '8.2 mins', dataReliabilityScore: 89.5 },
        recentBulletins: ['Monrovia Flood Advisory']
      }
    ]
  },
  {
    id: 'p-tgo',
    country: 'Togo',
    countryCode: 'TGO',
    flag: '🇹🇬',
    coords: { lat: 8.6195, lng: 0.8248 },
    zoomLevel: 6.5,
    primaryAgency: {
      id: 'anpc-tgo',
      name: 'ANPC Togo - Agence Nationale de la Protection Civile',
      acronym: 'ANPC-TGO',
      role: 'National Civil Protection Authority in Togo',
      hq: 'Lomé, Togo',
      website: 'anpc.gouv.tg',
      contact: 'info@anpc.gouv.tg | +228 22 21 26 00',
      statCoverage: '5 Regions',
      personnel: '700+ Officers',
      budget: '$8M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-dma-tgo',
        name: 'DMA Togo - Direction de la Météorologie',
        acronym: 'DMA-Togo',
        type: 'Meteorological Service',
        description: 'Provides weather forecasts and Oti river flood warnings for Togo.',
        leadOfficer: 'Kossi Apedoh (Directeur)',
        hq: 'Lomé, Togo',
        contact: 'dma@meteo.tg',
        telemetryFeeds: [
          { name: 'Lomé Airport AWS', coords: { lat: 6.1375, lng: 1.2123 }, status: 'Operational', uptime: '96.8%', reading: 'Rainfall: 72mm/24h' }
        ],
        stats: { dailyLogsIngested: '6,800 Records', updateFrequency: 'Every 30 mins', latency: '4.4 mins', dataReliabilityScore: 94.6 },
        recentBulletins: ['Alerte Inondation Oti']
      }
    ]
  },
  {
    id: 'p-ben',
    country: 'Benin',
    countryCode: 'BEN',
    flag: '🇧🇯',
    coords: { lat: 9.3077, lng: 2.3158 },
    zoomLevel: 6.5,
    primaryAgency: {
      id: 'anpc-ben',
      name: 'ANPC Bénin - Agence Nationale de la Protection Civile',
      acronym: 'ANPC-BEN',
      role: 'National Civil Protection & Disaster Response in Benin',
      hq: 'Cotonou, Bénin',
      website: 'anpc.bj',
      contact: 'info@anpc.bj | +229 21 31 10 00',
      statCoverage: '12 Departments',
      personnel: '580+ Officers',
      budget: '$7.2M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-meteo-ben',
        name: 'Météo Bénin - Direction Nationale Météorologie',
        acronym: 'Météo-BEN',
        type: 'National Meteorological Service',
        description: 'Issues coastal storm alerts and Ouémé river flood warnings.',
        leadOfficer: 'Blaise Sagbohan (Directeur)',
        hq: 'Cotonou, Bénin',
        contact: 'meteo@meteo.bj',
        telemetryFeeds: [
          { name: 'Cotonou Coastal AWS', coords: { lat: 6.3654, lng: 2.4183 }, status: 'Operational', uptime: '95.9%', reading: 'Rain: 88mm' }
        ],
        stats: { dailyLogsIngested: '5,600 Records', updateFrequency: 'Every 30 mins', latency: '5.1 mins', dataReliabilityScore: 93.5 },
        recentBulletins: ['Alerte Inondation Ouémé']
      }
    ]
  },
  {
    id: 'p-gmb',
    country: 'The Gambia',
    countryCode: 'GMB',
    flag: '🇬🇲',
    coords: { lat: 13.4432, lng: -15.3101 },
    zoomLevel: 7.5,
    primaryAgency: {
      id: 'ndma-gmb',
      name: 'NDMA Gambia - National Disaster Management Agency',
      acronym: 'NDMA-GMB',
      role: 'Lead Disaster Risk Management in The Gambia',
      hq: 'Banjul, The Gambia',
      website: 'ndma.gm',
      contact: 'info@ndma.gm | +220 422 22 86',
      statCoverage: '5 Regions',
      personnel: '280+ Officers',
      budget: '$3.5M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-dwr-gmb',
        name: 'DWR Gambia - Department of Water Resources',
        acronym: 'DWR-GMB',
        type: 'Hydrological Monitoring',
        description: 'Monitors Gambia River tidal levels and storm surges.',
        leadOfficer: 'Alieu Jobe (Director)',
        hq: 'Banjul, The Gambia',
        contact: 'dwr@waterresources.gm',
        telemetryFeeds: [
          { name: 'Banjul Tidal Estuary Gauge', coords: { lat: 13.4531, lng: -16.5775 }, status: 'Operational', uptime: '92.4%', reading: 'Tidal Surge: +1.3m' }
        ],
        stats: { dailyLogsIngested: '2,800 Records', updateFrequency: 'Every 60 mins', latency: '7.1 mins', dataReliabilityScore: 88.9 },
        recentBulletins: ['Banjul Tidal Advisory']
      }
    ]
  },
  {
    id: 'p-gnb',
    country: 'Guinea-Bissau',
    countryCode: 'GNB',
    flag: '🇬🇼',
    coords: { lat: 11.8037, lng: -15.1804 },
    zoomLevel: 7.0,
    primaryAgency: {
      id: 'snpcb-gnb',
      name: 'SNPCB Guinea-Bissau - Proteção Civil e Bombeiros',
      acronym: 'SNPCB-GNB',
      role: 'National Civil Protection & Fire Services in Guinea-Bissau',
      hq: 'Bissau, Guinea-Bissau',
      website: 'snpcb.gw',
      contact: 'info@snpcb.gw | +245 966 00 100',
      statCoverage: '8 Regions & Bissau Sector',
      personnel: '350+ Officers',
      budget: '$3.0M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-inmet-gnb',
        name: 'INMG Guinea-Bissau - Instituto Nacional de Meteorologia',
        acronym: 'INMG-GNB',
        type: 'Meteorological Service',
        description: 'Provides coastal storm warnings and oceanic swell advisories for Bijagós Archipelago.',
        leadOfficer: 'Suai Na Fona (Director)',
        hq: 'Bissau, Guinea-Bissau',
        contact: 'inmg@meteo.gw',
        telemetryFeeds: [
          { name: 'Bissau Airport AWS', coords: { lat: 11.8948, lng: -15.6537 }, status: 'Operational', uptime: '88.5%', reading: 'Rain: 54mm' }
        ],
        stats: { dailyLogsIngested: '2,200 Records', updateFrequency: 'Every 60 mins', latency: '9.4 mins', dataReliabilityScore: 82.4 },
        recentBulletins: ['Aviso de Tempestade Costeira']
      }
    ]
  },
  {
    id: 'p-cpv',
    country: 'Cabo Verde',
    countryCode: 'CPV',
    flag: '🇨🇻',
    coords: { lat: 16.0, lng: -24.0 },
    zoomLevel: 8.5,
    primaryAgency: {
      id: 'snpc-cpv',
      name: 'SNPC Cabo Verde - Serviço Nacional de Proteção Civil',
      acronym: 'SNPC-CPV',
      role: 'National Civil Protection in Cabo Verde',
      hq: 'Praia, Cabo Verde',
      website: 'snpc.cv',
      contact: 'info@snpc.cv | +238 261 56 56',
      statCoverage: '22 Municipalities & 10 Islands',
      personnel: '320+ Officers',
      budget: '$4.2M USD Operational Capacity'
    },
    subPartners: [
      {
        id: 'sp-inmg-cpv',
        name: 'INMG Cabo Verde - Instituto Nacional Météorologia',
        acronym: 'INMG-CPV',
        type: 'Meteorological & Geophysical Service',
        description: 'Issues island drought advisories and volcanic monitoring for Fogo volcano.',
        leadOfficer: 'Vanda Monteiro (Directora)',
        hq: 'Praia, Cabo Verde',
        contact: 'inmg@meteo.cv',
        telemetryFeeds: [
          { name: 'Pico do Fogo Seismic Monitor', coords: { lat: 14.9490, lng: -24.3478 }, status: 'Operational', uptime: '99.1%', reading: 'Seismic: 0.8 ML' }
        ],
        stats: { dailyLogsIngested: '3,800 Records', updateFrequency: 'Every 20 mins', latency: '3.1 mins', dataReliabilityScore: 96.4 },
        recentBulletins: ['Boletim Vulcânico Fogo']
      }
    ]
  }
];

export const AFFECTED_POPULATION_DATA = {
  overallMetrics: {
    totalAffected: 1470900,
    totalDisplaced: 345000,
    fatalities: 221,
    damagedInfrastructure: {
      homesSubmerged: 52400,
      schoolsDamaged: 412,
      bridgesSevered: 65,
      farmlandDestroyedHectares: 248000
    },
    fundingGapUSD: '$84.2 Million'
  },
  countryBreakdown: [
    { country: 'Mali', countryCode: 'MLI', totalAffected: 324000, displaced: 94000, fatalities: 34, primaryHazard: 'Drought & Floods', humanitarianPriority: 'Critical (Food & Shelter)' },
    { country: 'Niger', countryCode: 'NER', totalAffected: 277000, displaced: 68000, fatalities: 29, primaryHazard: 'Drought & Floods', humanitarianPriority: 'Critical (Water & Pasture)' },
    { country: 'Nigeria', countryCode: 'NGA', totalAffected: 208850, displaced: 45200, fatalities: 62, primaryHazard: 'Floods & Epidemics', humanitarianPriority: 'Critical (Medical & Pumping)' },
    { country: 'Burkina Faso', countryCode: 'BFA', totalAffected: 203000, displaced: 82000, fatalities: 24, primaryHazard: 'Drought & Floods', humanitarianPriority: 'Critical (IDP Relief)' },
    { country: 'Guinea', countryCode: 'GIN', totalAffected: 58700, displaced: 11200, fatalities: 8, primaryHazard: 'Floods & Landslides', humanitarianPriority: 'High (Evacuation)' },
    { country: 'Senegal', countryCode: 'SEN', totalAffected: 43000, displaced: 5400, fatalities: 4, primaryHazard: 'Floods', humanitarianPriority: 'High (Urban Drainage)' },
    { country: 'Ghana', countryCode: 'GHA', totalAffected: 42500, displaced: 8200, fatalities: 6, primaryHazard: 'Floods', humanitarianPriority: 'High (Food & Shelter)' },
    { country: 'Togo', countryCode: 'TGO', totalAffected: 40500, displaced: 6400, fatalities: 3, primaryHazard: 'Floods', humanitarianPriority: 'Moderate' },
    { country: 'Sierra Leone', countryCode: 'SLE', totalAffected: 36500, displaced: 7800, fatalities: 3, primaryHazard: 'Landslides & Floods', humanitarianPriority: 'High (SAR)' },
    { country: 'Benin', countryCode: 'BEN', totalAffected: 32200, displaced: 5100, fatalities: 2, primaryHazard: 'River & Coastal Floods', humanitarianPriority: 'Moderate' },
    { country: "Côte d'Ivoire", countryCode: 'CIV', totalAffected: 31500, displaced: 4100, fatalities: 2, primaryHazard: 'Tropical Storms & Floods', humanitarianPriority: 'Watch' },
    { country: 'Liberia', countryCode: 'LBR', totalAffected: 20800, displaced: 3200, fatalities: 1, primaryHazard: 'Urban Floods', humanitarianPriority: 'Watch' },
    { country: 'The Gambia', countryCode: 'GMB', totalAffected: 16500, displaced: 1800, fatalities: 0, primaryHazard: 'Tidal Flooding', humanitarianPriority: 'Watch' },
    { country: 'Guinea-Bissau', countryCode: 'GNB', totalAffected: 16200, displaced: 2100, fatalities: 1, primaryHazard: 'Coastal Storms', humanitarianPriority: 'Watch' },
    { country: 'Cabo Verde', countryCode: 'CPV', totalAffected: 16200, displaced: 800, fatalities: 0, primaryHazard: 'Drought & Volcanic', humanitarianPriority: 'Monitor' }
  ],
  demographics: {
    childrenUnder18: '42.1%',
    women: '31.0%',
    elderlyOver60: '14.9%',
    men: '12.0%'
  },
  humanitarianNeedsSummary: [
    { need: 'Emergency Food Supplies (Metric Tons)', totalRequired: '42,000 MT', covered: '54%' },
    { need: 'Clean Drinking Water & WASH Kits', totalRequired: '210,000 Kits', covered: '42%' },
    { need: 'Emergency Shelter (Tents & NFI Kits)', totalRequired: '48,000 Units', covered: '48%' },
    { need: 'Medical Supplies & Field Clinics', totalRequired: '520 Units', covered: '61%' }
  ]
};
