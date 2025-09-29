// // 'use client'


// import React, { useState } from 'react';
// import axios from 'axios';
// import pdf from 'pdf-parse';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent } from '@/components/ui/card';

// interface AtsResponse {
//   score: number;
//   message: string;
// }

// const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini:generateText';
// const GEMINI_API_KEY = 'AIzaSyDF7ISoEQhAWvcm4-COFoWakmsFmA3c2mw';

// const AtsChecker: React.FC = () => {
//   const [resume, setResume] = useState<File | null>(null);
//   const [jobDescription, setJobDescription] = useState('');
//   const [score, setScore] = useState<AtsResponse | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files) {
//       setResume(e.target.files[0]);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!resume || !jobDescription) {
//       setError('Please upload both resume and job description.');
//       return;
//     }

//     setLoading(true);
//     setError(null);
//     setScore(null);

//     try {
//       const arrayBuffer = await resume.arrayBuffer();
//       const pdfData = await pdf(Buffer.from(arrayBuffer));
//       const resumeText = pdfData.text;

//       const prompt = `Compare the following resume and job description to calculate an ATS compatibility score (0-100%) and provide feedback:\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

//       const response = await axios.post(
//         `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
//         { prompt: { text: prompt } },
//         { headers: { 'Content-Type': 'application/json' } }
//       );

//       const resultText = response.data.candidates[0].output;
//       const scoreMatch = resultText.match(/Score: (\d+)%/);
//       const score = scoreMatch ? parseInt(scoreMatch[1]) : 0;

//       setScore({ score, message: resultText });
//     } catch (err) {
//       setError('Failed to check ATS score. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6 max-w-lg mx-auto">
//       <Card>
//         <CardContent>
//           <h1 className="text-xl font-bold mb-4">Resume ATS Score Checker</h1>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium">Upload Resume (PDF)</label>
//               <input type="file" accept=".pdf" onChange={handleFileChange} required />
//             </div>
//             <div>
//               <label className="block text-sm font-medium">Job Description</label>
//               <textarea
//                 value={jobDescription}
//                 onChange={(e) => setJobDescription(e.target.value)}
//                 rows={4}
//                 className="w-full border p-2 rounded"
//                 required
//               />
//             </div>
//             <Button type="submit" disabled={loading}>Check ATS Score</Button>
//           </form>
//           {loading && <p className="mt-4 text-sm">Checking...</p>}
//           {error && <p className="mt-4 text-red-500 text-sm">{error}</p>}
//           {score && (
//             <div className="mt-4">
//               <p className="text-lg font-bold">Score: {score.score}%</p>
//               <p className="text-sm">{score.message}</p>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default AtsChecker;

// // import { useState } from 'react'
// // import { Button } from '@/components/ui/button'
// // import { Textarea } from '@/components/ui/textarea'
// // import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// // import { Input } from '@/components/ui/input'
// // import { Label } from '@/components/ui/label'
// // import { Progress } from '@/components/ui/progress'
// // import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// // import { AlertCircle } from 'lucide-react'

// // export default function ATSCheckerPage() {
// //   const [resumeText, setResumeText] = useState('')
// //   const [file, setFile] = useState<File | null>(null)
// //   const [result, setResult] = useState<{ score: number; suggestions: string[]; error?: string } | null>(null)
// //   const [isLoading, setIsLoading] = useState(false)

// //   const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
// //     if (e.target.files) {
// //       const file = e.target.files[0]
// //       setFile(file)
      
// //       if (file.type === 'application/pdf') {
// //         setResumeText("PDF content would be extracted here")
// //       } else if (file.type.startsWith('image/')) {
// //         setResumeText("Image content would be extracted via OCR here")
// //       } else {
// //         const text = await file.text()
// //         setResumeText(text)
// //       }
// //     }
// //   }

// //   const handleCheck = async () => {
// //     setIsLoading(true)
// //     try {
// //       const response = await fetch('http://localhost:5000/api/analyze-resume', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({ resumeText }),
// //       })

// //       if (!response.ok) {
// //         throw new Error(`HTTP error! status: ${response.status}`)
// //       }

// //       const data = await response.json()

// //       if (data.error) {
// //         throw new Error(data.error)
// //       }

