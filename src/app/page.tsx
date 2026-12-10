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
      className={`relative rounded-[44px] border-[6px] border-[#1F2421] bg-[#0B0E0C] p-2.5 shadow-2xl ring-1 ring-white/15 ${className}`}
    >
      {/* Side hardware buttons */}
      <div className="absolute -left-[9px] top-24 h-8 w-[3px] rounded-l bg-[#2D332F]" />
      <div className="absolute -left-[9px] top-36 h-12 w-[3px] rounded-l bg-[#2D332F]" />
      <div className="absolute -right-[9px] top-28 h-14 w-[3px] rounded-r bg-[#2D332F]" />

      {/* Dynamic Island */}
      <div className="pointer-events-none absolute left-1/2 top-4 z-20 flex h-5 w-20 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2">
        <span className="h-2 w-2 rounded-full bg-[#111827] ring-1 ring-[#1F2937]" />
      </div>

      <div className="overflow-hidden rounded-[34px] bg-[#0B1410]">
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
      className={`relative rounded-[34px] border-[5px] border-[#181B19] bg-[#090B0A] p-2 shadow-2xl ring-1 ring-white/10 ${className}`}
    >
      {/* Right volume + power buttons */}
      <div className="absolute -right-[8px] top-24 h-12 w-[3px] rounded-r bg-[#2B302D]" />
      <div className="absolute -right-[8px] top-40 h-7 w-[3px] rounded-r bg-[#2B302D]" />

      {/* Center punch-hole camera */}
      <div className="pointer-events-none absolute left-1/2 top-3.5 z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/15" />

      <div className="overflow-hidden rounded-[26px] bg-[#0B1410]">
        <img src={src} alt={alt} className="block h-auto w-full object-cover" />
      </div>
    </div>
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

          {/* Dual Real iPhone + Android Mockups with App Screenshots */}
          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center pt-4 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, x: -24, y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="z-10 w-[215px] sm:w-[245px]"
            >
              <IPhoneMockup
                src="/screenshots/books.jpg"
                alt="Draftleaf Your Books Binder on iPhone"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24, y: 28 }}
              animate={{ opacity: 1, x: 0, y: 20 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: 10 }}
              className="-ml-12 w-[205px] sm:-ml-10 sm:w-[235px]"
            >
              <AndroidMockup
                src="/screenshots/editor.jpg"
                alt="Draftleaf WYSIWYG Editor on Android"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Live App Screens Showcase */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#059669]">
              Inside Draftleaf
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#11221B] sm:text-3xl">
              Designed for Effortless Mobile Writing
            </h2>
          </div>

          <div className="grid items-center justify-items-center gap-8 md:grid-cols-3">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0}
              variants={fadeUp}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-[220px]">
                <IPhoneMockup
                  src="/screenshots/books.jpg"
                  alt="Your Books & Auto-Sync"
                />
              </div>
              <p className="text-sm font-bold text-[#11221B]">
                Offline Binder & Auto-Sync
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={1}
              variants={fadeUp}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-[220px]">
                <AndroidMockup
                  src="/screenshots/new-book.jpg"
                  alt="New Book Configuration"
                />
              </div>
              <p className="text-sm font-bold text-[#11221B]">
                Chapter Formats & Donations
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={2}
              variants={fadeUp}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-[220px]">
                <AndroidMockup
                  src="/screenshots/editor.jpg"
                  alt="Word-Style Editor & Prettier"
                />
              </div>
              <p className="text-sm font-bold text-[#11221B]">
                AI Review, Prettier & Dictate
              </p>
            </motion.div>
          </div>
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
