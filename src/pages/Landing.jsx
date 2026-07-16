import { motion } from "framer-motion";
import { Play } from "lucide-react";
import LandingNavbar from "../components/LandingNavbar";
import DashboardPreview from "../components/DashboardPreview";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="relative h-screen flex flex-col bg-background overflow-hidden selection:bg-accent/30 text-foreground font-body rainbow-bg">
      
      <LandingNavbar />

      <div className="relative z-10 flex flex-col items-center w-full flex-1 pt-8 md:pt-16 pb-0 px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground font-body mb-6 shadow-sm"
        >
          Now with GPT-5 support ✨
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center font-display text-5xl md:text-6xl lg:text-[5rem] leading-[0.95] tracking-tight text-foreground max-w-xl"
        >
          The Future of <span className="italic">Smarter</span> Automation
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-center text-base md:text-lg text-muted-foreground max-w-[650px] leading-relaxed font-body"
        >
          Automate your busywork with intelligent agents that learn, adapt, and execute—so your team can focus on what matters most.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-5 flex items-center gap-3"
        >
          <Link to="/" className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-6 py-5 text-sm font-medium font-body bg-primary text-primary-foreground hover:bg-primary/90 shadow-md ring-offset-background transition-colors">
            Book a demo
          </Link>
          <Button variant="ghost" className="h-11 w-11 rounded-full border border-transparent bg-background shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:bg-background/80 p-0 flex items-center justify-center">
            <Play className="h-4 w-4 fill-foreground text-foreground ml-1" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full flex justify-center mt-6"
        >
          <DashboardPreview />
        </motion.div>
      </div>
    </div>
  );
}
