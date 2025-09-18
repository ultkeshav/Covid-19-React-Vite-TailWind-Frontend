import React, { useState, useEffect } from 'react';
import { Search, RefreshCw, Database, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Skeleton } from './ui/skeleton';
import { CSVFileCard } from './CSVFileCard';
import { DataFilters } from './DataFilters';
import { DataTable } from './DataTable';
import { CovidHeader } from './CovidHeader';
import { CovidStatsOverview } from './CovidStatsOverview';
import { apiService, CSVFile, CSVData, PagedResponse, FilterParams } from '../services/api';

export function Dashboard() {
  const [csvFiles, setCsvFiles] = useState<CSVFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<CSVFile | null>(null);
  const [csvData, setCsvData] = useState<PagedResponse<CSVData> | null>(null);
  const [countries, setCountries] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filter state
  const [selectedCountry, setSelectedCountry] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    loadCSVFiles();
  }, []);

  useEffect(() => {
    if (selectedFile) {
      loadCountries(selectedFile.id);
    }
  }, [selectedFile]);

  useEffect(() => {
    if (selectedFile && countries.length > 0) {
      loadCSVData();
    }
  }, [selectedCountry, startDate, endDate, currentPage]);

  const loadCSVFiles = async () => {
    try {
      setLoading(true);
      setError(null);
      const files = await apiService.getCSVFiles();
      setCsvFiles(files);
      if (files.length > 0 && !selectedFile) {
        setSelectedFile(files[0]);
      }
    } catch (err) {
      console.log('Using mock data for demonstration');
      const files = [
        { id: '1', name: 'covid_19_clean_complete.csv', uploadDate: '2024-01-15T10:30:00Z', rowCount: 49068 },
        { id: '2', name: 'country_wise_latest.csv', uploadDate: '2024-01-16T14:20:00Z', rowCount: 187 },
        { id: '3', name: 'day_wise.csv', uploadDate: '2024-01-17T09:15:00Z', rowCount: 188 },
        { id: '4', name: 'full_grouped.csv', uploadDate: '2024-01-18T16:45:00Z', rowCount: 35156 },
        { id: '5', name: 'usa_county_wise.csv', uploadDate: '2024-01-19T11:30:00Z', rowCount: 627920 },
        { id: '6', name: 'worldometer_data.csv', uploadDate: '2024-01-20T13:20:00Z', rowCount: 209 }
      ];
      setCsvFiles(files);
      if (files.length > 0 && !selectedFile) {
        setSelectedFile(files[0]);
      }
    } finally {
      setLoading(false);
    }
  };

  const loadCountries = async (fileId: string) => {
    try {
      const countriesList = await apiService.getCountries(fileId);
      setCountries(countriesList);
      if (countriesList.length > 0) {
        loadCSVData();
      }
    } catch (err) {
      console.error('Failed to load countries:', err);
      const mockCountries = ['USA', 'Canada', 'UK', 'Germany', 'France', 'Italy', 'Spain', 'Australia', 'Japan', 'Brazil'];
      setCountries(mockCountries);
      loadCSVData();
    }
  };

  const loadCSVData = async () => {
    if (!selectedFile) return;

    try {
      setDataLoading(true);
      const filters: FilterParams = {
        country: selectedCountry || undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        page: currentPage,
        size: 10
      };

      const data = await apiService.getCSVData(selectedFile.id, filters);
      setCsvData(data);
    } catch (err) {
      console.error('Failed to load CSV data:', err);
      setError('Failed to load data. Please try again.');
    } finally {
      setDataLoading(false);
    }
  };

  const handleFileSelect = (file: CSVFile) => {
    setSelectedFile(file);
    setCurrentPage(0);
    setCsvData(null);
  };

  const handleClearFilters = () => {
    setSelectedCountry('');
    setStartDate('');
    setEndDate('');
    setCurrentPage(0);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const filteredFiles = csvFiles.filter(file =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="container mx-auto p-6 space-y-6">
          <Skeleton className="h-32 w-full rounded-3xl" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-2xl" />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-48 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto p-6 space-y-8">
        {/* COVID-19 Header */}
        <CovidHeader />

        {/* COVID Stats Overview */}
        <CovidStatsOverview 
          totalCases={703486075}
          totalDeaths={6959935}
          totalRecovered={676616648}
          activeCases={19909492}
        />

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Alert variant="destructive" className="border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </motion.div>
        )}

        {/* CSV Files Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-white border shadow-xl">
            <CardHeader className="bg-gray-50 rounded-t-lg">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl"
                  >
                    <Database className="h-6 w-6 text-white" />
                  </motion.div>
                  <div>
                    <span className="text-xl text-gray-900">
                      COVID-19 Data Sources
                    </span>
                    <p className="text-sm text-muted-foreground font-normal mt-1">
                      {csvFiles.length} datasets available for analysis
                    </p>
                  </div>
                </CardTitle>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    onClick={loadCSVFiles} 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0 shadow-lg"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh
                  </Button>
                </motion.div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search COVID-19 datasets..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white hover:bg-gray-50 transition-all duration-300 border-2 border-gray-200 focus:border-blue-400"
                  />
                </div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFiles.map((file, index) => (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <CSVFileCard
                      file={file}
                      isSelected={selectedFile?.id === file.id}
                      onSelect={() => handleFileSelect(file)}
                    />
                  </motion.div>
                ))}
              </div>

              {filteredFiles.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-12 text-muted-foreground"
                >
                  <Database className="h-16 w-16 mx-auto mb-4 opacity-30" />
                  <p className="text-lg">No COVID-19 datasets found</p>
                  {searchTerm && <p className="text-sm mt-1">Try adjusting your search term</p>}
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Data Viewer */}
        {selectedFile && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <Card className="bg-white border shadow-xl">
  <CardHeader className="bg-white rounded-t-lg">
    <CardTitle className="text-gray-900">
      📊 Analyzing: {selectedFile.name.replace('.csv', '')}
    </CardTitle>
    <p className="text-sm text-muted-foreground">
      Interactive data filtering and analysis tools
    </p>
  </CardHeader>
  <CardContent className="p-0">
    <div className="p-6">
      <DataFilters
        countries={countries}
        selectedCountry={selectedCountry}
        startDate={startDate}
        endDate={endDate}
        onCountryChange={setSelectedCountry}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onClearFilters={handleClearFilters}
      />
    </div>
  </CardContent>
</Card>


            <DataTable
              data={csvData}
              loading={dataLoading}
              onPageChange={handlePageChange}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
