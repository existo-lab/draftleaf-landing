"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Coffee,
  Download,
  Feather,
  Layers,
  MessageSquare,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  WifiOff,
} from "lucide-react";

const APK_DOWNLOAD_URL =
  "https://expo.dev/artifacts/eas/dwbpGtmizdZboW34heC_03auJ9xCckbM3Jl3QSMyf_Y.apk";

const FEATURES = [
  {
    icon: WifiOff,
    title: "Offline-First Writing Studio",
    desc: "Write chapters and scenes anywhere without internet. Every word saves locally and auto-syncs the moment you reconnect.",
  },
  {
    icon: Sparkles,
    title: "AI Story Review & Prettier",
    desc: "Catch grammar, expression, and punctuation issues ranked by severity, approve edits like commits, and clean spacing in one tap.",
  },
  {
    icon: Palette,
    title: "8 Hardcover & 6 TOC Styles",
    desc: "Design custom hardcovers with 8 editorial layouts, a 2-color picker, and 6 Table of Contents templates plus 5 chapter formats.",
  },
  {
    icon: BookOpen,
    title: "3D Page-Flipping Reader",
    desc: "Readers experience your custom front cover, 3D page-turning physics, jump-to-chapter navigation, and back-cover blurb.",
  },
  {
    icon: BarChart3,
    title: "Live Impressions & Read Depth",
    desc: "Real-time Socket.IO alerts and analytics tracking impressions, reads, reading time, completion depth, likes, and reviews.",
  },
  {
    icon: Wallet,
    title: "Reader Donations & Wallet",
    desc: "Accept Buy me Coffee, Phone, or Laptop gifts from readers and withdraw earnings in USD, NGN, EUR, GBP, or CAD.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function DraftleafLogoMark() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" fill="#0B1410" />
      <path
        d="M18 14V50M24 14H34C42.8366 14 48 20.5 48 32C48 43.5 42.8366 50 34 50H24V14Z"
        stroke="#10B981"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 20H33C38.5 20 42 24.5 42 32C42 39.5 38.5 44 33 44H24"
        stroke="#34D399"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDFCF7] via-[#FBF9F1] to-[#F2ECE0] text-[#11221B]">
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
            <a href="#roles" className="transition hover:text-[#059669]">
              Authors & Readers
            </a>
            <a href="#download" className="transition hover:text-[#059669]">
              Download
            </a>
          </nav>

          <a
            href={APK_DOWNLOAD_URL}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] via-[#059669] to-[#047857] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95 active:scale-[0.98]"
          >
            <Download className="h-4 w-4" />
            <span>Get APK</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-5 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#10B981]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#059669]/10 blur-3xl" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.div
              initial="hidden"
              animate="visible"
              custom={0}
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#059669]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#047857]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Mobile Writing Studio & 3D Book Platform</span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              custom={1}
              variants={fadeUp}
              className="text-4xl leading-[1.08] font-extrabold tracking-tight text-[#11221B] sm:text-5xl md:text-6xl"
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
              Draftleaf empowers writers to draft books offline, polish prose with
              AI Review, design bespoke hardcovers, and publish straight to an
              interactive 3D book feed—with live reading analytics, reviews, and
              reader donations built right in.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={3}
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={APK_DOWNLOAD_URL}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#10B981] via-[#059669] to-[#047857] px-6 py-4 text-base font-bold text-white shadow-lg shadow-[#059669]/25 transition hover:translate-y-[-1px] active:scale-[0.98]"
              >
                <Download className="h-5 w-5" />
                <span>Download Android APK</span>
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#E2DEC9] bg-[#F5F0E3] px-6 py-4 text-base font-bold text-[#11221B] transition hover:border-[#059669]/50"
              >
                <span>Explore Features</span>
              </a>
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
                Author Seal Protected
              </span>
              <span className="flex items-center gap-1.5">
                <Smartphone className="h-4 w-4 text-[#059669]" />
                Offline Auto-Sync
              </span>
            </motion.div>
          </div>

          {/* Interactive 3D Hardcover Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="rounded-3xl border border-[#E2DEC9] bg-[#0B1410] p-6 text-[#F5F2E8] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#21382E] pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8FA89C]">
                    3D Book Preview
                  </span>
                </div>
                <span className="rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#34D399]">
                  Draftleaf Press
                </span>
              </div>

              <motion.div
                whileHover={{ rotateY: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="mx-auto my-6 aspect-[2/3] max-w-[230px] rounded-2xl border-2 border-[#10B981] bg-gradient-to-br from-[#13221C] to-[#0B1410] p-5 shadow-xl flex flex-col justify-between"
              >
                <div className="h-1 w-12 rounded-full bg-[#10B981]" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#10B981]">
                    Fiction · Hardcover
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold leading-tight text-[#FBF9F1]">
                    The Emerald Manuscript
                  </h3>
                  <p className="mt-1.5 text-xs text-[#8FA89C]">
                    Swipe pages in real 3D with custom drop caps & TOC styles.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#34D399]">
                    By Elena Vance
                  </p>
                  <p className="text-[10px] text-[#8FA89C]">Draftleaf Press</p>
                </div>
              </motion.div>

              <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                <div className="rounded-xl bg-[#13221C] p-2.5">
                  <p className="text-sm font-extrabold text-[#10B981]">1.4k</p>
                  <p className="text-[10px] text-[#8FA89C]">Impressions</p>
                </div>
                <div className="rounded-xl bg-[#13221C] p-2.5">
                  <p className="text-sm font-extrabold text-[#10B981]">84%</p>
                  <p className="text-[10px] text-[#8FA89C]">Read Depth</p>
                </div>
                <div className="rounded-xl bg-[#13221C] p-2.5">
                  <p className="text-sm font-extrabold text-[#10B981]">$150</p>
                  <p className="text-[10px] text-[#8FA89C]">Reader Gifts</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="border-t border-[#E2DEC9] bg-[#F5F0E3]/60 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#059669]">
              Everything Inside One App
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#11221B] sm:text-4xl">
              Built for Modern Storytellers & Readers
            </h2>
            <p className="mt-3 text-sm text-[#52665D] sm:text-base">
              From your very first sentence offline to live 3D publishing and
              reader support—no external apps or complicated tools needed.
            </p>
          </div>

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
                  className="rounded-2xl border border-[#E2DEC9] bg-[#FBF9F1] p-6 transition hover:border-[#059669]/50 hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#059669]/12 text-[#059669]">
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
      <section id="roles" className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0}
              variants={fadeUp}
              className="rounded-3xl border border-[#E2DEC9] bg-[#F5F0E3] p-8"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#059669]/15 px-3 py-1 text-xs font-bold text-[#047857]">
                <Feather className="h-3.5 w-3.5" />
                <span>Author Mode</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#11221B]">
                Write, Design & Monetize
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
                    and Prettier formatting.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>
                    Track impressions & reading depth and withdraw donations in
                    your preferred currency.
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
              className="rounded-3xl border border-[#21382E] bg-[#0B1410] p-8 text-[#F5F2E8]"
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
                    profiles, and see all their books.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>
                    Flip through books with 3D page animations, jump to any
                    chapter, react, and post star reviews.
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
            <a
              href={APK_DOWNLOAD_URL}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-[#0B1410] px-7 py-4 text-base font-bold text-white shadow-lg transition hover:bg-[#13221C] active:scale-[0.98]"
            >
              <Download className="h-5 w-5 text-[#10B981]" />
              <span>Download Draftleaf APK</span>
            </a>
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
