// // // // // server/server.js

// // // // require('dotenv').config();
// // // // const express = require('express');
// // // // const multer = require('multer');
// // // // const pdfParse = require('pdf-parse');
// // // // const mammoth = require('mammoth');
// // // // const natural = require('natural');
// // // // const mongoose = require('mongoose');
// // // // const cors = require('cors');

// // // // const app = express();
// // // // app.use(cors());
// // // // app.use(express.json());

// // // // // MongoDB Connection
// // // // mongoose.connect(process.env.MONGO_URI)
// // // //   .then(() => console.log('MongoDB Connected'))
// // // //   .catch(err => console.error('MongoDB Connection Error:', err));

// // // // // Schema & Model
// // // // const ResultSchema = new mongoose.Schema({
// // // //   resumeText: String,
// // // //   jobDescription: String,
// // // //   score: Number,
// // // //   keywordsMatched: Number,
// // // //   totalKeywords: Number,
// // // //   date: { type: Date, default: Date.now },
// // // // });
// // // // const Result = mongoose.model('Result', ResultSchema);

// // // // // Multer Setup for File Uploads
// // // // const storage = multer.memoryStorage();
// // // // const upload = multer({ storage });

// // // // // Enhanced Keyword Extraction
// // // // const extractKeywords = (text) => {
// // // //   const tokenizer = new natural.WordTokenizer();
// // // //   const stopWords = new Set(['and', 'or', 'the', 'a', 'an', 'of', 'to', 'in', 'on', 'for', 'with']);
// // // //   const words = tokenizer.tokenize(text.toLowerCase());
// // // //   return [...new Set(words.filter(word => !stopWords.has(word)))];
// // // // };

// // // // // Enhanced ATS Score Calculation
// // // // const calculateATSScore = (resumeText, jobDescription) => {
// // // //   const resumeKeywords = extractKeywords(resumeText);
// // // //   const jobKeywords = extractKeywords(jobDescription);

// // // //   const matchedKeywords = resumeKeywords.filter((word) =>
// // // //     jobKeywords.includes(word)
// // // //   );

// // // //   const score = (matchedKeywords.length / jobKeywords.length) * 100;

// // // //   return {
// // // //     score: Math.round(score),
// // // //     keywordsMatched: matchedKeywords.length,
// // // //     totalKeywords: jobKeywords.length,
// // // //   };
// // // // };

// // // // // API Route: Analyze Resume
// // // // app.post('/api/analyze-resume', async (req, res) => {
// // // //   try {
// // // //     const { resumeText, jobDescription } = req.body;

// // // //     if (!resumeText) return res.status(400).send('Resume text is required!');

// // // //     const { score, keywordsMatched, totalKeywords } = calculateATSScore(
// // // //       resumeText,
// // // //       jobDescription || ''
// // // //     );

// // // //     // Save Result to MongoDB
// // // //     const result = new Result({
// // // //       resumeText,
// // // //       jobDescription,
// // // //       score,
// // // //       keywordsMatched,
// // // //       totalKeywords,
// // // //     });
// // // //     await result.save();

// // // //     res.json({ score, keywordsMatched, totalKeywords });
// // // //   } catch (err) {
// // // //     console.error(err);
// // // //     res.status(500).send('Error analyzing resume!');
// // // //   }
// // // // });

// // // // // API Route: Fetch Past Results
// // // // app.get('/results', async (req, res) => {
// // // //   try {
// // // //     const results = await Result.find().sort({ date: -1 });
// // // //     res.json(results);
// // // //   } catch (err) {
// // // //     res.status(500).send('Error fetching results');
// // // //   }
// // // // });

// // // // // Start Server
// // // // const PORT = process.env.PORT || 5000;
// // // // app.listen(PORT, () => {
// // // //   console.log(`Server running on port ${PORT}`);
// // // // });


