import { Calendar, Filter, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface DataFiltersProps {
  countries: string[];
  selectedCountry: string;
  startDate: string;
  endDate: string;
  onCountryChange: (country: string) => void;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onClearFilters: () => void;
}

export function DataFilters({
  countries,
  selectedCountry,
  startDate,
  endDate,
  onCountryChange,
  onStartDateChange,
  onEndDateChange,
  onClearFilters,
}: DataFiltersProps) {
  const hasFilters = selectedCountry || startDate || endDate;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-[#fafafa] border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 flex-wrap">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="flex items-center gap-2"
            >
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                <Filter className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Advanced Filters
              </span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-2"
            >
              <Select value={selectedCountry || "all"} onValueChange={(value) => onCountryChange(value === "all" ? "" : value)}>
                <SelectTrigger className="w-[180px] bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300 border-2 border-transparent hover:border-blue-200 focus:border-blue-400">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent className="bg-white/95 backdrop-blur-md">
                  <SelectItem value="all">🌍 All Countries</SelectItem>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-2"
            >
              <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">
                <Calendar className="h-4 w-4 text-white" />
              </div>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => onStartDateChange(e.target.value)}
                className="w-[140px] bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300 border-2 border-transparent hover:border-green-200 focus:border-green-400"
                placeholder="Start date"
              />
              <span className="text-muted-foreground font-medium">to</span>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => onEndDateChange(e.target.value)}
                className="w-[140px] bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300 border-2 border-transparent hover:border-green-200 focus:border-green-400"
                placeholder="End date"
              />
            </motion.div>

            {hasFilters && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onClearFilters}
                  className="flex items-center gap-1 bg-gradient-to-r from-red-50 to-pink-50 hover:from-red-500 hover:to-pink-500 hover:text-white border-red-200 transition-all duration-300"
                >
                  <X className="h-3 w-3" />
                  Clear All
                </Button>
              </motion.div>
            )}
          </div>

          {hasFilters && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3, delay: 0.6 }}
              className="flex items-center gap-2 mt-4 pt-4 border-t border-gradient-to-r from-blue-200 to-purple-200"
            >
              <span className="text-xs font-medium text-muted-foreground">Active filters:</span>
              {selectedCountry && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Badge variant="secondary" className="text-xs bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border-blue-200">
                    🌍 Country: {selectedCountry}
                  </Badge>
                </motion.div>
              )}
              {startDate && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                >
                  <Badge variant="secondary" className="text-xs bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border-green-200">
                    📅 From: {startDate}
                  </Badge>
                </motion.div>
              )}
              {endDate && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                >
                  <Badge variant="secondary" className="text-xs bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border-green-200">
                    📅 To: {endDate}
                  </Badge>
                </motion.div>
              )}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
