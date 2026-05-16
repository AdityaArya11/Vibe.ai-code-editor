import { Button } from "@/components/ui/button";
import { ArrowUpRight, Sparkles, Code2, Zap, Terminal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="z-20 flex flex-col items-center justify-start min-h-screen py-6 px-4">
      {/* Top Announcement Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold tracking-wide backdrop-blur-md mb-6 animate-pulse">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Next-Gen In-Browser AI Coding & Execution Workspace</span>
      </div>

      <div className="flex flex-col justify-center items-center my-2 max-w-4xl text-center">
        <div className="relative mb-6">
          <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-rose-500 to-amber-500 rounded-full blur-xl opacity-30 dark:opacity-40 animate-tilt"></div>
          <Image src={"/hero.svg"} alt="ViBee AI Code Hero" height={460} width={460} className="relative drop-shadow-2xl" priority />
        </div>
        
        <h1 className="z-20 text-5xl sm:text-7xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-violet-600 via-rose-500 to-amber-500 dark:from-violet-400 dark:via-rose-400 dark:to-amber-400 tracking-tight leading-[1.2]">
          Build & Vibe Code with AI Intelligence
        </h1>
      </div>

      <p className="mt-4 text-base sm:text-xl text-center text-zinc-600 dark:text-zinc-300 px-4 max-w-2xl font-normal leading-relaxed">
        <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">ViBee AI Code</strong> is a high-performance web IDE that combines real-time WebContainers, Monaco code editing, and intelligent AI assistance in your browser.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 mt-8 mb-12">
        <Link href={"/dashboard"}>
          <Button size={"lg"} className="h-12 px-8 rounded-full font-semibold text-base bg-gradient-to-r from-violet-600 to-rose-600 hover:from-violet-700 hover:to-rose-700 text-white shadow-lg shadow-violet-500/25 transition-all duration-300 transform hover:-translate-y-0.5">
            Launch Workspace
            <ArrowUpRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </div>

      {/* Feature Highlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl w-full mt-4">
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md hover:border-violet-500/50 transition-all duration-300">
          <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-4">
            <Code2 className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg mb-1 text-zinc-900 dark:text-zinc-100">Multi-Stack Starters</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Spin up React, Next.js, Vue, Express, Hono, or Angular templates in seconds.</p>
        </div>

        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md hover:border-rose-500/50 transition-all duration-300">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg mb-1 text-zinc-900 dark:text-zinc-100">Instant AI Copilot</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Context-aware code completion, refactoring, and AI side-panel assistance.</p>
        </div>

        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md hover:border-amber-500/50 transition-all duration-300">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
            <Terminal className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg mb-1 text-zinc-900 dark:text-zinc-100">WebContainer Runtime</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Run Node.js, terminal commands, and live previews directly inside your browser.</p>
        </div>
      </div>
    </div>
  );
}
