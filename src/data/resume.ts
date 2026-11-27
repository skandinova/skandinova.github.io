// All resume content lives here. Edit this file to update the Home page.

export const intro = {
  name: 'Jacob Seamus Olson',
  role: 'GIS Specialist & Web GIS Developer',
  location: 'Southern California',
  summary: [
    'I am a GIS professional with experience across utilities, environmental consulting, and telecommunications.',
    'My work centers on web GIS applications, Python automation, and spatial analysis that supports environmental and infrastructure decisions.',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/skandinova' },
    { label: 'Olson Geospatial', href: 'https://olsongeospatial.com' },
  ],
};

export type Job = {
  dates: string;
  org: string;
  title: string;
  bullets: string[];
  tools: string[];
};

export const experience: Job[] = [
  {
    // TODO: confirm start month
    dates: '2026 – Present',
    org: 'Southern California Edison',
    title: 'GIS & System Support Specialist',
    bullets: [
      'Support GIS for the Environmental, Health, Safety & Quality department.',
      'Build and manage Experience Builder and Field Maps applications.',
      'Manage datasets fed by field team data, including species data.',
    ],
    tools: ['ArcGIS Pro', 'ArcGIS Online', 'Experience Builder', 'Field Maps'],
  },
  {
    // TODO: confirm end month
    dates: 'Feb 2025 – 2026',
    org: 'TYPSA US',
    title: 'GIS Specialist',
    bullets: [
      'Served as the primary point of contact for GIS operations across the state of California.',
      'Conducted geographic environmental risk analysis for transportation and public sector projects.',
      'Created maps identifying environmental hazards at project sites.',
      'Automated GIS workflows with ArcPy scripts.',
      'Developed GIS web applications for companywide use.',
    ],
    tools: ['ArcGIS Pro', 'ArcGIS Online', 'ArcGIS Enterprise', 'ArcMap', 'Python/ArcPy', 'Experience Builder'],
  },
  {
    dates: 'Aug 2023 – Feb 2025',
    org: 'EKN Engineering',
    title: 'GIS Analyst',
    bullets: [
      'Worked closely with my manager to develop company GIS standards and the GIS portal.',
      'Analyzed asset risk in storm scenarios.',
      'Created Field Maps applications for client field workers.',
      'Created GIS web applications for companywide use.',
      'Worked primarily with utilities like PG&E and SCE.',
    ],
    tools: ['ArcGIS Pro', 'ArcGIS Online', 'Field Maps', 'Experience Builder', 'Dashboards', 'Arcade', 'Python/ArcPy', 'ArcGIS API', 'PLS-CADD', 'Microsoft Office'],
  },
  {
    dates: 'Sep 2022 – Aug 2023',
    org: 'TDS Telecommunications',
    title: 'GIS Intern',
    bullets: [
      'Updated company GIS data based on constructed telecom assets.',
      'Created maps of construction sites.',
    ],
    tools: ['ArcGIS Pro', 'ArcGIS Online'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Esri', items: ['ArcGIS Pro', 'ArcGIS Online', 'ArcGIS Enterprise', 'ArcMap', 'Experience Builder', 'Field Maps', 'Dashboards'] },
  { group: 'Esri dev', items: ['ArcPy', 'ArcGIS API for Python', 'Maps SDK for JavaScript', 'Arcade'] },
  { group: 'Open source', items: ['QGIS', 'GeoPandas', 'GDAL', 'Mergin Maps', 'Google Earth Engine'] },
  { group: 'Web', items: ['JavaScript', 'Leaflet', 'FastAPI'] },
  { group: 'Languages', items: ['Python', 'SQL', 'Java', 'C#/.NET'] },
  { group: 'Office', items: ['Excel', 'Access', 'Word'] },
];

export const education = [
  {
    dates: 'Class of 2026',
    school: 'California State University, Long Beach',
    degree: 'MS Geographic Information Science',
    bullets: [
      'Completed the MSGISci program as part of Cohort 13, with project presentation and graduation in 2026.',
      'Led development of a WebGIS application for the Umm Al-Jimal Archaeological Project in Jordan, building a Python/FastAPI backend with GeoPandas and Mergin Maps integration alongside a Leaflet frontend for field data access and visualization.',
      'Completed a remote sensing and cartography project on the Dunsany Estate rewilding project in County Meath, Ireland, using Google Earth Engine and ArcGIS Pro for NDVI change detection and a Random Forest land cover classification model that reached 86.3% accuracy.',
    ],
    tools: ['ArcGIS Pro', 'ArcGIS Online', 'Python/ArcPy', 'Google Earth Engine', 'GeoPandas', 'Enterprise geodatabase admin', 'JavaScript', 'ArcGIS Maps SDK', 'Experience Builder'],
  },
  {
    dates: 'Class of 2021',
    school: 'California State University, Long Beach',
    degree: 'BA Geography',
    bullets: [
      'Majored in Geography with a focus in Geospatial Techniques.',
      'Additional studies in Computer Science, Japanese, and Korean.',
    ],
    tools: ['ArcMap', 'ArcGIS Pro', 'ArcGIS Online', 'Python/ArcPy', 'Java', 'C#/.NET', 'Unity'],
  },
];

export const certifications = ['FAA Part 107 Remote Pilot Certificate (sUAS)'];

export const organizations = [
  'Geospatial Professional Network',
  'American Society for Photogrammetry and Remote Sensing',
  'Gamma Sigma Theta (National Honor Society for Geospatial Technology)',
  'Esri Young Professionals Network',
  'IEEE Eta Kappa Nu',
];
