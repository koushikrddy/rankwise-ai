exports.handler = async function() {
  try {
    const sampleTopCols = {
      ts: [
        { id: 1, name: 'JNTUH College of Engineering', location: 'Hyderabad', city: 'Hyderabad', naacGrade: 'A++', nirfRank: 15, type: 'Government' },
        { id: 2, name: 'Osmania University College of Engineering', location: 'Hyderabad', city: 'Hyderabad', naacGrade: 'A+', nirfRank: 24, type: 'Government' },
        { id: 3, name: 'Chaitanya Bharathi Institute of Technology', location: 'Hyderabad', city: 'Hyderabad', naacGrade: 'A', nirfRank: 42, type: 'Private' },
        { id: 4, name: 'National Institute of Technology, Warangal', location: 'Warangal', city: 'Warangal', naacGrade: 'A++', nirfRank: 11, type: 'Government' },
        { id: 5, name: 'Kakatiya Institute of Technology & Science', location: 'Warangal', city: 'Warangal', naacGrade: 'A+', nirfRank: 57, type: 'Government' }
      ],
      ap: [
        { id: 11, name: 'Andhra University College of Engineering', location: 'Visakhapatnam', city: 'Visakhapatnam', naacGrade: 'A+', nirfRank: 25, type: 'Government' },
        { id: 12, name: 'NIT Andhra Pradesh', location: 'Tirupati', city: 'Tirupati', naacGrade: 'A+', nirfRank: 79, type: 'Government' },
        { id: 13, name: 'Sri Venkateswara College of Engineering', location: 'Tirupati', city: 'Tirupati', naacGrade: 'A', nirfRank: 64, type: 'Government' },
        { id: 14, name: 'GITAM Deemed to be University', location: 'Visakhapatnam', city: 'Visakhapatnam', naacGrade: 'A+', nirfRank: 52, type: 'Private' },
        { id: 15, name: 'VIT-AP', location: 'Amaravati', city: 'Amaravati', naacGrade: 'A+', nirfRank: 35, type: 'Private' }
      ]
    };

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, data: sampleTopCols })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, message: 'Server error', error: error.message })
    };
  }
};
