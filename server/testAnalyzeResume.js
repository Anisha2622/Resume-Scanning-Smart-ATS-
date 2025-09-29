// testAnalyzeResume.js

const axios = require('axios');

const testAnalyzeResume = async () => {
  try {
    const response = await axios.post('http://localhost:5000/api/analyze-resume', {
      resumeText: "Sample resume text for testing.",
      jobDescription: "Job description for testing."
    });
    console.log('Response:', response.data);
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
};

testAnalyzeResume();