// //       setResult(data)
// //     } catch (error) {
// //       console.error('Error analyzing resume:', error)
// //       setResult({ 
// //         score: 0, 
// //         suggestions: ['An error occurred while analyzing the resume. Please try again.'],
// //         error: error instanceof Error ? error.message : 'Unknown error'
// //       })
// //     } finally {
// //       setIsLoading(false)
// //     }
// //   }
  

// //   return (
// //     <div className="container mx-auto py-8">
// //       <h1 className="mb-6 text-3xl font-bold">ATS Resume Checker</h1>
// //       <Card>
// //         <CardHeader>
// //           <CardTitle>Upload your resume or paste the text</CardTitle>
// //         </CardHeader>
// //         <CardContent className="space-y-4">
// //           <div className="space-y-2">
// //             <Label htmlFor="resume-upload">Upload Resume (PDF, Image, or Text file)</Label>
// //             <Input
// //               id="resume-upload"
// //               type="file"
// //               accept=".pdf,.jpg,.jpeg,.png,.txt"
// //               onChange={handleFileChange}
// //             />
// //           </div>
// //           <div className="space-y-2">
// //             <Label htmlFor="resume-text">Or paste your resume text here</Label>
// //             <Textarea
// //               id="resume-text"
// //               value={resumeText}
// //               onChange={(e) => setResumeText(e.target.value)}
// //               placeholder="Paste the text content of your resume here..."
// //               rows={10}
// //             />
// //           </div>
// //           <Button onClick={handleCheck} disabled={isLoading || !resumeText}>
// //             {isLoading ? 'Analyzing...' : 'Check Resume'}
// //           </Button>
// //         </CardContent>
// //       </Card>
// //       {result && (
// //         <Card className="mt-8">
// //           <CardHeader>
// //             <CardTitle>ATS Check Results</CardTitle>
// //           </CardHeader>
// //           <CardContent className="space-y-4">
// //             {result.error ? (
// //               <Alert variant="destructive">
// //                 <AlertCircle className="h-4 w-4" />
// //                 <AlertTitle>Error</AlertTitle>
// //                 <AlertDescription>{result.error}</AlertDescription>
// //               </Alert>
// //             ) : (
// //               <>
// //                 <div>
// //                   <h3 className="text-lg font-semibold mb-2">ATS Compatibility Score</h3>
// //                   <Progress value={result.score} className="w-full" />
// //                   <p className="text-sm text-muted-foreground mt-1">{result.score}/100</p>
// //                 </div>
// //                 <div>
// //                   <h3 className="text-lg font-semibold mb-2">Improvement Suggestions</h3>
// //                   <ul className="list-disc pl-5 space-y-1">
// //                     {result.suggestions.map((suggestion, index) => (
// //                       <li key={index}>{suggestion}</li>
// //                     ))}
// //                   </ul>
// //                 </div>
// //               </>
// //             )}
// //           </CardContent>
// //         </Card>
// //       )}
// //     </div>
// //   )
// // }

// import React, { useState } from 'react';
// import axios from 'axios';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent } from '@/components/ui/card';


// interface AtsResponse {
//   score: number;
//   message: string;
// }

// const AtsChecker: React.FC = () => {
//   const [resume, setResume] = useState<File | null>(null);
//   const [jobDescription, setJobDescription] = useState('');
//   const [score, setScore] = useState<AtsResponse | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files) {
//       setResume(e.target.files[0]);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!resume || !jobDescription) {
//       setError('Please upload both resume and job description.');
//       return;
//     }

//     setLoading(true);
//     setError(null);
//     setScore(null);

//     try {
//       const formData = new FormData();
//       formData.append('resume', resume);
//       formData.append('jobDescription', jobDescription);

//       const response = await axios.post('http://localhost:5000/api/ats-check', formData);
//       setScore(response.data);
//     } catch (err) {
//       setError('Failed to check ATS score. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-10 max-w-lg mx-auto">
//       <Card>
//         <CardContent>
//           <h1 className="text-xl font-bold mb-4">Resume ATS Score Checker</h1>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium">Upload Resume (PDF)</label>
//               <input type="file" accept=".pdf" onChange={handleFileChange} required />
//             </div>
//             <div>
//               <label className="block text-sm font-medium">Job Description</label>
//               <textarea
//                 value={jobDescription}
//                 onChange={(e) => setJobDescription(e.target.value)}
//                 rows={4}
//                 className="w-full border p-2 rounded"
//                 required
//               />
//             </div>
//             <Button type="submit" disabled={loading}>Check ATS Score</Button>
//           </form>
//           {loading && <p className="mt-4 text-sm">Checking...</p>}
//           {error && <p className="mt-4 text-red-500 text-sm">{error}</p>}
//           {score && (
//             <div className="mt-4">
//               <p className="text-lg font-bold">Score: {score.score}%</p>
//               <p className="text-sm">{score.message}</p>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default AtsChecker;



