import Navbar from '../components/Navbar';
import mpscPrelims2025 from '../data/previous-papers/mpsc/prelims-2025';
import mpscGroupBPrelims2025 from '../data/previous-papers/mpsc/group-b-prelims-2025';
import sscCGL2023 from '../data/previous-papers/ssc/cgl-2023';

export default function TestPaper() {
  console.log('MPSC Prelims 2025:', mpscPrelims2025);
  console.log('MPSC Group-B 2025:', mpscGroupBPrelims2025);
  console.log('SSC Questions:', sscCGL2023);
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Test Paper Data</h1>
        
        <div className="bg-white p-4 rounded shadow mb-4">
          <h2 className="font-bold">MPSC Prelims 2025</h2>
          <p>Questions: {mpscPrelims2025?.questions?.length || 0}</p>
          <pre className="text-xs bg-gray-100 p-2 mt-2 overflow-auto max-h-40">
            {JSON.stringify(mpscPrelims2025?.questions?.[0], null, 2)}
          </pre>
        </div>

        <div className="bg-white p-4 rounded shadow mb-4">
          <h2 className="font-bold">MPSC Group-B Prelims 2025</h2>
          <p>Questions: {mpscGroupBPrelims2025?.questions?.length || 0}</p>
          <pre className="text-xs bg-gray-100 p-2 mt-2 overflow-auto max-h-40">
            {JSON.stringify(mpscGroupBPrelims2025?.questions?.[0], null, 2)}
          </pre>
        </div>
        
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold">SSC CGL 2023</h2>
          <p>Questions: {sscCGL2023?.length || 0}</p>
          <pre className="text-xs bg-gray-100 p-2 mt-2 overflow-auto max-h-40">
            {JSON.stringify(sscCGL2023[0], null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
