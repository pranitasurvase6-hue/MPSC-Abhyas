import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function TestPaper() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Previous Papers</h1>
        <p className="text-gray-600 mb-6">Select a paper from the Previous Papers section.</p>
        <button
          onClick={() => navigate('/')}
          className="bg-[#1f2f4a] text-white px-6 py-2 rounded-lg hover:bg-[#2a3f5f]"
        >
          Go Home
        </button>
      </div>
    </div>
  );
}
