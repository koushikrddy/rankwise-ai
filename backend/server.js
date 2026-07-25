const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const sampleTopCols = {
  ts: [
    { id: 1, name: 'JNTUH College of Engineering', location: 'Hyderabad', city: 'Hyderabad', naacGrade: 'A++', nirfRank: 15, type: 'Government' },
    { id: 2, name: 'Osmania University College of Engineering', location: 'Hyderabad', city: 'Hyderabad', naacGrade: 'A+', nirfRank: 24, type: 'Government' },
    { id: 3, name: 'Chaitanya Bharathi Institute of Technology', location: 'Hyderabad', city: 'Hyderabad', naacGrade: 'A', nirfRank: 42, type: 'Private' },
    { id: 4, name: 'University College of Engineering, Osmania University', location: 'Hyderabad', city: 'Hyderabad', naacGrade: 'A', nirfRank: 38, type: 'Government' },
    { id: 5, name: 'MGIT', location: 'Hyderabad', city: 'Hyderabad', naacGrade: 'A', nirfRank: 50, type: 'Government' },
    { id: 6, name: 'VNR Vignana Jyothi Institute of Engineering and Technology', location: 'Hyderabad', city: 'Hyderabad', naacGrade: 'A+', nirfRank: 90, type: 'Private' },
    { id: 7, name: 'CBIT', location: 'Hyderabad', city: 'Hyderabad', naacGrade: 'A', nirfRank: 55, type: 'Private' },
    { id: 8, name: 'NIT Warangal', location: 'Warangal', city: 'Warangal', naacGrade: 'A++', nirfRank: 11, type: 'Government' },
    { id: 9, name: 'National Institute of Technology, Warangal', location: 'Warangal', city: 'Warangal', naacGrade: 'A++', nirfRank: 11, type: 'Government' },
    { id: 10, name: 'Kakatiya Institute of Technology & Science', location: 'Warangal', city: 'Warangal', naacGrade: 'A+', nirfRank: 57, type: 'Government' }
  ],
  ap: [
    { id: 11, name: 'Andhra University College of Engineering', location: 'Visakhapatnam', city: 'Visakhapatnam', naacGrade: 'A+', nirfRank: 25, type: 'Government' },
    { id: 12, name: 'NIT Andhra Pradesh', location: 'Tirupati', city: 'Tirupati', naacGrade: 'A+', nirfRank: 79, type: 'Government' },
    { id: 13, name: 'Sri Venkateswara College of Engineering', location: 'Tirupati', city: 'Tirupati', naacGrade: 'A', nirfRank: 64, type: 'Government' },
    { id: 14, name: 'GITAM Deemed to be University', location: 'Visakhapatnam', city: 'Visakhapatnam', naacGrade: 'A+', nirfRank: 52, type: 'Private' },
    { id: 15, name: 'VIT-AP', location: 'Amaravati', city: 'Amaravati', naacGrade: 'A+', nirfRank: 35, type: 'Private' },
    { id: 16, name: 'KL University', location: 'Guntur', city: 'Guntur', naacGrade: 'A+', nirfRank: 60, type: 'Private' },
    { id: 17, name: 'JNTUA College of Engineering', location: 'Anantapur', city: 'Anantapur', naacGrade: 'A', nirfRank: 120, type: 'Government' },
    { id: 18, name: 'SVNIT', location: 'Surat', city: 'Surat', naacGrade: 'A+', nirfRank: 38, type: 'Government' },
    { id: 19, name: 'Potti Sreeramulu Chalavadi Mallikarjuna Rao College of Engineering', location: 'Kurnool', city: 'Kurnool', naacGrade: 'A', nirfRank: 170, type: 'Government' },
    { id: 20, name: 'Sree Vidyanikethan Engineering College', location: 'Tirupati', city: 'Tirupati', naacGrade: 'A', nirfRank: 95, type: 'Private' }
  ]
};

const collegeData = [
  {
    id: 1,
    code: 'JNTUHCET',
    name: 'JNTUH College of Engineering',
    location: 'Hyderabad',
    city: 'Hyderabad',
    branches: ['CSE', 'ECE', 'IT', 'AIML'],
    cutoff: 5000,
    tuitionFee: 120000,
    avgPackage: 10.5,
    googleMapsUrl: 'https://maps.app.goo.gl/JNTUHCE'
  },
  {
    id: 2,
    code: 'OsmaniaCE',
    name: 'Osmania University College of Engineering',
    location: 'Hyderabad',
    city: 'Hyderabad',
    branches: ['CSE', 'ECE', 'IT'],
    cutoff: 8500,
    tuitionFee: 90000,
    avgPackage: 9.0,
    googleMapsUrl: 'https://maps.app.goo.gl/OUCE'
  },
  {
    id: 3,
    code: 'CBIT',
    name: 'Chaitanya Bharathi Institute of Technology',
    location: 'Hyderabad',
    city: 'Hyderabad',
    branches: ['CSE', 'ECE', 'IT', 'AIML'],
    cutoff: 12000,
    tuitionFee: 95000,
    avgPackage: 8.0,
    googleMapsUrl: 'https://maps.app.goo.gl/CBIT'
  },
  {
    id: 4,
    code: 'NITW',
    name: 'National Institute of Technology, Warangal',
    location: 'Warangal',
    city: 'Warangal',
    branches: ['CSE', 'ECE', 'IT', 'AIML'],
    cutoff: 1500,
    tuitionFee: 100000,
    avgPackage: 13.5,
    googleMapsUrl: 'https://maps.app.goo.gl/NITWarangal'
  },
  {
    id: 5,
    code: 'VNRVJIET',
    name: 'VNR Vignana Jyothi Institute of Engineering and Technology',
    location: 'Hyderabad',
    city: 'Hyderabad',
    branches: ['CSE', 'ECE', 'IT', 'AIML'],
    cutoff: 9000,
    tuitionFee: 130000,
    avgPackage: 8.2,
    googleMapsUrl: 'https://maps.app.goo.gl/VNRVJIET'
  }
];

function calculateChance(rank, cutoff) {
  if (rank <= cutoff) return 'Safe';
  if (rank <= cutoff + 2000) return 'Moderate';
  return 'Low';
}

app.post('/api/predict', (req, res) => {
  const { rank, state, category, gender, city, branch } = req.body;
  const parsedRank = Number(rank);

  if (!parsedRank || !state || !category || !gender) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  const filtered = collegeData
    .filter((college) => !branch || college.branches.includes(branch))
    .map((college) => ({
      college,
      branch: { code: branch || college.branches[0] },
      chance: calculateChance(parsedRank, college.cutoff),
      cutoffRank: college.cutoff,
      tuitionFee: college.tuitionFee,
      avgPackage: college.avgPackage
    }))
    .sort((a, b) => calculateChance(parsedRank, b.cutoff) === calculateChance(parsedRank, a.cutoff) ? a.cutoff - b.cutoff : calculateChance(parsedRank, b.cutoff).localeCompare(calculateChance(parsedRank, a.cutoff)))
    .slice(0, 10);

  res.json({ success: true, data: filtered });
});

app.get('/api/top-colleges', (req, res) => {
  res.json({
    success: true,
    data: {
      ts: sampleTopCols.ts,
      ap: sampleTopCols.ap
    }
  });
});

app.listen(port, () => {
  console.log(`RankWise backend running on http://localhost:${port}`);
});