// // // // const express = require('express');
// // // // const fileUpload = require('express-fileupload');
// // // // const pdfParse = require('pdf-parse');
// // // // const axios = require('axios');
// // // // const cors = require('cors');
// // // // require('dotenv').config();

// // // // const app = express();
// // // // const PORT = process.env.PORT || 5000;
// // // // const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini:generateText';
// // // // const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// // // // app.use(cors());
// // // // app.use(fileUpload());
// // // // app.use(express.json());

// // // // app.post('/api/ats-check', async (req, res) => {
// // // //   try {
// // // //     const resumeFile = req.files?.resume;
// // // //     const jobDescription = req.body.jobDescription;

// // // //     if (!resumeFile || !jobDescription) {
// // // //       return res.status(400).json({ error: 'Resume and Job Description are required' });
// // // //     }

// // // //     const pdfData = await pdfParse(resumeFile.data);
// // // //     const resumeText = pdfData.text;

// // // //     const prompt = `Compare the following resume and job description to calculate an ATS compatibility score (0-100%) and provide feedback:\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

// // // //     const response = await axios.post(
// // // //       `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
// // // //       { prompt: { text: prompt } },
// // // //       { headers: { 'Content-Type': 'application/json' } }
// // // //     );

// // // //     const resultText = response.data.candidates[0].output;
// // // //     const scoreMatch = resultText.match(/Score: (\d+)%/);
// // // //     const score = scoreMatch ? parseInt(scoreMatch[1]) : 0;

// // // //     res.json({ score, message: resultText });
// // // //   } catch (error) {
// // // //     console.error('Error checking ATS score:', error);
// // // //     res.status(500).json({ error: 'Internal server error' });
// // // //   }
// // // // });

// // // // app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// // // // // To run:
// // // // // 1. npm init -y
// // // // // 2. npm install express express-fileupload pdf-parse axios cors dotenv
// // // // // 3. Create a .env file with GEMINI_API_KEY=your_api_key
// // // // // 4. node server.js


// // // const express = require('express');
// // // const fileUpload = require('express-fileupload');
// // // const pdfParse = require('pdf-parse');
// // // const axios = require('axios');
// // // const cors = require('cors');
// // // require('dotenv').config();

// // // const app = express();
// // // const PORT = process.env.PORT || 5000;
// // // const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
// // // const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// // // app.use(cors());
// // // app.use(fileUpload());
// // // app.use(express.json());

// // // app.post('/api/ats-check', async (req, res) => {
// // //   try {
// // //     const resumeFile = req.files?.resume;
// // //     const jobDescription = req.body.jobDescription;

// // //     if (!resumeFile || !jobDescription) {
// // //       return res.status(400).json({ error: 'Resume and Job Description are required' });
// // //     }

// // //     const pdfData = await pdfParse(resumeFile.data);
// // //     const resumeText = pdfData.text;

// // //     const prompt = `Compare the following resume and job description to calculate an ATS compatibility score (0-100%) and provide feedback:\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

// // //     const response = await axios.post(
// // //       `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
// // //       { prompt: { text: prompt } },
// // //       { headers: { 'Content-Type': 'application/json' } }
// // //     );

// // //     const resultText = response.data.candidates[0].output;
// // //     const scoreMatch = resultText.match(/Score: (\d+)%/);
// // //     const score = scoreMatch ? parseInt(scoreMatch[1]) : 0;

// // //     res.json({ score, message: resultText });
// // //   } catch (error) {
// // //     console.error('Error checking ATS score:', error);
// // //     res.status(500).json({ error: 'Internal server error' });
// // //   }
// // // });

// // // app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// // // // To run:
// // // // 1. npm init -y
// // // // 2. npm install express express-fileupload pdf-parse axios cors dotenv
// // // // 3. Create a .env file with GEMINI_API_KEY=your_api_key
// // // // 4. node server.js

// // const express = require('express');
// // const fileUpload = require('express-fileupload');
// // const pdfParse = require('pdf-parse');
// // const axios = require('axios');
// // const cors = require('cors');
// // require('dotenv').config();