// import React, { useState } from 'react';
// import axios from 'axios';

// const AtsChecker = () => {
//   const [resume, setResume] = useState(null);
//   const [jobDescription, setJobDescription] = useState('');
//   const [score, setScore] = useState(null);
//   const [message, setMessage] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (e) => setResume(e.target.files[0]);
//   const handleDescriptionChange = (e) => setJobDescription(e.target.value);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!resume || !jobDescription) return alert('Please upload a resume and enter a job description.');

//     setLoading(true);
//     const formData = new FormData();
//     formData.append('resume', resume);
//     formData.append('jobDescription', jobDescription);

//     try {
//       const res = await axios.post('http://localhost:5000/api/ats-check', formData);
//       setScore(res.data.score);
//       setMessage(res.data.message);
//     } catch (error) {
//       alert('Error checking ATS score. Please try again.');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white shadow-xl rounded-2xl p-8 max-w-lg w-full">
//         <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">ATS Score Checker</h1>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input 
//             type="file" 
//             accept="application/pdf" 
//             onChange={handleFileChange} 
//             className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
//             required 
//           />
//           <textarea 
//             value={jobDescription} 
//             onChange={handleDescriptionChange} 
//             placeholder="Paste Job Description here..." 
//             className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 h-40" 
//             required
//           />
//           <button 
//             type="submit" 
//             className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300" 
//             disabled={loading}
//           >
//             {loading ? 'Checking...' : 'Check Score'}
//           </button>
//         </form>

//         {score !== null && (
//           <div className="mt-6 p-4 bg-green-100 border-l-4 border-green-500 rounded-lg">
//             <h2 className="text-xl font-semibold text-green-700">ATS Score: {score}%</h2>
//             <p className="text-gray-700 mt-2">{message}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AtsChecker;

// import React, { useState } from 'react';
// import axios from 'axios';

// const AtsChecker = () => {
//   const [resume, setResume] = useState(null);
//   const [jobDescription, setJobDescription] = useState('');
//   const [score, setScore] = useState(null);
//   const [message, setMessage] = useState('');
//   const [jobRecommendations, setJobRecommendations] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (e) => setResume(e.target.files[0]);
//   const handleDescriptionChange = (e) => setJobDescription(e.target.value);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!resume || !jobDescription) return alert('Please upload a resume and enter a job description.');

//     setLoading(true);
//     const formData = new FormData();
//     formData.append('resume', resume);
//     formData.append('jobDescription', jobDescription);

//     try {
//       const res = await axios.post('http://localhost:5000/api/ats-check', formData);
//       setScore(res.data.score);
//       setMessage(res.data.message);
//       setJobRecommendations(res.data.recommendations || []);
//     } catch (error) {
//       alert('Error checking ATS score. Please try again.');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white shadow-xl rounded-2xl p-8 max-w-lg w-full">
//         <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">ATS Score Checker</h1>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input 
//             type="file" 
//             accept="application/pdf" 
//             onChange={handleFileChange} 
//             className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
//             required 
//           />
//           <textarea 
//             value={jobDescription} 
//             onChange={handleDescriptionChange} 
//             placeholder="Paste Job Description here..." 
//             className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 h-40" 
//             required
//           />
//           <button 
//             type="submit" 
//             className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300" 
//             disabled={loading}
//           >
//             {loading ? 'Checking...' : 'Check Score'}
//           </button>
//         </form>

//         {score !== null && score !== undefined &&(
//           <div className="mt-6 p-4 bg-green-100 border-l-4 border-green-500 rounded-lg">
//             <h2 className="text-xl font-semibold text-green-700">ATS Score:{score}</h2>
//             <p className="text-gray-700 mt-2">{message}</p>
//           </div>
//         )}

