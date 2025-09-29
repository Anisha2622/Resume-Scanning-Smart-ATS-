import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Define the result type
interface ATSResult {
  _id: string;
  score: number;
  keywordsMatched: number;
  totalKeywords: number;
  date: string;
}

const AtsChecker: React.FC = () => {
  const [results, setResults] = useState<ATSResult[]>([]);

  // Fetch past results on component mount
  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await axios.get<ATSResult[]>('http://localhost:5000/results');
        setResults(response.data);
      } catch (error) {
        console.error('Error fetching results:', error);
      }
    };
    fetchResults();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Past Results</h1>

      {results.length > 0 ? (
        <table className="min-w-full bg-white border">
          <thead>
            <tr className="bg-gray-200">
              <th className="py-2 px-4 border">Score</th>
              <th className="py-2 px-4 border">Keywords Matched</th>
              <th className="py-2 px-4 border">Total Keywords</th>
              <th className="py-2 px-4 border">Date</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result._id} className="text-center">
                <td className="py-2 px-4 border">{result.score}%</td>
                <td className="py-2 px-4 border">{result.keywordsMatched}</td>
                <td className="py-2 px-4 border">{result.totalKeywords}</td>
                <td className="py-2 px-4 border">{new Date(result.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500">No past results found.</p>
      )}
    </div>
  );
};

export default AtsChecker;
