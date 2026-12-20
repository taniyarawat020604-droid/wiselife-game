"use client";

import { useState } from "react";
import { Download, Share2, Link2, Check } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { generateScorecard } from "@/lib/scorecard";
import type { GameResult } from "@/types/game";

const CHALLENGE_URL = "https://wiselife.in/yoga-challenge";
const WHATSAPP_ICON = "🟢";

export function ShareButtons({ result, playerName }: { result: GameResult; playerName: string }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [canNativeShare] = useState(
    () => typeof navigator !== "undefined" && typeof navigator.share === "function"
  );

  const shareText = `I scored ${Math.round(result.percentScore)}/100 on the WiseLife 60-Second Yoga Challenge and earned "${result.category}"! Can you beat my score?`;

  async function handleDownload() {
    setBusy("download");
    try {
      const blob = await generateScorecard(result, playerName);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "wiselife-yoga-scorecard.png";
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(null);
    }
  }

  async function handleNativeShare() {
    setBusy("share");
    try {
      const blob = await generateScorecard(result, playerName);
      const file = new File([blob], "wiselife-yoga-scorecard.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "WiseLife 60-Second Yoga Challenge", text: shareText });
      } else {
        await navigator.share({ title: "WiseLife 60-Second Yoga Challenge", text: shareText, url: CHALLENGE_URL });
      }
    } catch {
      // user cancelled share sheet — no action needed
    } finally {
      setBusy(null);
    }
  }

  function handleWhatsApp() {
    const text = encodeURIComponent(`${shareText} ${CHALLENGE_URL}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  }

  async function handleCopyLink() {
    await navigator.clipboard.writeText(CHALLENGE_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        <Button size="lg" onClick={handleDownload} disabled={busy === "download"} className="flex-1 min-w-[160px]">
          <Download size={18} />
          {busy === "download" ? "Preparing…" : "Download Scorecard"}
        </Button>

        {canNativeShare ? (
          <Button size="lg" variant="secondary" onClick={handleNativeShare} disabled={busy === "share"} className="flex-1 min-w-[160px]">
            <Share2 size={18} />
            Share My Score
          </Button>
        ) : (
          <Button size="lg" variant="secondary" onClick={handleWhatsApp} className="flex-1 min-w-[160px]">
            <span className="text-base leading-none">{WHATSAPP_ICON}</span>
            Share on WhatsApp
          </Button>
        )}
      </div>

      <Button variant="ghost" onClick={handleCopyLink} className="self-center">
        {copied ? <Check size={16} /> : <Link2 size={16} />}
        {copied ? "Link copied" : "Copy challenge link"}
      </Button>

      <p className="text-center text-xs text-charcoal/45 max-w-xs mx-auto leading-relaxed">
        Instagram doesn&apos;t allow posting directly to Stories from the web —
        download your scorecard above and share it from your camera roll.
      </p>
    </div>
  );
}
