import { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import axios from 'axios';

export default function TopColleges() {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [topTS, setTopTS] = useState<any[]>([]);
  const [topAP, setTopAP] = useState<any[]>([]);

  useEffect(() => {
    const fetchTopColleges = async () => {
      try {
        const isDev = window.location.port === '5173';
        const apiUrl = isDev ? 'http://localhost:5000' : window.location.origin;
        const response = await axios.get(`${apiUrl}/api/top-colleges`);
        setTopTS(response.data.data.ts);
        setTopAP(response.data.data.ap);
      } catch (error: any) {
        console.error("Failed to fetch top colleges:", error);
        setErrorMsg(error.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    };

    fetchTopColleges();
  }, []);

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col">
      <Navbar />
      <main className="flex-1 container py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">
            Top 10 Engineering Colleges
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The absolute best institutions in Telangana and Andhra Pradesh based on placement packages, NIRF rankings, and NAAC grades.
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center p-20">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-lg text-muted-foreground">Loading top colleges...</p>
          </div>
        ) : errorMsg ? (
          <div className="bg-red-50 text-red-500 p-8 rounded-lg border border-red-200 text-center">
            <h3 className="font-bold text-xl mb-2">Error Loading Colleges</h3>
            <p>{errorMsg}</p>
            <p className="mt-4 text-sm text-black">Please ensure the backend database is properly seeded.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Telangana Top 10 */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-700">TS</div>
                <h2 className="text-3xl font-bold">Top 10 in Telangana</h2>
              </div>
              <div className="space-y-4">
                {topTS.map((college, idx) => (
                  <Card key={college.id} className="overflow-hidden hover:shadow-md transition-shadow relative">
                    <div className="absolute top-0 left-0 bottom-0 w-12 bg-primary/10 flex items-center justify-center border-r">
                      <span className="text-2xl font-black text-primary/40">#{idx + 1}</span>
                    </div>
                    <div className="pl-16 p-6">
                      <h3 className="text-xl font-bold text-primary mb-1">{college.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{college.location}, {college.city}</p>
                      
                      <div className="flex flex-wrap gap-2 text-xs font-medium">
                        {college.naacGrade && college.naacGrade !== 'Unaccredited' && (
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-md">NAAC {college.naacGrade}</span>
                        )}
                        {college.nirfRank > 0 && (
                          <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-md">NIRF Rank {college.nirfRank}</span>
                        )}
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md">{college.type}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Andhra Pradesh Top 10 */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center font-bold text-orange-700">AP</div>
                <h2 className="text-3xl font-bold">Top 10 in Andhra Pradesh</h2>
              </div>
              <div className="space-y-4">
                {topAP.map((college, idx) => (
                  <Card key={college.id} className="overflow-hidden hover:shadow-md transition-shadow relative">
                    <div className="absolute top-0 left-0 bottom-0 w-12 bg-orange-50 flex items-center justify-center border-r border-orange-100">
                      <span className="text-2xl font-black text-orange-500/40">#{idx + 1}</span>
                    </div>
                    <div className="pl-16 p-6">
                      <h3 className="text-xl font-bold text-orange-700 mb-1">{college.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{college.location}, {college.city}</p>
                      
                      <div className="flex flex-wrap gap-2 text-xs font-medium">
                        {college.naacGrade && college.naacGrade !== 'Unaccredited' && (
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-md">NAAC {college.naacGrade}</span>
                        )}
                        {college.nirfRank > 0 && (
                          <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-md">NIRF Rank {college.nirfRank}</span>
                        )}
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md">{college.type}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}