//         {jobRecommendations.length > 0 && (
//           <div className="mt-6 p-4 bg-blue-100 border-l-4 border-blue-500 rounded-lg">
//             <h3 className="text-lg font-semibold text-blue-700">Recommended Jobs:</h3>
//             <ul className="list-disc list-inside text-gray-700 mt-2">
//               {jobRecommendations.map((job, index) => (
//                 <li key={index}>{job}</li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AtsChecker;



// import React, { useState } from 'react';
// import axios from 'axios';
// import { Info } from 'lucide-react';

// const AtsChecker = () => {
//   const [resume, setResume] = useState(null);
//   const [jobDescription, setJobDescription] = useState('');
//   const [score, setScore] = useState(null);
//   const [message, setMessage] = useState('');
//   const [jobRecommendations, setJobRecommendations] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (e) => setResume(e.target.files[0]);
//   const handleDescriptionChange = (e) => setJobDescription(e.target.value);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!resume || !jobDescription) return alert('Please upload a resume and enter a job description.');

//     setLoading(true);
//     const formData = new FormData();
//     formData.append('resume', resume);
//     formData.append('jobDescription', jobDescription);

//     try {
//       const res = await axios.post('http://localhost:5000/api/ats-check', formData);
//       setScore(res.data.score);
//       setMessage(res.data.message);
//       setJobRecommendations(res.data.recommendations || []);
//     } catch (error) {
//       alert('Error checking ATS score. Please try again.');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white shadow-xl rounded-2xl p-8 max-w-lg w-full">
//         <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-6">ATS Score Checker</h1>
//         <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg shadow-md transition-transform transform hover:scale-105 duration-300">
//           <h2 className="text-2xl font-bold text-blue-800 flex items-center">
//             <Info className="w-6 h-6 mr-2" /> How Smart ATS Works 
//           </h2>
//           <p className="text-gray-700 mt-2 text-sm">
//             Smart Ats analyzes your resume against the job description, evaluating factors like keyword alignment, experience relevance, and skill match. It generates an ATS score, offers personalized feedback, and recommends jobs tailored to your profile.
//           </p>
//         </div>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input 
//             type="file" 
//             accept="application/pdf" 
//             onChange={handleFileChange} 
//             className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
//             required 
//           />
//           <textarea 
//             value={jobDescription} 
//             onChange={handleDescriptionChange} 
//             placeholder="Paste Job Description here..." 
//             className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 h-40" 
//             required
//           />
//           <button 
//             type="submit" 
//             className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300" 
//             disabled={loading}
//           >
//             {loading ? 'Checking...' : 'Check Score'}
//           </button>
//         </form>

//         {score !== null && score !== undefined &&(
//           <div className="mt-6 p-4 bg-green-100 border-l-4 border-green-500 rounded-lg">
//             <h2 className="text-2xl font-bold text-green-700">ATS Score: <span className="text-red-600">{score}</span></h2>
//             <div className="mt-4 p-4 bg-white border border-gray-300 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out space-y-4">
//               {message.split('\n').map((line, index) => (
//                 <p key={index} className={
//                   line.startsWith('**')
//                     ? 'text-lg font-semibold text-blue-700 mt-2'
//                     : line.startsWith('*')
//                     ? 'text-sm text-gray-700 pl-4 border-l-2 border-blue-500 ml-2'
//                     : 'text-sm text-gray-700'
//                 }>
//                   {line.replace(/\*\*/g, '')}
//                 </p>
//               ))}
//             </div>
//           </div>
//         )}

//         {jobRecommendations.length > 0 && (
//           <div className="mt-6 p-4 bg-blue-100 border-l-4 border-blue-500 rounded-lg">
//             <h3 className="text-2xl font-bold text-blue-700">Recommended Jobs:</h3>
//             <ul className="list-disc list-inside text-gray-700 mt-2">
//               {jobRecommendations.map((job, index) => (
//                 <li key={index}>{job}</li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AtsChecker;


// 

// import React, { useState } from 'react';
// import axios from 'axios';
// import { Info } from 'lucide-react';
// import { motion } from 'framer-motion';

// const AtsChecker = () => {
//   const [resume, setResume] = useState(null);
//   const [jobDescription, setJobDescription] = useState('');
//   const [score, setScore] = useState(null);
//   const [message, setMessage] = useState('');
//   const [jobRecommendations, setJobRecommendations] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (e) => setResume(e.target.files[0]);
//   const handleDescriptionChange = (e) => setJobDescription(e.target.value);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!resume || !jobDescription) return alert('Please upload a resume and enter a job description.');