// // const app = express();
// // const PORT = process.env.PORT || 5000;
// // const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
// // const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// // app.use(cors());
// // app.use(fileUpload());
// // app.use(express.json());

// // app.post('/api/ats-check', async (req, res) => {
// //   try {
// //     const resumeFile = req.files?.resume;
// //     const jobDescription = req.body.jobDescription;

// //     if (!resumeFile || !jobDescription) {
// //       return res.status(400).json({ error: 'Resume and Job Description are required' });
// //     }

// //     const pdfData = await pdfParse(resumeFile.data);
// //     const resumeText = pdfData.text;

// //     const prompt = `Compare the following resume and job description to calculate an ATS compatibility score (0-100%) and provide feedback:\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

// //     const response = await axios.post(
// //       `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
// //       {
// //         contents: [{ parts: [{ text: prompt }] }]
// //       },
// //       { headers: { 'Content-Type': 'application/json' } }
// //     );

// //     const resultText = response.data.candidates[0].content.parts[0].text;
// //     const scoreMatch = resultText.match(/Score: (\d+)%/);
// //     const score = scoreMatch ? parseInt(scoreMatch[1]) : 0;

// //     res.json({ score, message: resultText });
// //   } catch (error) {
// //     console.error('Error checking ATS score:', error.response?.data || error.message);
// //     res.status(500).json({ error: 'Internal server error' });
// //   }
// // });

// // app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// // // To run:
// // // 1. npm init -y
// // // 2. npm install express express-fileupload pdf-parse axios cors dotenv
// // // 3. Create a .env file with GEMINI_API_KEY=your_api_key
// // // 4. node server.js


// const express = require('express');
// const fileUpload = require('express-fileupload');
// const pdfParse = require('pdf-parse');
// const axios = require('axios');
// const cors = require('cors');
// require('dotenv').config();

// const app = express();
// const PORT = process.env.PORT || 5000;
// const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// app.use(cors());
// app.use(fileUpload());
// app.use(express.json());

// // Route to list available models
// app.get('/api/list-models', async (req, res) => {
//   try {
//     const response = await axios.get(
//       `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`
//     );
//     res.json(response.data);
//   } catch (error) {
//     console.error('Error listing models:', error.response?.data || error.message);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// });

// app.post('/api/ats-check', async (req, res) => {
//   try {
//     const resumeFile = req.files?.resume;
//     const jobDescription = req.body.jobDescription;

//     if (!resumeFile || !jobDescription) {
//       return res.status(400).json({ error: 'Resume and Job Description are required' });
//     }

//     const pdfData = await pdfParse(resumeFile.data);
//     const resumeText = pdfData.text;

//     const prompt = `Compare the following resume and job description to calculate an ATS compatibility score (0-100%) and provide feedback:\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

//     const response = await axios.post(
//       `${GEMINI_API_URL}/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         contents: [{ parts: [{ text: prompt }] }]
//       },
//       { headers: { 'Content-Type': 'application/json' } }
//     );

//     const resultText = response.data.candidates[0].content.parts[0].text;
//     const scoreMatch = resultText.match(/Score: (\d+)%/);
//     const score = scoreMatch ? parseInt(scoreMatch[1]) : 0;

//     res.json({ score, message: resultText });
//   } catch (error) {
//     console.error('Error checking ATS score:', error.response?.data || error.message);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// });

// app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// // To run:
// // 1. npm init -y
// // 2. npm install express express-fileupload pdf-parse axios cors dotenv
// // 3. Create a .env file with GEMINI_API_KEY=your_api_key
// // 4. node server.js?
// app.post('/api/ats-check', async (req, res) => {
//   try {
//     const resumeFile = req.files?.resume;
//     const jobDescription = req.body.jobDescription;

