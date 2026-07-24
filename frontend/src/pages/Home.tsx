import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Target, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-background pt-24 pb-32">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="container relative flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center rounded-full border bg-muted/50 px-3 py-1 text-sm font-medium mb-6"
            >
              <Sparkles className="mr-2 h-4 w-4 text-primary" />
              <span>TS & AP EAMCET 2026 Ready</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400"
            >
              Find Your Dream College with RankWise AI
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-2xl text-lg text-muted-foreground mb-10"
            >
              The most accurate, data-driven EAMCET College Predictor. Stop guessing and start planning your engineering career based on historical counselling data and AI analysis.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/predictor">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full">
                  Predict My College <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-muted/30">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-2xl">
                  <Target className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">100% Data-Driven</h3>
                <p className="text-muted-foreground">Predictions strictly based on official previous year closing ranks, category, and region reservations.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-2xl">
                  <Sparkles className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">AI Assistant</h3>
                <p className="text-muted-foreground">Ask anything about the counselling process, fee structures, web options, and document verification.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-2xl">
                  <Trophy className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Advanced Comparison</h3>
                <p className="text-muted-foreground">Compare up to 5 colleges side-by-side on placements, fees, NAAC/NIRF rankings, and infrastructure.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
