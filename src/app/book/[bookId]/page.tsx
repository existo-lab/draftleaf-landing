"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { BookOpen, Download } from "lucide-react";

const DEFAULT_APK_DOWNLOAD_URL =
  "https://expo.dev/artifacts/eas/dwbpGtmizdZboW34heC_03auJ9xCckbM3Jl3QSMyf_Y.apk";

export default function ShareBookRedirectPage() {
  const params = useParams<{ bookId: string }>();
  const rawBookId = params?.bookId || "";
  const deepLink = `draftleaf://book/${encodeURIComponent(rawBookId)}`;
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

  useEffect(() => {
    if (!rawBookId) return;
    window.location.href = deepLink;
    const timer = setTimeout(() => {
      window.location.href = "/";
    }, 1800);
    return () => clearTimeout(timer);
  }, [rawBookId, deepLink]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#FDFCF7] via-[#FBF9F1] to-[#F2ECE0] p-6 text-[#11221B]">
      <div className="w-full max-w-md rounded-3xl border border-[#E2DEC9] bg-[#F5F0E3] p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#059669]/15 text-[#059669]">
          <BookOpen className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#11221B]">
          Opening in Draftleaf...
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#52665D]">
          If the Draftleaf app is installed on your phone, this story will open
          automatically. Otherwise, download the Android APK below.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={deepLink}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#10B981] via-[#059669] to-[#047857] px-5 py-3.5 text-sm font-bold text-white shadow-md"
          >
            <BookOpen className="h-4 w-4" />
            <span>Open in Draftleaf App</span>
          </a>

          <a
            href={apkUrl}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#059669] bg-[#FBF9F1] px-5 py-3.5 text-sm font-bold text-[#059669]"
          >
            <Download className="h-4 w-4" />
            <span>Download Draftleaf APK</span>
          </a>

          <Link
            href="/"
            className="mt-1 text-xs font-semibold text-[#52665D] underline"
          >
            Explore Draftleaf
          </Link>
        </div>
      </div>
    </div>
  );
}
