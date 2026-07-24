import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Search, Loader2, Download, Plus, Check, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

// Basic standard HTML select wrapped for tailwind styling (simplified shadcn select)
function Select({ label, name, options, required }: any) {
  return (
    <div className="flex flex-col space-y-1.5">
      <label className="text-sm font-medium leading-none" htmlFor={name}>{label}</label>
      <select 
        id={name} 
        name={name} 
        required={required}
        className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="">Select {label}</option>
        {options.map((opt: any) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

export default function Predictor() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [shortlist, setShortlist] = useState<any[]>([]);

  const toggleShortlist = (collegeResult: any) => {
    const isAlreadyShortlisted = shortlist.some(item => item.college.code === collegeResult.college.code && item.branch.code === collegeResult.branch.code);
    if (isAlreadyShortlisted) {
      setShortlist(shortlist.filter(item => !(item.college.code === collegeResult.college.code && item.branch.code === collegeResult.branch.code)));
    } else {
      setShortlist([...shortlist, collegeResult]);
    }
  };

  const downloadExcel = () => {
    const headers = ["College Code", "College Name", "Branch", "Location", "Prediction", "Cutoff Rank", "Tuition Fee", "Average Package"];
    const rows = shortlist.map(item => [
      item.college.code,
      `"${item.college.name}"`,
      item.branch.code,
      `"${item.college.location}, ${item.college.city}"`,
      item.chance,
      item.cutoffRank,
      item.tuitionFee,
      item.avgPackage
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "RankWise_Shortlisted_Colleges_2026.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setHasSearched(true);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      // If running on Vite dev server (5173), point to backend 5000. Otherwise, use current origin (for production/tunnels)
      const isDev = window.location.port === '5173';
      const apiUrl = isDev ? 'http://localhost:5000' : window.location.origin;
      const response = await axios.post(`${apiUrl}/api/predict`, data);
      setResults(response.data.data);
    } catch (error) {
      console.error("Prediction failed:", error);
      // Fallback for demonstration if backend is not running
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col">
      <Navbar />
      <main className="flex-1 container py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Form Section */}
          <div className="lg:col-span-4">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>College Predictor (2026 Data)</CardTitle>
                <CardDescription>Enter your EAMCET details to find eligible colleges based on the latest 2026 data.</CardDescription>
              </CardHeader>
              <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-sm font-medium leading-none">EAMCET Rank</label>
                    <Input name="rank" type="number" placeholder="e.g., 25000" required />
                  </div>

                  <Select name="state" label="State" required options={[
                    { value: 'TS', label: 'Telangana (TS)' },
                    { value: 'AP', label: 'Andhra Pradesh (AP)' }
                  ]} />
                  
                  <Select name="category" label="Category" required options={[
                    { value: 'OC', label: 'OC (General)' },
                    { value: 'EWS', label: 'EWS' },
                    { value: 'BC_A', label: 'BC-A' },
                    { value: 'BC_B', label: 'BC-B' },
                    { value: 'BC_D', label: 'BC-D' },
                    { value: 'SC', label: 'SC' },
                    { value: 'ST', label: 'ST' },
                  ]} />

                  <Select name="gender" label="Gender" required options={[
                    { value: 'MALE', label: 'Male / Boys' },
                    { value: 'FEMALE', label: 'Female / Girls' }
                  ]} />

                  <Select name="city" label="City Preference (Optional)" options={[
                    { value: 'Hyderabad', label: 'Hyderabad & Secunderabad' },
                    { value: 'Warangal', label: 'Warangal' },
                    { value: 'Visakhapatnam', label: 'Visakhapatnam' },
                    { value: 'Vijayawada', label: 'Vijayawada' },
                    { value: 'Tirupati', label: 'Tirupati' },
                    { value: 'Kakinada', label: 'Kakinada' },
                    { value: 'Guntur', label: 'Guntur' },
                    { value: 'Anantapur', label: 'Anantapur' }
                  ]} />

                  <Select name="branch" label="Preferred Branch" options={[
                    { value: 'CSE', label: 'Computer Science (CSE)' },
                    { value: 'ECE', label: 'Electronics (ECE)' },
                    { value: 'IT', label: 'Information Tech (IT)' },
                    { value: 'AIML', label: 'AI & Machine Learning (AIML)' },
                  ]} />

                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                    Predict Colleges
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-8 space-y-4">
            {!hasSearched ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground bg-card rounded-lg border p-12 text-center">
                <Search className="h-12 w-12 mb-4 opacity-20" />
                <h3 className="text-xl font-medium mb-2">No Results Yet</h3>
                <p className="mb-6">Fill out the form on the left and click predict to see your chances.</p>
                <Link to="/colleges">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                    <Trophy className="mr-2 h-4 w-4" />
                    Browse Top 10 Colleges
                  </Button>
                </Link>
              </div>
            ) : loading ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="mt-4">Analyzing historical counselling data...</p>
              </div>
            ) : results.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground bg-card rounded-lg border p-12 text-center">
                <h3 className="text-xl font-medium mb-2">No Eligible Colleges Found</h3>
                <p>Try adjusting your rank or changing your preferred branch.</p>
              </div>
            ) : (
              <>
                {shortlist.length > 0 && (
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex justify-between items-center mb-4 sticky top-24 z-10 backdrop-blur-sm">
                    <div>
                      <h3 className="font-bold text-primary">{shortlist.length} Colleges Added to Excel</h3>
                      <p className="text-sm text-muted-foreground">Download your shortlisted colleges to view offline.</p>
                    </div>
                    <Button onClick={downloadExcel} className="bg-green-600 hover:bg-green-700">
                      <Download className="mr-2 h-4 w-4" />
                      Download Excel (CSV)
                    </Button>
                  </div>
                )}
                {results.map((result: any, idx: number) => {
                  const isShortlisted = shortlist.some(item => item.college.code === result.college.code && item.branch.code === result.branch.code);
                  return (
                    <Card key={idx} className={`overflow-hidden transition-all ${isShortlisted ? 'ring-2 ring-primary ring-offset-2' : ''}`}>
                  <div className="flex flex-col md:flex-row">
                    <div className="w-full md:w-48 bg-muted flex items-center justify-center border-r relative overflow-hidden">
                      <img 
                        src={result.college.imageUrl || `https://ui-avatars.com/api/?name=${result.college.code}&background=random&color=fff&size=200&font-size=0.3`} 
                        alt={result.college.name} 
                        className="object-cover w-full h-full min-h-[160px]" 
                      />
                    </div>
                    <div className="p-6 flex-1">
                      <div className="flex flex-col md:flex-row justify-between items-start mb-2 gap-2">
                        <div>
                          <h3 className="text-xl font-bold text-primary">{result.college.name}</h3>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            {result.college.location}, {result.college.city}
                          </p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                          result.chance === 'Safe' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                          result.chance === 'Moderate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
                        }`}>
                          {result.chance} Chance
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm border-t pt-4">
                        <div>
                          <p className="text-muted-foreground">Branch</p>
                          <p className="font-semibold text-lg">{result.branch.code}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">2026 Cutoff</p>
                          <p className="font-semibold text-lg text-primary">{result.cutoffRank.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">{result.rankDiff}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Tuition Fee</p>
                          <p className="font-semibold text-lg">₹{result.tuitionFee.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Avg Package</p>
                          <p className="font-semibold text-lg text-green-600">{result.avgPackage ? `₹${(result.avgPackage/100000).toFixed(1)} LPA` : 'N/A'}</p>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t flex justify-end gap-3">
                        <Button 
                          variant={isShortlisted ? "secondary" : "outline"} 
                          size="sm" 
                          onClick={() => toggleShortlist(result)}
                          className={isShortlisted ? "bg-green-100 text-green-700 hover:bg-green-200" : ""}
                        >
                          {isShortlisted ? <Check className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                          {isShortlisted ? "Added to Excel" : "Add to Excel"}
                        </Button>
                        <a href={result.college.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" size="sm" className="text-blue-600 border-blue-200 hover:bg-blue-50">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
                            View on Google Maps
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </Card>
              )})}
              </>
            )}
          </div>
          
        </div>
      </main>
    </div>
  );
}