//     if (!resumeFile || !jobDescription) {
//       return res.status(400).json({ error: 'Resume and Job Description are required' });
//     }

//     // Extract text from the uploaded PDF resume
//     const pdfData = await pdfParse(resumeFile.data);
//     const resumeText = pdfData.text.trim();

//     // Construct prompt for Gemini API
//     const prompt = `Evaluate the compatibility of this resume with the job description and provide an ATS score (0-100%) with reasoning.\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

//     const response = await axios.post(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         contents: [{ parts: [{ text: prompt }] }]
//       },
//       { headers: { 'Content-Type': 'application/json' } }
//     );

//     console.log('Gemini API Response:', response.data);

//     const resultText = response.data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
//     console.log('Extracted Response:', resultText); // Debugging

    
    
//     // Extract ATS Score
//     const scoreMatch = resultText.match(/\b(\d{1,3})%\b/);
//     const score = scoreMatch ? parseInt(scoreMatch[1], 10) : null;

//     if (score === null) {
//       console.warn('No ATS score found in the response.');
//     }

//     res.json({
//       score: score ?? 0, // Default to 0 if parsing fails
//       message: resultText
//     });

//   } catch (error) {
//     console.error('Error checking ATS score:', error.response?.data || error.message);
//     res.status(500).json({ error: 'Internal server error' });
//   }





// const express = require('express');
// const fileUpload = require('express-fileupload');
// const pdfParse = require('pdf-parse');
// const axios = require('axios');
// const cors = require('cors');
// require('dotenv').config();

// const app = express();
// const PORT = process.env.PORT || 5000;
// const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models';
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// app.use(cors());
// app.use(fileUpload());
// app.use(express.json());

// // Route to list available models
// app.get('/api/list-models', async (req, res) => {
//   try {
//     const response = await axios.get(
//       `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`
//     );
//     res.json(response.data);
//   } catch (error) {
//     console.error('Error listing models:', error.response?.data || error.message);
//     res.status(500).json({ error: error.response?.data || 'Internal server error' });
//   }
// });

// app.post('/api/ats-check', async (req, res) => {
//   try {
//     const resumeFile = req.files?.resume;
//     const jobDescription = req.body.jobDescription;

//     if (!resumeFile || !jobDescription) {
//       return res.status(400).json({ error: 'Resume and Job Description are required' });
//     }

//     const pdfData = await pdfParse(resumeFile.data);
//     const resumeText = pdfData.text;

//     const prompt = `Evaluate the compatibility of this resume with the job description and provide an ATS score (0-100%) with reasoning.\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

//     const response = await axios.post(
//       `${GEMINI_API_URL}/gemini-1.5-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         contents: [{ parts: [{ text: prompt }] }]
//       },
//       { headers: { 'Content-Type': 'application/json' } }
//     );

//     const resultText = response.data.candidates?.[0]?.content?.parts?.[0]?.text || '';
//     const scoreMatch = resultText.match(/\b(\d{1,3})%\b/);
//     const score = scoreMatch ? parseInt(scoreMatch[1], 10) : 0;

//     res.json({ score, message: resultText });
//   } catch (error) {
//     console.error('Error checking ATS score:', error.response?.data || error.message);
//     res.status(500).json({ error: error.response?.data || 'Internal server error' });
//   }
// });

// app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// To run:
// 1. npm init -y
// 2. npm install express express-fileupload pdf-parse axios cors dotenv
// 3. Create a .env file with GEMINI_API_KEY=your_api_key
// 4. node server.js

// const express = require('express');
// const fileUpload = require('express-fileupload');
// const pdfParse = require('pdf-parse');
// const axios = require('axios');
// const cors = require('cors');
// require('dotenv').config();

// const app = express();
// const PORT = process.env.PORT || 5000;
// const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models';
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// app.use(cors());
// app.use(fileUpload());
// app.use(express.json());

