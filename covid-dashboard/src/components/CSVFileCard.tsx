import { FileText, Calendar, BarChart3, Eye, Globe, MapPin, TrendingUp, Users, Activity } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'framer-motion';
import { CSVFile } from '../services/api';

interface CSVFileCardProps {
  file: CSVFile;
  isSelected: boolean;
  onSelect: () => void;
}

export function CSVFileCard({ file, isSelected, onSelect }: CSVFileCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getFileTypeInfo = (fileName: string) => {
    const name = fileName.toLowerCase();
    if (name.includes('country_wise')) {
      return {
        icon: Globe,
        color: 'from-blue-500 to-cyan-600',
        bgGradient: 'from-blue-50 to-cyan-50',
        darkBgGradient: 'dark:from-blue-950/20 dark:to-cyan-950/20',
        description: 'Latest country statistics',
        category: 'Country Data'
      };
    } else if (name.includes('covid_19_clean')) {
      return {
        icon: Activity,
        color: 'from-purple-500 to-pink-600',
        bgGradient: 'from-purple-50 to-pink-50',
        darkBgGradient: 'dark:from-purple-950/20 dark:to-pink-950/20',
        description: 'Complete historical data',
        category: 'Historical'
      };
    } else if (name.includes('day_wise')) {
      return {
        icon: TrendingUp,
        color: 'from-green-500 to-emerald-600',
        bgGradient: 'from-green-50 to-emerald-50',
        darkBgGradient: 'dark:from-green-950/20 dark:to-emerald-950/20',
        description: 'Daily progression trends',
        category: 'Trends'
      };
    } else if (name.includes('full_grouped')) {
      return {
        icon: BarChart3,
        color: 'from-orange-500 to-red-600',
        bgGradient: 'from-orange-50 to-red-50',
        darkBgGradient: 'dark:from-orange-950/20 dark:to-red-950/20',
        description: 'Grouped comprehensive data',
        category: 'Analytics'
      };
    } else if (name.includes('usa_county')) {
      return {
        icon: MapPin,
        color: 'from-indigo-500 to-blue-600',
        bgGradient: 'from-indigo-50 to-blue-50',
        darkBgGradient: 'dark:from-indigo-950/20 dark:to-blue-950/20',
        description: 'USA county-level data',
        category: 'Regional'
      };
    } else if (name.includes('worldometer')) {
      return {
        icon: Users,
        color: 'from-teal-500 to-green-600',
        bgGradient: 'from-teal-50 to-green-50',
        darkBgGradient: 'dark:from-teal-950/20 dark:to-green-950/20',
        description: 'Worldometer statistics',
        category: 'Global Stats'
      };
    }
    return {
      icon: FileText,
      color: 'from-gray-500 to-slate-600',
      bgGradient: 'from-gray-50 to-slate-50',
      darkBgGradient: 'dark:from-gray-950/20 dark:to-slate-950/20',
      description: 'COVID-19 data file',
      category: 'Data'
    };
  };

  const fileInfo = getFileTypeInfo(file.name);

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <Card className={`cursor-pointer transition-all duration-300 hover:shadow-xl relative overflow-hidden bg-gradient-to-br ${fileInfo.bgGradient} ${fileInfo.darkBgGradient} ${
        isSelected ? 'ring-2 ring-primary shadow-xl scale-[1.02]' : 'hover:shadow-lg'
      }`} onClick={onSelect}>
        
        {/* Animated background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${fileInfo.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
        
        <CardHeader className="pb-3 relative z-10">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="mb-2 text-xs">
              {fileInfo.category}
            </Badge>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className={`p-2 rounded-xl bg-gradient-to-br ${fileInfo.color} shadow-lg`}
            >
              <fileInfo.icon className="h-4 w-4 text-white" />
            </motion.div>
          </div>
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="truncate">{file.name.replace('.csv', '')}</span>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            {fileInfo.description}
          </p>
        </CardHeader>
        
        <CardContent className="pt-0 pb-3 relative z-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Uploaded: {formatDate(file.uploadDate)}</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BarChart3 className="h-4 w-4" />
              <span>{file.rowCount.toLocaleString()} records</span>
            </div>

            {/* Progress bar showing relative size */}
            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (file.rowCount / 50000) * 100)}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className={`h-2 rounded-full bg-gradient-to-r ${fileInfo.color}`}
              />
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="pt-0 relative z-10">
          <div className="flex items-center justify-between w-full">
            <Badge 
              variant={isSelected ? "default" : "secondary"}
              className={isSelected ? `bg-gradient-to-r ${fileInfo.color} text-white border-0` : ''}
            >
              {isSelected ? "Selected" : "Available"}
            </Badge>
            
            <Button 
              variant={isSelected ? "default" : "outline"} 
              size="sm"
              className={`flex items-center gap-1 transition-all duration-300 ${
                isSelected ? `bg-gradient-to-r ${fileInfo.color} hover:shadow-lg border-0` : ''
              }`}
            >
              <Eye className="h-3 w-3" />
              {isSelected ? "Viewing" : "View Data"}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