//     setLoading(true);
//     const formData = new FormData();
//     formData.append('resume', resume);
//     formData.append('jobDescription', jobDescription);

//     try {
//       const res = await axios.post('http://localhost:5000/api/ats-check', formData);
//       setScore(res.data.score);
//       setMessage(res.data.message);
//       setJobRecommendations(res.data.recommendations || []);
//     } catch (error) {
//       alert('Error checking ATS score. Please try again.');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <motion.div 
//         initial={{ opacity: 0, scale: 0.9 }} 
//         animate={{ opacity: 1, scale: 1 }} 
//         transition={{ duration: 0.5 }}
//         className="bg-white shadow-xl rounded-2xl p-8 max-w-lg w-full">
//         <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-6">ATS Score Checker</h1>
//         <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg shadow-md transition-transform transform hover:scale-105 duration-300">
//           <h2 className="text-2xl font-bold text-blue-800 flex items-center">
//             <Info className="w-6 h-6 mr-2" /> How Smart ATS Works 
//           </h2>
//           <p className="text-gray-700 mt-2 text-sm">
//             Smart Ats analyzes your resume against the job description, evaluating factors like keyword alignment, experience relevance, and skill match. It generates an ATS score, offers personalized feedback, and recommends jobs tailored to your profile.
//           </p>
//         </div>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input 
//             type="file" 
//             accept="application/pdf" 
//             onChange={handleFileChange} 
//             className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
//             required 
//           />
//           <textarea 
//             value={jobDescription} 
//             onChange={handleDescriptionChange} 
//             placeholder="Paste Job Description here..." 
//             className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 h-40" 
//             required
//           />
//           <motion.button 
//             type="submit" 
//             className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 flex items-center justify-center" 
//             disabled={loading}
//             whileTap={{ scale: 0.95 }}
//             whileHover={{ scale: 1.05 }}
//           >
//             {loading ? (
//               <motion.div 
//                 animate={{ rotate: 360 }} 
//                 transition={{ repeat: Infinity, duration: 1 }}
//                 className="border-2 border-white border-t-transparent rounded-full w-5 h-5 mr-2"
//               />
//             ) : 'Check Score'}
//           </motion.button>
//         </form>

//         {score !== null && score !== undefined &&(
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }} 
//             animate={{ opacity: 1, y: 0 }} 
//             transition={{ duration: 0.5 }}
//             className="mt-6 p-4 bg-green-100 border-l-4 border-green-500 rounded-lg">
//             <h2 className="text-2xl font-bold text-green-700">ATS Score: <span className="text-red-600">{score}</span></h2>
//             <div className="mt-4 p-4 bg-white border border-gray-300 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out space-y-4">
//               {message.split('\n').map((line, index) => (
//                 <p key={index} className={
//                   line.startsWith('**')
//                     ? 'text-lg font-semibold text-blue-700 mt-2'
//                     : line.startsWith('*')
//                     ? 'text-sm text-gray-700 pl-4 border-l-2 border-blue-500 ml-2'
//                     : 'text-sm text-gray-700'
//                 }>
//                   {line.replace(/\*\*/g, '')}
//                 </p>
//               ))}
//             </div>
//           </motion.div>
//         )}

//         {jobRecommendations.length > 0 && (
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }} 
//             animate={{ opacity: 1, y: 0 }} 
//             transition={{ duration: 0.5, delay: 0.2 }}
//             className="mt-6 p-4 bg-blue-100 border-l-4 border-blue-500 rounded-lg">
//             <h3 className="text-2xl font-bold text-blue-700">Recommended Jobs:</h3>
//             <ul className="list-disc list-inside text-gray-700 mt-2">
//               {jobRecommendations.map((job, index) => (
//                 <li key={index}>{job}</li>
//               ))}
//             </ul>
//           </motion.div>
//         )}
//       </motion.div>
//     </div>
//   );
// };

// export default AtsChecker;


// import React, { useState } from 'react';
// import axios from 'axios';
// import { Info } from 'lucide-react';
// import { motion } from 'framer-motion';

