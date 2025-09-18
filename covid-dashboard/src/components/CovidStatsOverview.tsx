import { TrendingUp, TrendingDown, Users, Activity, Shield, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'framer-motion';

interface CovidStatsOverviewProps {
  totalCases: number;
  totalDeaths: number;
  totalRecovered: number;
  activeCases: number;
}

export function CovidStatsOverview({ totalCases, totalDeaths, totalRecovered, activeCases }: CovidStatsOverviewProps) {
  const stats = [
    {
      title: 'Total Cases',
      value: totalCases.toLocaleString(),
      icon: Users,
      trend: '+2.3%',
      trendUp: true,
      color: 'from-blue-500 to-purple-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-purple-50',
      darkBgColor: 'dark:from-blue-950/20 dark:to-purple-950/20'
    },
    {
      title: 'Deaths',
      value: totalDeaths.toLocaleString(),
      icon: AlertTriangle,
      trend: '+0.8%',
      trendUp: true,
      color: 'from-red-500 to-pink-600',
      bgColor: 'bg-gradient-to-br from-red-50 to-pink-50',
      darkBgColor: 'dark:from-red-950/20 dark:to-pink-950/20'
    },
    {
      title: 'Recovered',
      value: totalRecovered.toLocaleString(),
      icon: Shield,
      trend: '+5.2%',
      trendUp: true,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
      darkBgColor: 'dark:from-green-950/20 dark:to-emerald-950/20'
    },
    {
      title: 'Active Cases',
      value: activeCases.toLocaleString(),
      icon: Activity,
      trend: '-1.5%',
      trendUp: false,
      color: 'from-orange-500 to-yellow-600',
      bgColor: 'bg-gradient-to-br from-orange-50 to-yellow-50',
      darkBgColor: 'dark:from-orange-950/20 dark:to-yellow-950/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="group"
        >
          <Card className={`relative overflow-hidden ${stat.bgColor} ${stat.darkBgColor} border-0 shadow-lg hover:shadow-xl transition-all duration-300`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
            
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color} shadow-lg`}>
                <stat.icon className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            
            <CardContent className="relative z-10">
              <div className="text-2xl font-bold bg-gradient-to-br bg-clip-text text-transparent" style={{
                backgroundImage: `linear-gradient(to bottom right, ${stat.color.replace('from-', '').replace(' to-', ', ')})`.replace('from-', '').replace(' to-', ', ')
              }}>
                {stat.value}
              </div>
              
              <div className="flex items-center space-x-1 mt-2">
                {stat.trendUp ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <Badge variant="secondary" className="text-xs">
                  {stat.trend}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