// // Route to list available models
// app.get('/api/list-models', async (req, res) => {
//   try {
//     const response = await axios.get(
//       `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`
//     );
//     res.json(response.data);
//   } catch (error) {
//     console.error('Error listing models:', error.response?.data || error.message, error.config);
//     res.status(500).json({ error: error.response?.data || 'Internal server error' });
//   }
// });

// app.post('/api/ats-check', async (req, res) => {
//   try {
//     const resumeFile = req.files?.resume;
//     const jobDescription = req.body.jobDescription;

//     if (!resumeFile || !jobDescription) {
//       return res.status(400).json({ error: 'Resume and Job Description are required' });
//     }

//     const pdfData = await pdfParse(resumeFile.data);
//     const resumeText = pdfData.text;

//     const prompt = `Compare the following resume and job description to calculate an ATS compatibility score (0-100%) and provide feedback:\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

//     const response = await axios.post(
//       `${GEMINI_API_URL}/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         contents: [{ parts: [{ text: prompt }] }]
//       },
//       { headers: { 'Content-Type': 'application/json' } }
//     );

//     const resultText = response.data.candidates[0].content.parts[0].text;
//     const scoreMatch = resultText.match(/Score: (\d+)%/);
//     const score = scoreMatch ? parseInt(scoreMatch[1]) : 0;

//     res.json({ score, message: resultText });
//   } catch (error) {
//     console.error('Error checking ATS score:', error.response?.data || error.message);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// });

// app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// // To run:
// // 1. npm init -y
// // 2. npm install express express-fileupload pdf-parse axios cors dotenv
// // 3. Create a .env file with GEMINI_API_KEY=your_api_key
// // 4. node server.js




// const express = require('express');
// const mongoose = require('mongoose');
// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');
// const fileUpload = require('express-fileupload');
// const pdfParse = require('pdf-parse');
// const axios = require('axios');
// const cors = require('cors');
// require('dotenv').config();



// const app = express();
// let port = process.env.PORT || 5000;
// const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models';
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// app.use(cors());
// app.use(fileUpload());
// app.use(express.json());

// // MongoDB Connection
// mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.error(err));

// // Mongoose Schemas
// const UserSchema = new mongoose.Schema({
//   userId: { type: String, unique: true },
//   name: String,
//   email: { type: String, unique: true },
//   createdAt: { type: Date, default: Date.now }
// });

// const ResumeSchema = new mongoose.Schema({
//   userId: String,
//   fileName: String,
//   uploadDate: { type: Date, default: Date.now },
//   atsScore: { type: Number, min: 0, max: 100 },
//   parsedContent: String
// });

// const JobSchema = new mongoose.Schema({
//   jobTitle: String,
//   company: String,
//   requiredSkills: String
// });

// const AtsScanSchema = new mongoose.Schema({
//   resumeId: String,
//   jobId: String,
//   matchPercentage: { type: Number, min: 0, max: 100 },
//   parsedData: String
// });

// const User = mongoose.model('User', UserSchema);
// const Resume = mongoose.model('Resume', ResumeSchema);
// const Job = mongoose.model('Job', JobSchema);
// const AtsScan = mongoose.model('AtsScan', AtsScanSchema);

// // File Upload Setup
// const upload = multer({ dest: 'uploads/' });

// // Endpoint: Register/Login User from Clerk
// app.post('/api/auth', async (req, res) => {
//   const { userId, name, email } = req.body;
//   try {
//     let user = await User.findOne({ userId });
//     if (!user) {
//       user = await User.create({ userId, name, email });
//     }
//     res.status(200).json(user);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send('Error handling authentication');
//   }
// });

// // Route to list available models
// app.get('/api/list-models', async (req, res) => {
//   try {
//     const response = await axios.get(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`);
//     res.json(response.data);
//   } catch (error) {
//     console.error('Error listing models:', error.response?.data || error.message);
//     res.status(500).json({ error: error.response?.data || 'Internal server error' });
//   }
// });

