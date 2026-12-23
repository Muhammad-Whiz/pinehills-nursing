"use client";

/**
 * Brief, premium first-load splash. Purely a client-side overlay painted on
 * top of the already-rendered page — it never gates or replaces {children},
 * so the real content is still in the initial HTML for crawlers and is
 * interactive immediately underneath the overlay.
 *
 * Shows once per browser session (sessionStorage flag): on repeat internal
 * navigations the root layout stays mounted so this never re-fires, and on a
 * fresh full page load within the same tab session it's skipped before the
 * first paint (via useLayoutEffect) so there is no flash.
 */

import * as React from "react";
import { motion } from "framer-motion";
import { EASE } from "@/components/motion";

const SESSION_KEY = "ph-splash-seen";
const HOLD_MS = 1000; // time the mark stays fully on screen before fading
const EXIT_MS = 450; // fade-out duration

// Avoid the "useLayoutEffect does nothing on the server" warning while still
// getting a pre-paint check on the client.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export function SplashScreen() {
  // Default to visible: this is what both server and first client render
  // agree on, so there's no hydration mismatch. The pre-paint effect below
  // flips it to false synchronously, before the browser paints, whenever
  // this session has already seen the splash.
  const [visible, setVisible] = React.useState(true);
  const [exiting, setExiting] = React.useState(false);

  useIsomorphicLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        setVisible(false);
        return;
      }
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Storage unavailable (private browsing, disabled storage, etc.) —
      // fall through and just show the splash once for this page load.
    }
  }, []);

  React.useEffect(() => {
    if (!visible || exiting) return;
    const timer = setTimeout(() => setExiting(true), HOLD_MS);
    return () => clearTimeout(timer);
  }, [visible, exiting]);

  if (!visible) return null;

  return (
    <motion.div
      role="presentation"
      aria-hidden="true"
      className="fixed inset-0 z-[999] flex items-center justify-center bg-forest-obsidian"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: EXIT_MS / 1000, ease: EASE }}
      style={{ pointerEvents: exiting ? "none" : "auto" }}
      onAnimationComplete={() => {
        if (exiting) setVisible(false);
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="flex flex-col items-center text-center"
      >
        <img
          src="/images/site/logo.png"
          alt="Pine Hills Institute of Nursing & Allied Health Sciences"
          className="h-14 w-14 object-contain md:h-16 md:w-16"
        />
        <p className="mt-5 font-display text-2xl tracking-[0.28em] text-ivory md:text-3xl">
          PINE HILLS
        </p>
        <motion.span
          aria-hidden="true"
          className="mt-4 block h-px bg-gold"
          initial={{ width: 0 }}
          animate={{ width: 96 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
        />
        <p className="label-xs mt-4 text-gold/80">
          Institute of Nursing &amp; Allied Health Sciences
        </p>
      </motion.div>
    </motion.div>
  );
}
