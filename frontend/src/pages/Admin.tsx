import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, Trash2, Save } from 'lucide-react';

export default function Admin() {
  return (
    <div className="min-h-screen bg-muted/20 flex flex-col">
      <Navbar />
      <main className="flex-1 container py-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Control Panel</h1>
          <Button>
            <Save className="h-4 w-4 mr-2" /> Save Changes
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Sidebar */}
          <div className="col-span-1 flex flex-col gap-2">
            <Button variant="default" className="justify-start">Data Uploads</Button>
            <Button variant="ghost" className="justify-start">Manage Colleges</Button>
            <Button variant="ghost" className="justify-start">Manage Branches</Button>
            <Button variant="ghost" className="justify-start">User Analytics</Button>
          </div>

          {/* Main Content */}
          <div className="col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Bulk Excel Uploads</CardTitle>
                <CardDescription>Upload official EAMCET cutoff data in Excel (.xlsx) format.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-10 flex flex-col items-center justify-center text-center bg-muted/10">
                  <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold">Drag & drop your Excel file here</h3>
                  <p className="text-sm text-muted-foreground mt-2 mb-4">Make sure it follows the standard format with College Code, Branch, Category, and Rank.</p>
                  <Button variant="outline">Browse Files</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row justify-between items-center">
                <div>
                  <CardTitle>Recent Uploads</CardTitle>
                  <CardDescription>History of data imports.</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                      <div>
                        <h4 className="font-semibold">TS_EAMCET_2023_Cutoffs.xlsx</h4>
                        <p className="text-sm text-muted-foreground">Uploaded by Admin on {new Date().toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-md font-bold">Success</span>
                        <Button variant="ghost" size="sm" className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