// // Endpoint: Upload Resume and Get ATS Score
// app.post('/api/ats-check', async (req, res) => {
//   try {
//     const resumeFile = req.files?.resume;
//     const jobDescription = req.body.jobDescription;

//     if (!resumeFile || !jobDescription) {
//       return res.status(400).json({ error: 'Resume and Job Description are required' });
//     }

//     const pdfData = await pdfParse(resumeFile.data);
//     const resumeText = pdfData.text;

//     const prompt = `Evaluate the compatibility of this resume with the job description and provide an ATS score (0-100%) with reasoning.\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

//     const response = await axios.post(
//       `${GEMINI_API_URL}/gemini-1.5-pro:generateContent?key=${GEMINI_API_KEY}`,
//       { contents: [{ parts: [{ text: prompt }] }] },
//       { headers: { 'Content-Type': 'application/json' } }
//     );

//     if (!response.data || !response.data.candidates) {
//       console.error('Invalid response from Gemini API:', response.data);
//       return res.status(500).json({ error: 'Invalid response from Gemini API' });
//     }

//     const resultText = response.data.candidates[0]?.content?.parts
//       ?.map(part => part.text)
//       .join(' ') || '';

//     const scoreMatch = resultText.match(/ATS Score:\s*(\d{1,3})-?(\d{1,3})?%/i);
//     let score = 0;

//     if (scoreMatch) {
//       const lower = parseInt(scoreMatch[1], 10);
//       const upper = scoreMatch[2] ? parseInt(scoreMatch[2], 10) : lower;
//       score = Math.round((lower + upper) / 2);
//     }

//     return res.json({ score, message: resultText });
//   } catch (error) {
//     console.error('Error checking ATS score:', error.response?.data || error.message);
//     if (!res.headersSent) {
//       return res.status(500).json({ error: error.response?.data || 'Internal server error' });
//     }
//   }
// });

// const server = app.listen(port, () => console.log(`Server running on http://localhost:${port}`));

// server.on('error', (err) => {
//   if (err.code === 'EADDRINUSE') {
//     console.warn(`Port ${port} is in use, trying next port...`);
//     port += 1;
//     server.listen(port, () => console.log(`Server running on http://localhost:${port}`));
//   } else {
//     console.error('Server error:', err);
//   }
// });

// app.post('/api/job-recommendations', async (req, res) => {
//   const { score, jobDescription } = req.body;

//   if (!score || !jobDescription) {
//     return res.status(400).json({ error: 'Score and job description are required' });
//   }

//   // Mock response (replace with actual job fetching logic)
//   const recommendations = [
//     'Frontend Developer at Tcs',
//     'React Engineer at Inedge',
//     'Full Stack Developer at DevHub'
    
//   ];

//   res.json({ recommendations });
// });




// // Endpoint: Store ATS results and recommendations in MongoDB
// app.post('/api/store-results', async (req, res) => {
//   const { score, jobDescription, recommendations } = req.body;

//   if (score === undefined || !jobDescription || !recommendations) {
//     return res.status(400).json({ error: 'Score, job description, and recommendations are required' });
//   }

//   try {
//     const atsScan = new AtsScan({
//       resumeId: 'placeholder',  // Replace with actual resumeId if available
//       jobId: 'placeholder',     // Replace with actual jobId if available
//       matchPercentage: score,
//       parsedData: jobDescription,
//     });

//     await atsScan.save();
//     res.status(201).json({ message: 'Results stored successfully' });
//   } catch (error) {
//     console.error('Error storing results:', error);
//     res.status(500).json({ error: 'Failed to store results' });
//   }
// });


const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const fileUpload = require('express-fileupload');
const pdfParse = require('pdf-parse');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const { OpenAI } = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const app = express();
let port = process.env.PORT || 5000;

app.use(cors());
app.use(fileUpload());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error(err));

// Mongoose Schemas
const UserSchema = new mongoose.Schema({
  userId: { type: String, unique: true },
  name: String,
  email: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now }
});

