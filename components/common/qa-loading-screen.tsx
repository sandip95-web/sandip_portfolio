"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

interface QALoadingScreenProps {
  /** Only reveal the overlay if loading takes longer than delayMs (default 350ms) */
  delayMs?: number;
  forceShow?: boolean;
}

export function QALoadingScreen({
  delayMs = 350,
  forceShow = true,
}: QALoadingScreenProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!forceShow) {
      setVisible(false);
      return;
    }

    const showTimer = setTimeout(() => {
      setVisible(true);
    }, delayMs);

    return () => clearTimeout(showTimer);
  }, [delayMs, forceShow]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9000] flex items-center justify-center bg-background/80 backdrop-blur-sm"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center">
              <span className="absolute inset-0 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground">
              Checking everything&apos;s ready...
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Shows the loading screen on initial load ONLY if the document
 * takes longer than 350ms to reach readyState === "complete".
 */
export function InitialQALoader() {
  const [isSlowLoading, setIsSlowLoading] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.readyState === "complete") return;

    setIsSlowLoading(true);
    const onLoad = () => setIsSlowLoading(false);
    window.addEventListener("load", onLoad, { once: true });

    const fallbackTimer = setTimeout(() => setIsSlowLoading(false), 5000);

    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return <QALoadingScreen delayMs={350} forceShow={isSlowLoading} />;
}
