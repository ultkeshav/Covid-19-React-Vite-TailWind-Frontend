import { Activity, Globe, Calendar, TrendingUp } from 'lucide-react';
import { Badge } from './ui/badge';
import { motion } from 'framer-motion';

export function CovidHeader() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-700 to-indigo-800 text-white rounded-3xl p-8 mb-8 shadow-2xl"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-indigo-400/20 to-blue-400/20 rounded-full"
        />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl"
            >
              <Activity className="h-8 w-8 text-white" />
            </motion.div>
            
            <div>
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent"
              >
                COVID-19 Dashboard
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-blue-100 mt-1"
              >
                Real-time global pandemic data analysis and insights
              </motion.p>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center space-x-4"
          >
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
              <Globe className="h-3 w-3 mr-1" />
              Global Data
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
              <Calendar className="h-3 w-3 mr-1" />
              Updated Daily
            </Badge>
            <Badge variant="secondary" className="bg-green-500/20 text-green-100 border-green-400/30 backdrop-blur-sm">
              <TrendingUp className="h-3 w-3 mr-1" />
              Live Status
            </Badge>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-300">6</div>
            <div className="text-xs text-blue-100">Data Sources</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-300">195+</div>
            <div className="text-xs text-blue-100">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-pink-300">Daily</div>
            <div className="text-xs text-blue-100">Updates</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-300">Real-time</div>
            <div className="text-xs text-blue-100">Analytics</div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