const ResumeSchema = new mongoose.Schema({
  userId: String,
  fileName: String,
  uploadDate: { type: Date, default: Date.now },
  atsScore: { type: Number, min: 0, max: 100 },
  parsedContent: String
});

const JobSchema = new mongoose.Schema({
  jobTitle: String,
  company: String,
  requiredSkills: String
});

const AtsScanSchema = new mongoose.Schema({
  resumeId: String,
  jobId: String,
  matchPercentage: { type: Number, min: 0, max: 100 },
  parsedData: String
});

const User = mongoose.model('User', UserSchema);
const Resume = mongoose.model('Resume', ResumeSchema);
const Job = mongoose.model('Job', JobSchema);
const AtsScan = mongoose.model('AtsScan', AtsScanSchema);

// File Upload Setup
const upload = multer({ dest: 'uploads/' });

// ✅ Authentication endpoint
app.post('/api/auth', async (req, res) => {
  const { userId, name, email } = req.body;
  try {
    let user = await User.findOne({ userId });
    if (!user) {
      user = await User.create({ userId, name, email });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error handling authentication');
  }
});

// ✅ ATS Resume Check with OpenAI
app.post('/api/ats-check', async (req, res) => {
  try {
    const resumeFile = req.files?.resume;
    const jobDescription = req.body.jobDescription;

    if (!resumeFile || !jobDescription) {
      return res.status(400).json({ error: 'Resume and Job Description are required' });
    }

    // Extract text from PDF
    const pdfData = await pdfParse(resumeFile.data);
    const resumeText = pdfData.text;

    const prompt = `
    You are an ATS (Applicant Tracking System). 
    Compare the following resume against the job description.
    Provide:
    - ATS Score (0–100%)
    - Strengths
    - Weaknesses
    - Final reasoning
    
    Resume:
    ${resumeText}

    Job Description:
    ${jobDescription}
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // lightweight, fast model
      messages: [{ role: "user", content: prompt }],
    });

    const resultText = response.choices[0].message.content;

    // Try to extract score
    const scoreMatch = resultText.match(/(\d{1,3})%/);
    const score = scoreMatch ? Math.min(100, parseInt(scoreMatch[1])) : 0;

    return res.json({ score, message: resultText });
  } catch (error) {
    console.error('❌ Error checking ATS score:', error);
    res.status(500).json({ error: 'Failed to check ATS score' });
  }
});

// ✅ Job Recommendations (mock for now)
app.post('/api/job-recommendations', async (req, res) => {
  const { score, jobDescription } = req.body;

  if (!score || !jobDescription) {
    return res.status(400).json({ error: 'Score and job description are required' });
  }

  // Mock response (replace with real job fetching logic later)
  const recommendations = [
    'Frontend Developer at TCS',
    'React Engineer at InEdge',
    'Full Stack Developer at DevHub'
  ];

  res.json({ recommendations });
});

// ✅ Store ATS results in DB
app.post('/api/store-results', async (req, res) => {
  const { score, jobDescription, recommendations } = req.body;

  if (score === undefined || !jobDescription || !recommendations) {
    return res.status(400).json({ error: 'Score, job description, and recommendations are required' });
  }

  try {
    const atsScan = new AtsScan({
      resumeId: 'placeholder',  // Replace with actual resumeId
      jobId: 'placeholder',     // Replace with actual jobId
      matchPercentage: score,
      parsedData: jobDescription,
    });

    await atsScan.save();
    res.status(201).json({ message: '✅ Results stored successfully' });
  } catch (error) {
    console.error('❌ Error storing results:', error);
    res.status(500).json({ error: 'Failed to store results' });
  }
});

// ✅ Start server
const server = app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.warn(`⚠️ Port ${port} is in use, trying next port...`);
    port += 1;
    server.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
  } else {
    console.error('Server error:', err);
  }
});
