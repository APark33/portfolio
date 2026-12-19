/*
  Every project on the site lives in this file.
  SKELETON VERSION: this list is empty on purpose — no projects yet.
  Photos and videos go in media/<project id>/ and are listed in `media`.

  To add a project, copy this template inside the [ ] below:

  {
    id: 'my-project',
    title: 'My Project Name',
    summary: 'One-line summary',
    featured: true,
    block: {
      Tools: 'Fusion 360',
    },
    cover: 'cover.png',
    media: [
      'photo1.png', 'photo2.png',
    ],
    sections: [
      { h: 'Overview', p: ['Write about the project here.'] },
    ],
    links: [
      { label: 'Video', url: 'https://...' },
    ],
  },
*/
window.PROJECTS = [
  {
    id: 'bwsi',
    title: 'BWSI - Applied Engineering, AI & Future Tech Spring 2026',
    summary: 'BWSI Spring Program',
    featured: true,
    kind: 'program',
    block: {
      Program: 'BWSI',
      Term: 'Spring 2026',
    },
    media: [],
    sections: [
      { h: 'Overview', p: ['Details coming soon.'] },
    ],
    links: [],
  },
  {
    id: 'bwsi-remote-sensing',
    title: 'BWSI - Remote Sensing for Disaster Response',
    summary: 'BWSI Summer Institute',
    featured: true,
    kind: 'program',
    block: {
      Program: 'BWSI Summer Institute',
      Teams: 'Planning, Ships',
    },
    cover: 'storm-impact.mp4',
    coverClip: true,
    media: [
      { file: 'wind-maps-1.png', caption: 'Planning update: wind maps for tropical storm, strong tropical storm, and hurricane-force winds' },
      { file: 'wind-maps-2.png', caption: 'Planning update: the three wind maps, one for each type of wind' },
      { file: 'storm-impact.mp4', caption: 'Storm impact region for the model hurricane' },
      { file: 'team.jpg', caption: 'Remote Sensing for Disaster Response: Public Information, Logistics, Planning, and Operations teams' },
      { file: 'ships-team.jpg', caption: 'Ships team: Anisa Park, Ray Zhang, Ben Lao, Cleo Balaranjith, and Johannes Jangam' },
    ],
    sections: [
      { h: 'Overview', p: ['I was on two teams in this program: the Planning team and the Ships team.'] },
      { h: 'Planning Team', p: ['I created the wind maps for the model hurricane our program was simulating. I buffered each predicted storm path by wind type: tropical storm (39\u201373 mph), strong tropical storm (50\u201373 mph), and hurricane-force (74+ mph). I made three graphics, one for each type of wind, and calculated where the buffered paths overlapped, including both the overlap area and the overlap percentage.'] },
      { h: 'Ships Team', p: ['I was also a member of the Ships team, with Ray Zhang, Ben Lao, Cleo Balaranjith, and Johannes Jangam.'] },
      { h: 'What I Learned', list: [
        'Python, Git, and GitHub',
        'NumPy, pandas, and geopandas',
        'Geographic information systems (GIS) and geospatial data sources',
        'Spatial analysis and networks',
        'Feature extraction from raw data',
        'Image processing: image fundamentals, metadata, and multispectral imaging',
        'Satellite and aerial imagery analysis, from drones, airplanes, helicopters, and satellites',
        'Machine learning and image classification',
        'Web services and real-world datasets, including Civil Air Patrol data, USGS landslide assessment, and the Zanzibar Mapping Initiative',
        'Optimization and data-driven decision making',
        'Turning data into products decision makers can act on during a disaster or humanitarian response',
        'Forming research questions, hypotheses, and objectives',
      ] },
    ],
    links: [],
  },
];
