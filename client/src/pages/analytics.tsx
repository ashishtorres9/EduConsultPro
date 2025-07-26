import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, BarChart, PieChart, LineChart, TrendingUp } from "lucide-react";

export default function Analytics() {
  return (
    <MainLayout title="Data Analytics">
      <div className="space-y-8">
        {/* File Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle>Data Upload</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors">
              <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-2">Upload your data files</p>
              <p className="text-gray-600 mb-4">Supports CSV, Excel (.xlsx, .xls) files up to 10MB</p>
              <Button className="bg-primary hover:bg-primary-dark">
                <Upload className="w-4 h-4 mr-2" />
                Choose Files
              </Button>
              <input type="file" className="hidden" accept=".csv,.xlsx,.xls" multiple />
            </div>
            
            {/* Sample uploaded files */}
            <div className="mt-6">
              <h4 className="font-medium text-gray-900 mb-4">Recent Files</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="font-medium text-gray-900">customer_data_2024.csv</p>
                      <p className="text-sm text-gray-600">2.3 MB • Uploaded 2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">View</Button>
                    <Button variant="ghost" size="sm">Analyze</Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <LineChart className="w-5 h-5 mr-2" />
                Revenue Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <LineChart className="mx-auto h-12 w-12 text-gray-400 mb-2" />
                  <p className="text-gray-600">Revenue trend chart</p>
                  <p className="text-sm text-gray-500">Upload data to see visualizations</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="w-5 h-5 mr-2" />
                Client Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="mx-auto h-12 w-12 text-gray-400 mb-2" />
                  <p className="text-gray-600">Client distribution chart</p>
                  <p className="text-sm text-gray-500">Upload data to see visualizations</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart className="w-5 h-5 mr-2" />
                Project Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart className="mx-auto h-12 w-12 text-gray-400 mb-2" />
                  <p className="text-gray-600">Project performance chart</p>
                  <p className="text-sm text-gray-500">Upload data to see visualizations</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Key Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <p className="text-2xl font-bold text-primary">45</p>
                  <p className="text-sm text-gray-600">Avg Project Duration (days)</p>
                </div>
                <div className="text-center p-4 bg-green-100 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">4.8</p>
                  <p className="text-sm text-gray-600">Client Satisfaction</p>
                </div>
                <div className="text-center p-4 bg-orange-100 rounded-lg">
                  <p className="text-2xl font-bold text-orange-600">87%</p>
                  <p className="text-sm text-gray-600">Team Utilization</p>
                </div>
                <div className="text-center p-4 bg-purple-100 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">73%</p>
                  <p className="text-sm text-gray-600">Repeat Client Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
