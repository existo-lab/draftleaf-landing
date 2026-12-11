"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Coffee,
  Download,
  Feather,
  Layers,
  Mail,
  MessageSquare,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  WifiOff,
} from "lucide-react";

const DEFAULT_APK_DOWNLOAD_URL =
  "https://expo.dev/artifacts/eas/dwbpGtmizdZboW34heC_03auJ9xCckbM3Jl3QSMyf_Y.apk";

const FEATURES = [
  {
    icon: WifiOff,
    title: "Offline-First Writing Studio",
    desc: "Draft entire books on flights, commutes, or anywhere without Wi-Fi. Every edit saves instantly to local SQLite and auto-syncs to MongoDB the moment you reconnect.",
  },
  {
    icon: Sparkles,
    title: "AI Story Review & Prettier",
    desc: "Scan your manuscript for grammar, phrasing, and punctuation ranked by severity. Approve fixes like commits and restructure messy paragraphs with one tap.",
  },
  {
    icon: Palette,
    title: "8 Hardcovers & 6 TOC Templates",
    desc: "Customize your book with 8 hardcover layouts, a 2-color palette picker, 6 Table of Contents styles, and 5 classic chapter typography headers.",
  },
  {
    icon: BookOpen,
    title: "3D Page-Flipping Reader",
    desc: "Publish straight into the Draftleaf Feed. Readers swipe through your custom front cover, chapters, and back-cover blurb with realistic 3D page-turn physics.",
  },
  {
    icon: BarChart3,
    title: "Live Impressions & Read Depth",
    desc: "Track real-time Socket.IO notifications for likes, reviews, and donations, plus deep analytics showing impressions, reading time, and completion rate.",
  },
  {
    icon: Wallet,
    title: "Reader Gifts & Multi-Currency Wallet",
    desc: "Turn on optional reader support—Buy me Coffee ($3), Phone ($150), or Laptop ($500)—and withdraw your earnings in USD, NGN, EUR, GBP, or CAD.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Choose Your Structure & Draft Offline",
    desc: "Pick Chapters Only or Chapters & Scenes, select your favorite chapter typography, and write or dictate with voice anywhere—even completely offline.",
  },
  {
    step: "02",
    title: "Polish with AI & Design Your Cover",
    desc: "Run AI Review to catch errors, tap Prettier to clean paragraph flow, pick a Table of Contents template, and design your custom front & back hardcover.",
  },
  {
    step: "03",
    title: "Publish in 3D & Grow Your Audience",
    desc: "Go live on the Draftleaf Feed with one tap. Share your branded deep link so readers jump straight into your 3D book, leave star reviews, and tip you.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

function DraftleafLogoMark() {
  return (
    <img
      src="/logo.png"
      alt="Draftleaf Logo"
      width={36}
      height={36}
      className="h-9 w-9 shrink-0 rounded-xl shadow-sm"
    />
  );
}

function IPhoneMockup({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[42px] border-[6px] border-[#1F2421] bg-[#0B0E0C] p-2 shadow-2xl ring-1 ring-white/15 ${className}`}
    >
      <div className="absolute -left-[8px] top-20 h-7 w-[3px] rounded-l bg-[#2D332F]" />
      <div className="absolute -left-[8px] top-32 h-11 w-[3px] rounded-l bg-[#2D332F]" />
      <div className="absolute -right-[8px] top-24 h-12 w-[3px] rounded-r bg-[#2D332F]" />

      <div className="pointer-events-none absolute left-1/2 top-3.5 z-20 flex h-4 w-16 -translate-x-1/2 items-center justify-end rounded-full bg-black px-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#111827] ring-1 ring-[#1F2937]" />
      </div>

      <div className="overflow-hidden rounded-[32px] bg-[#0B1410]">
        <img src={src} alt={alt} className="block h-auto w-full object-cover" />
      </div>
    </div>
  );
}

function AndroidMockup({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[34px] border-[5px] border-[#181B19] bg-[#090B0A] p-2 shadow-2xl ring-1 ring-white/15 ${className}`}
    >
      <div className="absolute -right-[7px] top-24 h-11 w-[3px] rounded-r bg-[#2B302D]" />
      <div className="absolute -right-[7px] top-40 h-7 w-[3px] rounded-r bg-[#2B302D]" />
      <div className="pointer-events-none absolute left-1/2 top-3 z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/15" />

      <div className="overflow-hidden rounded-[26px] bg-[#0B1410]">
        <img src={src} alt={alt} className="block h-auto w-full object-cover" />
      </div>
    </div>
  );
}

function AnimatedSvgTrails() {
  return (
    <svg
      viewBox="0 0 600 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute -inset-8 z-0 h-[115%] w-[115%] opacity-85"
    >
      {/* Solid Emerald Path Drawing In */}
      <motion.path
        d="M35 380 C 120 420, 170 250, 290 270 C 410 290, 440 120, 565 95"
        stroke="url(#emeraldTrail)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.7 }}
        transition={{ duration: 2.2, ease: "easeInOut" }}
      />

      {/* Animated Dotted Path Flowing Continuously */}
      <motion.path
        d="M20 110 C 140 60, 210 190, 320 155 C 430 120, 480 340, 580 300"
        stroke="#10B981"
        strokeWidth="2.5"
        strokeDasharray="6 10"
        strokeLinecap="round"
        initial={{ strokeDashoffset: 120, opacity: 0 }}
        animate={{ strokeDashoffset: 0, opacity: 0.55 }}
        transition={{
          strokeDashoffset: {
            repeat: Infinity,
            duration: 6,
            ease: "linear",
          },
          opacity: { duration: 1 },
        }}
      />

      {/* Outer Dotted Arc */}
      <motion.path
        d="M440 460 C 520 410, 570 310, 560 200"
        stroke="#34D399"
        strokeWidth="2"
        strokeDasharray="4 9"
        strokeLinecap="round"
        initial={{ strokeDashoffset: 80, opacity: 0 }}
        animate={{ strokeDashoffset: 0, opacity: 0.5 }}
        transition={{
          strokeDashoffset: {
            repeat: Infinity,
            duration: 5,
            ease: "linear",
          },
          opacity: { duration: 1.2 },
        }}
      />

      <defs>
        <linearGradient id="emeraldTrail" x1="35" y1="380" x2="565" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#059669" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#10B981" />
          <stop offset="1" stopColor="#34D399" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subError, setSubError] = useState("");
  const [apkUrl, setApkUrl] = useState(DEFAULT_APK_DOWNLOAD_URL);

  useEffect(() => {
    let mounted = true;
    fetch("/api/config/public", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const url = data?.config?.apkDownloadUrl;
        if (mounted && typeof url === "string" && url.trim()) {
          setApkUrl(url.trim());
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubError("");
    if (!email.trim() || !email.includes("@")) {
      setSubError("Please enter a valid email address.");
      return;
    }
    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "landing" }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setSubError(data.error || "Could not subscribe right now.");
        return;
      }
    } catch {
      setSubError("Could not reach the server. Please try again.");
      return;
    }
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-br from-[#FDFCF7] via-[#FBF9F1] to-[#F2ECE0] text-[#11221B]">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-[#10B981] via-[#059669] to-[#047857]"
      />

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#E2DEC9]/80 bg-[#FBF9F1]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#" className="flex items-center gap-2.5">
            <DraftleafLogoMark />
            <span className="text-xl font-extrabold tracking-tight text-[#11221B]">
              Draftleaf
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#52665D] md:flex">
            <a href="#features" className="transition hover:text-[#059669]">
              Features
            </a>
            <a href="#how-it-works" className="transition hover:text-[#059669]">
              How It Works
            </a>
            <a href="#roles" className="transition hover:text-[#059669]">
              Authors & Readers
            </a>
            <a href="#subscribe" className="transition hover:text-[#059669]">
              Subscribe
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#subscribe"
              className="hidden rounded-xl border border-[#E2DEC9] bg-[#F5F0E3] px-3.5 py-2 text-xs font-bold text-[#11221B] transition hover:border-[#059669] sm:inline-flex"
            >
              Subscribe
            </a>
            <a
              href={apkUrl}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] via-[#059669] to-[#047857] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95 active:scale-[0.98]"
            >
              <Download className="h-4 w-4" />
              <span>Get APK</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-5 pt-14 pb-20 md:pt-20 md:pb-28">
        <motion.div
          animate={{ y: [0, -18, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#10B981]/10 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 16, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#059669]/10 blur-3xl"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div className="relative z-10">
            <motion.div
              initial="hidden"
              animate="visible"
              custom={0}
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#059669]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#047857]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Offline Writing Studio & 3D Book Platform</span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              custom={1}
              variants={fadeUp}
              className="text-4xl leading-[1.06] font-extrabold tracking-tight text-[#11221B] sm:text-5xl md:text-6xl"
            >
              Write Offline.{" "}
              <span className="bg-gradient-to-r from-[#10B981] via-[#059669] to-[#047857] bg-clip-text text-transparent">
                Publish in 3D.
              </span>{" "}
              Keep Your Readers.
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={2}
              variants={fadeUp}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#52665D] sm:text-lg"
            >
              Draftleaf is the all-in-one mobile studio built for modern
              storytellers and avid readers. Write chapters offline, polish
              prose with AI Review & Prettier, design bespoke hardcovers, and
              publish directly to an interactive 3D reading feed—complete with
              live impressions, reading depth analytics, and reader donations.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={3}
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                href={apkUrl}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#10B981] via-[#059669] to-[#047857] px-6 py-4 text-base font-bold text-white shadow-lg shadow-[#059669]/25 transition hover:shadow-xl hover:shadow-[#059669]/30"
              >
                <Download className="h-5 w-5" />
                <span>Download Android APK</span>
              </motion.a>

              <motion.a
                href="#subscribe"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#059669]/40 bg-[#F5F0E3] px-6 py-4 text-base font-bold text-[#047857] transition hover:bg-[#059669]/10"
              >
                <Mail className="h-4 w-4" />
                <span>Subscribe for Updates</span>
              </motion.a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={4}
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-6 text-xs font-semibold text-[#52665D]"
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                Free Android Preview APK
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#059669]" />
                Protected In-App Publishing
              </span>
              <span className="flex items-center gap-1.5">
                <Smartphone className="h-4 w-4 text-[#059669]" />
                Automatic Cloud Sync
              </span>
            </motion.div>
          </div>

          {/* Tilted Dual Mockup Stage with Animated SVG Solid & Dotted Paths */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-lg items-center justify-center rounded-[36px] bg-[#0B1410] px-6 py-12 shadow-2xl ring-1 ring-[#21382E]"
          >
            <AnimatedSvgTrails />

            <motion.div
              initial={{ opacity: 0, x: -30, y: 24, rotate: -8 }}
              animate={{ opacity: 1, x: 0, y: [18, 10, 18], rotate: -6 }}
              transition={{
                opacity: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                x: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                rotate: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              }}
              whileHover={{ y: 4, rotate: -4, scale: 1.03 }}
              className="relative z-10 w-[185px] sm:w-[215px]"
            >
              <IPhoneMockup
                src="/screenshots/books.jpg"
                alt="Draftleaf Books Binder on iPhone"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30, y: -10, rotate: 4 }}
              animate={{ opacity: 1, x: 0, y: [-12, -20, -12], rotate: 3 }}
              transition={{
                opacity: { duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] },
                x: { duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] },
                rotate: { duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 5.5, delay: 0.4, repeat: Infinity, ease: "easeInOut" },
              }}
              whileHover={{ y: -24, rotate: 1, scale: 1.03 }}
              className="relative z-20 -ml-10 w-[200px] sm:-ml-8 sm:w-[235px]"
            >
              <AndroidMockup
                src="/screenshots/editor.jpg"
                alt="Draftleaf WYSIWYG Editor on Android"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Live App Screens Showcase */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="mb-10 text-center"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[#059669]">
              Inside the App
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#11221B] sm:text-3xl">
              Crafted for Focused Writing & Immersive Reading
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#52665D]">
              Every screen is designed for speed, offline reliability, and
              editorial elegance.
            </p>
          </motion.div>

          <div className="grid items-center justify-items-center gap-8 md:grid-cols-3">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <div className="w-[215px]">
                <IPhoneMockup
                  src="/screenshots/books.jpg"
                  alt="Offline Binder & Auto-Sync"
                />
              </div>
              <p className="text-sm font-bold text-[#11221B]">
                Offline Binder & Live Metrics
              </p>
              <p className="max-w-[230px] text-xs text-[#52665D]">
                Search books, filter by genre, and tap the metrics bar for
                impressions & read depth.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={1}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <div className="w-[215px]">
                <AndroidMockup
                  src="/screenshots/new-book.jpg"
                  alt="New Book Configuration"
                />
              </div>
              <p className="text-sm font-bold text-[#11221B]">
                Custom Structure & Chapter Styles
              </p>
              <p className="max-w-[230px] text-xs text-[#52665D]">
                Pick Chapters Only or Chapters & Scenes, 5 chapter styles, and
                enable reader donations.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={2}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <div className="w-[215px]">
                <AndroidMockup
                  src="/screenshots/editor.jpg"
                  alt="Word-Style Editor & Prettier"
                />
              </div>
              <p className="text-sm font-bold text-[#11221B]">
                AI Review, Prettier & Dictation
              </p>
              <p className="max-w-[230px] text-xs text-[#52665D]">
                Format cleanly with WYSIWYG tools, AI paragraph restructuring,
                and voice dictation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-t border-[#E2DEC9] bg-[#F5F0E3]/60 px-5 py-20"
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[#059669]">
              Simple 3-Step Workflow
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#11221B] sm:text-4xl">
              From First Idea to Live 3D Book
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx}
                variants={fadeUp}
                whileHover={{ y: -5, borderColor: "rgba(5, 150, 105, 0.45)" }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="rounded-2xl border border-[#E2DEC9] bg-[#FBF9F1] p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <span className="inline-block rounded-lg bg-[#059669]/12 px-2.5 py-1 text-xs font-extrabold text-[#059669]">
                  STEP {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#11221B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52665D]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="border-t border-[#E2DEC9] px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[#059669]">
              Everything Inside One App
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#11221B] sm:text-4xl">
              Built for Storytellers & Readers
            </h2>
            <p className="mt-3 text-sm text-[#52665D] sm:text-base">
              Draftleaf replaces fragmented docs, cover apps, and external
              links with one cohesive platform.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={idx}
                  variants={fadeUp}
                  whileHover={{ y: -5, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="group rounded-2xl border border-[#E2DEC9] bg-[#F5F0E3]/70 p-6 transition-colors hover:border-[#059669]/50 hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#059669]/15 text-[#059669] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#11221B]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52665D]">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Author vs Reader Modes */}
      <section id="roles" className="px-5 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="rounded-3xl border border-[#E2DEC9] bg-[#F5F0E3] p-8 transition-shadow hover:shadow-lg"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#059669]/15 px-3 py-1 text-xs font-bold text-[#047857]">
                <Feather className="h-3.5 w-3.5" />
                <span>Author Mode</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#11221B]">
                Write, Design & Earn
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#52665D]">
                <li className="flex items-start gap-2.5">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>
                    Choose <strong>Chapters Only</strong> or{" "}
                    <strong>Chapters & Scenes</strong>, plus 5 chapter typography
                    styles.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>
                    Run whole-book AI Review, AI Segmentation, Title Suggestions,
                    and AI Prettier formatting.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>
                    Track impressions & reading depth and withdraw donations in
                    USD, NGN, EUR, GBP, or CAD.
                  </span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={1}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="rounded-3xl border border-[#21382E] bg-[#0B1410] p-8 text-[#F5F2E8] transition-shadow hover:shadow-xl"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#10B981]/20 px-3 py-1 text-xs font-bold text-[#34D399]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Reader Mode</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white">
                Discover & Read in 3D
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#8FA89C]">
                <li className="flex items-start gap-2.5">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>
                    Search and filter the Story Feed by genre, explore author
                    profiles, and browse all their published books.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>
                    Flip through books with 3D page animations, jump to any
                    chapter or page, react, and post star reviews.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Coffee className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>
                    Support your favorite writers directly with Buy me Coffee,
                    Phone, or Laptop gifts.
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Subscribe CTA Section */}
      <section id="subscribe" className="px-5 pb-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mx-auto max-w-5xl rounded-3xl border border-[#E2DEC9] bg-[#F5F0E3] p-8 shadow-sm md:p-12"
        >
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#059669]/12 px-3 py-1 text-xs font-bold text-[#047857]">
                <Mail className="h-3.5 w-3.5" />
                <span>Stay Updated</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#11221B] sm:text-3xl">
                Subscribe for New Releases & iOS Launch Alerts
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52665D]">
                Get notified when new hardcover layouts, AI writing tools,
                featured stories, and the upcoming iOS release drop.
              </p>
            </div>

            <div>
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3 rounded-2xl border border-[#059669]/30 bg-[#059669]/10 p-4 text-sm font-bold text-[#047857]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#059669]" />
                  <span>
                    You're subscribed! We'll keep you posted on Draftleaf
                    updates and featured releases.
                  </span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2.5">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address..."
                      className="flex-1 rounded-xl border border-[#E2DEC9] bg-[#FBF9F1] px-4 py-3.5 text-sm font-medium text-[#11221B] outline-none transition focus:border-[#059669]"
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] via-[#059669] to-[#047857] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                  {subError && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs font-semibold text-red-600"
                    >
                      {subError}
                    </motion.p>
                  )}
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Download CTA */}
      <section id="download" className="px-5 pb-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-[#10B981] via-[#059669] to-[#047857] p-8 text-center text-white shadow-xl md:p-14"
        >
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to Write or Read Your Next Story?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-emerald-50 sm:text-base">
            Download the Draftleaf Android APK and start drafting offline or
            exploring 3D published books today.
          </p>
          <div className="mt-8 flex justify-center">
            <motion.a
              href={apkUrl}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-[#0B1410] px-7 py-4 text-base font-bold text-white shadow-lg transition hover:bg-[#13221C]"
            >
              <Download className="h-5 w-5 text-[#10B981]" />
              <span>Download Draftleaf APK</span>
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2DEC9] px-5 py-8 text-center text-xs text-[#52665D]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2">
            <DraftleafLogoMark />
            <span className="font-bold text-[#11221B]">Draftleaf Press</span>
          </div>
          <p>© {new Date().getFullYear()} Draftleaf. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
