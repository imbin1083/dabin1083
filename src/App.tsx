/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarketStats } from './components/MarketStats';
import { PsychologyCards } from './components/PsychologyCards';
import { TrendShowcase } from './components/TrendShowcase';
import { StrategyGrid } from './components/StrategyGrid';
import { CaseStudyList, Footer } from './components/CaseStudyList';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-purple-200 selection:text-purple-900">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-pink-500 z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <MarketStats />
        <PsychologyCards />
        <TrendShowcase />
        <StrategyGrid />
        <CaseStudyList />
      </main>

      <Footer />
    </div>
  );
}