// const AtsChecker = () => {
//   const [resume, setResume] = useState(null);
//   const [jobDescription, setJobDescription] = useState('');
//   const [score, setScore] = useState(null);
//   const [message, setMessage] = useState('');
//   const [jobRecommendations, setJobRecommendations] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (e) => setResume(e.target.files[0]);
//   const handleDescriptionChange = (e) => setJobDescription(e.target.value);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!resume || !jobDescription) return alert('Please upload a resume and enter a job description.');

//     setLoading(true);
//     const formData = new FormData();
//     formData.append('resume', resume);
//     formData.append('jobDescription', jobDescription);

//     try {
//       const res = await axios.post('http://localhost:5000/api/ats-check', formData);
//       setScore(res.data.score);
//       setMessage(res.data.message);
//       setJobRecommendations(res.data.recommendations || []);
//     } catch (error) {
//       alert('Error checking ATS score. Please try again.');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <motion.div 
//         initial={{ opacity: 0, scale: 0.9 }} 
//         animate={{ opacity: 1, scale: 1 }} 
//         transition={{ duration: 0.5 }}
//         className="bg-white shadow-xl rounded-2xl p-8 max-w-lg w-full">
//         <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-6">ATS Score Checker</h1>
//         <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg shadow-md transition-transform transform hover:scale-105 duration-300">
//           <h2 className="text-2xl font-bold text-blue-800 flex items-center">
//             <Info className="w-6 h-6 mr-2" /> How Smart ATS Works 
//           </h2>
//           <p className="text-gray-700 mt-2 text-sm">
//             Smart Ats analyzes your resume against the job description, evaluating factors like keyword alignment, experience relevance, and skill match. It generates an ATS score, offers personalized feedback, and recommends jobs tailored to your profile.
//           </p>
//         </div>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input 
//             type="file" 
//             accept="application/pdf" 
//             onChange={handleFileChange} 
//             className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
//             required 
//           />
//           <textarea 
//             value={jobDescription} 
//             onChange={handleDescriptionChange} 
//             placeholder="Paste Job Description here..." 
//             className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 h-40" 
//             required
//           />
//           <motion.button 
//             type="submit" 
//             className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 flex items-center justify-center" 
//             disabled={loading}
//             whileTap={{ scale: 0.95 }}
//             whileHover={{ scale: 1.05 }}
//           >
//             {loading ? (
//               <motion.div 
//                 animate={{ rotate: 360 }} 
//                 transition={{ repeat: Infinity, duration: 1 }}
//                 className="border-2 border-white border-t-transparent rounded-full w-5 h-5 mr-2"
//               />
//             ) : 'Check Score'}
//           </motion.button>
//         </form>

//         {score !== null && score !== undefined && (
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }} 
//             animate={{ opacity: 1, y: 0 }} 
//             transition={{ duration: 0.5 }}
//             className="mt-6 p-4 bg-green-100 border-l-4 border-green-500 rounded-lg">
//             <motion.h2
//               initial={{ scale: 0.8, opacity: 0 }}
//               animate={{ scale: 1.2, opacity: 1 }}
//               transition={{ type: 'spring', stiffness: 100 }}
//               className="text-5xl font-extrabold text-center text-purple-700 drop-shadow-lg mb-4 animate-pulse"
//             >
//               ATS Score: {score}
//             </motion.h2>
//             <div className="mt-4 p-4 bg-white border border-gray-300 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out space-y-4">
//               {message.split('\n').map((line, index) => (
//                 <p key={index} className={
//                   line.startsWith('**')
//                     ? 'text-lg font-semibold text-blue-700 mt-2'
//                     : line.startsWith('*')
//                     ? 'text-sm text-gray-700 pl-4 border-l-2 border-blue-500 ml-2'
//                     : 'text-sm text-gray-700'
//                 }>
//                   {line.replace(/\*\*/g, '')}
//                 </p>
//               ))}
//             </div>
//           </motion.div>
//         )}

//         {jobRecommendations.length > 0 && (
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }} 
//             animate={{ opacity: 1, y: 0 }} 
//             transition={{ duration: 0.5, delay: 0.2 }}
//             className="mt-6 p-4 bg-blue-100 border-l-4 border-blue-500 rounded-lg">
//             <h3 className="text-2xl font-bold text-blue-700">Recommended Jobs:</h3>
//             <ul className="list-disc list-inside text-gray-700 mt-2">
//               {jobRecommendations.map((job, index) => (
//                 <li key={index}>{job}</li>
//               ))}
//             </ul>
//           </motion.div>
//         )}
//       </motion.div>
//     </div>
//   );
// };

