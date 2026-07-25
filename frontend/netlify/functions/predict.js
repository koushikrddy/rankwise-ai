exports.handler = async function(event) {
  try {
    const data = event.body ? JSON.parse(event.body) : {};
    const { rank, state, category, gender, city, branch } = data;
    const parsedRank = Number(rank);

    if (!parsedRank || !state || !category || !gender) {
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false, message: 'Missing required fields' })
      };
    }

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
      .sort((a, b) => {
        const chanceOrder = { Safe: 0, Moderate: 1, Low: 2 };
        if (chanceOrder[a.chance] !== chanceOrder[b.chance]) {
          return chanceOrder[a.chance] - chanceOrder[b.chance];
        }
        return a.cutoffRank - b.cutoffRank;
      })
      .slice(0, 10);

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, data: filtered })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, message: 'Server error', error: error.message })
    };
  }
};
