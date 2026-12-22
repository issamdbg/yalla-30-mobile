import { motion, type Variants } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../components/ui/HeroSection';
import { StatsBar } from '../components/ui/StatsBar';
import { FeaturedCities } from '../components/ui/FeaturedCities';
import { TouristInsightsChart } from '../components/ui/TouristInsightsChart';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function HomePage() {
  return (
    <div className="bg-bg-light dark:bg-gray-950 min-h-screen transition-colors">
      <Helmet>
        <title>Yalla 30 — Your 2030 FIFA World Cup Companion in Morocco</title>
        <meta name="description" content="Yalla 30 is the premier digital companion for the 2030 FIFA World Cup in Morocco. Track matches, explore tourism, shop official merchandise and get AI-powered travel assistance." />
        <meta property="og:title" content="Yalla 30 — Morocco 2030 World Cup Platform" />
        <meta property="og:description" content="Matches, tourism, merchandise, and AI assistance — all in one platform for Morocco 2030." />
      </Helmet>
      <HeroSection />

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}>
        <StatsBar />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}>
        <FeaturedCities />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeInUp}>
        <TouristInsightsChart />
      </motion.div>

    </div>
  );
}