// export default AtsChecker;



import React, { useState } from 'react';
import axios from 'axios';
import { Info } from 'lucide-react';
import { motion } from 'framer-motion';

const AtsChecker = () => {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [score, setScore] = useState(null);
  const [message, setMessage] = useState('');
  const [jobRecommendations, setJobRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingJobs, setFetchingJobs] = useState(false);

  const handleFileChange = (e) => setResume(e.target.files[0]);
  const handleDescriptionChange = (e) => setJobDescription(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resume || !jobDescription) return alert('Please upload a resume and enter a job description.');

    setLoading(true);
    const formData = new FormData();
    formData.append('resume', resume);
    formData.append('jobDescription', jobDescription);

    try {
      const res = await axios.post('http://localhost:5000/api/ats-check', formData);
      setScore(res.data.score);
      setMessage(res.data.message);
      setJobRecommendations(res.data.recommendations || []);
    } catch (error) {
      alert('Error checking ATS score. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchJobRecommendations = async () => {
    if (!score || !jobDescription) return;
    setFetchingJobs(true);

    try {
      const res = await axios.post('http://localhost:5000/api/job-recommendations', {
        score,
        jobDescription
      });
      setJobRecommendations(res.data.recommendations || []);
    } catch (error) {
      alert('Error fetching job recommendations. Please try again.');
      console.error(error);
    } finally {
      setFetchingJobs(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 0.5 }}
        className="bg-white shadow-xl rounded-2xl p-8 max-w-lg w-full">
        <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-6">ATS Score Checker</h1>
        <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg shadow-md transition-transform transform hover:scale-105 duration-300">
          <h2 className="text-2xl font-bold text-blue-800 flex items-center">
            <Info className="w-6 h-6 mr-2" /> How Smart ATS Works 
          </h2>
          <p className="text-gray-700 mt-2 text-sm">
            Smart Ats analyzes your resume against the job description, evaluating factors like keyword alignment, experience relevance, and skill match. It generates an ATS score, offers personalized feedback, and recommends jobs tailored to your profile.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="file" 
            accept="application/pdf" 
            onChange={handleFileChange} 
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
            required 
          />
          <textarea 
            value={jobDescription} 
            onChange={handleDescriptionChange} 
            placeholder="Paste Job Description here..." 
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 h-40" 
            required
          />
          <motion.button 
            type="submit" 
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 flex items-center justify-center" 
            disabled={loading}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
          >
            {loading ? (
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ repeat: Infinity, duration: 1 }}
                className="border-2 border-white border-t-transparent rounded-full w-5 h-5 mr-2"
              />
            ) : 'Check Score'}
          </motion.button>
        </form>

        {score !== null && score !== undefined && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="mt-6 p-4 bg-green-100 border-l-4 border-green-500 rounded-lg">
            <motion.h2
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 100 }}
              className="text-5xl font-extrabold text-center text-purple-700 drop-shadow-lg mb-4 animate-pulse"
            >
              ATS Score: {score}
            </motion.h2>
            
            <div className="mt-4 p-4 bg-white border border-gray-300 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out space-y-4">
              {message.split('\n').map((line, index) => (
                <p key={index} className={
                  line.startsWith('**')
                    ? 'text-lg font-semibold text-blue-700 mt-2'
                    : line.startsWith('*')
                    ? 'text-sm text-gray-700 pl-4 border-l-2 border-blue-500 ml-2'
                    : 'text-sm text-gray-700'
                }>
                  {line.replace(/\*\*/g, '')}
                </p>
              ))}
              <button 
              onClick={fetchJobRecommendations} 
              className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition duration-300 mt-4"
              disabled={fetchingJobs}
            >
              {fetchingJobs ? 'Fetching Jobs...' : 'View Recommended Jobs'}
            </button>
            </div>
            {jobRecommendations.length > 0 && (
              <div className="mt-6 p-4 bg-blue-100 border-l-4 border-blue-500 rounded-lg">
                <h3 className="text-2xl font-bold text-blue-700">Recommended Jobs:</h3>
                <ul className="list-disc list-inside text-gray-700 mt-2">
                  {jobRecommendations.map((job, index) => (
                    <li key={index}>{job}</li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default AtsChecker;
