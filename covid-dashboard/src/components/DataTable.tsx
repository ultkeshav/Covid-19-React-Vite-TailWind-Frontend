import React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { CSVData, PagedResponse } from '../services/api';

interface DataTableProps {
  data: PagedResponse<CSVData> | null;
  loading: boolean;
  onPageChange: (page: number) => void;
}

export function DataTable({ data, loading, onPageChange }: DataTableProps) {
  if (loading) {
    return (
      <Card className="bg-[#fafafa] border shadow-xl">
        <CardHeader>
          <CardTitle>
            <Skeleton className="h-6 w-32" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.content.length === 0) {
    return (
      <Card className="bg-[#fafafa] border shadow-xl">
        <CardContent className="p-8 text-center">
          <div className="text-muted-foreground">
            <MoreHorizontal className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No data found</p>
            <p className="text-sm">Try adjusting your filters</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const columns = data.content.length > 0 ? Object.keys(data.content[0]).filter(key => key !== 'id') : [];

  const formatValue = (value: any, key: string): React.ReactNode => {
    if (value === null || value === undefined) return '-';
    
    if (key === 'date' && typeof value === 'string') {
      return new Date(value).toLocaleDateString();
    }
    
    if ((key.includes('cases') || key === 'confirmed' || key === 'deaths' || key === 'recovered' || key === 'active') && typeof value === 'number') {
      const color = key === 'deaths' ? 'text-red-600' : 
                   key === 'recovered' ? 'text-green-600' : 
                   key === 'active' ? 'text-orange-600' : 'text-blue-600';
      return <span className={`font-medium ${color}`}>{value.toLocaleString()}</span>;
    }
    
    if ((key.includes('rate') || key.includes('Rate')) && typeof value === 'number') {
      return <Badge variant="outline" className="font-mono">{value.toFixed(2)}%</Badge>;
    }
    
    if (key.includes('million') && typeof value === 'number') {
      return <span className="text-purple-600 font-medium">{value.toLocaleString()}</span>;
    }
    
    if (key === 'country') {
      return <Badge variant="outline" className="bg-blue-50 border-blue-200">{value}</Badge>;
    }
    
    if (key.includes('new') && typeof value === 'number') {
      const isPositive = value > 0;
      return (
        <Badge variant={isPositive ? "destructive" : "secondary"} className={`font-mono ${isPositive ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-600'}`}>
          {isPositive ? '+' : ''}{value.toLocaleString()}
        </Badge>
      );
    }
    
    return value.toString();
  };

  const formatColumnName = (column: string): string => {
    return column
      .split(/(?=[A-Z])/)
      .join(' ')
      .replace(/^./, str => str.toUpperCase());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-[#fafafa] border shadow-xl">
        <CardHeader className="bg-gray-50 rounded-t-lg">
          <CardTitle className="flex items-center justify-between">
            <span className="text-gray-900">
              COVID-19 Data Analysis
            </span>
            <Badge variant="outline" className="bg-white">
              {data.totalElements} total records
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  {columns.map((column, index) => (
                    <motion.th
                      key={column}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="font-semibold text-left p-4 text-gray-700"
                    >
                      {formatColumnName(column)}
                    </motion.th>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.content.map((row, rowIndex) => (
                  <motion.tr
                    key={row.id || rowIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: rowIndex * 0.05 }}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-200"
                  >
                    {columns.map((column) => (
                      <TableCell key={column} className="p-4">
                        {formatValue(row[column], column)}
                      </TableCell>
                    ))}
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-b-lg">
            <div className="text-sm text-muted-foreground">
              Showing {data.currentPage * data.pageSize + 1} to{' '}
              {Math.min((data.currentPage + 1) * data.pageSize, data.totalElements)} of{' '}
              {data.totalElements} entries
            </div>
            
            <div className="flex items-center gap-2">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(data.currentPage - 1)}
                  disabled={data.currentPage === 0}
                  className="hover:bg-blue-500 hover:text-white transition-all duration-300"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
              </motion.div>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, data.totalPages) }, (_, i) => {
                  const pageNumber = data.currentPage <= 2 ? i : data.currentPage - 2 + i;
                  if (pageNumber >= data.totalPages) return null;
                  
                  return (
                    <motion.div key={pageNumber} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant={pageNumber === data.currentPage ? "default" : "outline"}
                        size="sm"
                        onClick={() => onPageChange(pageNumber)}
                        className={`w-8 transition-all duration-300 ${
                          pageNumber === data.currentPage 
                            ? 'bg-blue-500 text-white shadow-lg' 
                            : 'hover:bg-blue-100'
                        }`}
                      >
                        {pageNumber + 1}
                      </Button>
                    </motion.div>
                  );
                })}
              </div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(data.currentPage + 1)}
                  disabled={data.currentPage >= data.totalPages - 1}
                  className="hover:bg-blue-500 hover:text-white transition-all duration-300"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </motion.div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
