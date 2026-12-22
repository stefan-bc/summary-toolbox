import { useEffect, useRef, useState } from "react";
import { Check, Copy, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { LENGTH, LINES, POINTS, clock } from "./content.js";
import { AddToChrome, Section, link, useDark, wrap } from "./parts.jsx";

const time = "text-time tabular-nums";
const panel = "rounded-xl border bg-card p-4 shadow-lift sm:p-8";
const gap = "pt-24 sm:pt-32 lg:pt-48";

function Hero() {
  return (
    <section className={cn(wrap, "grid gap-x-8 pt-12 sm:pt-20 lg:grid-cols-12")}>
      <h1 className="type-4 -ml-[0.04em] lg:col-span-12">YouTube transcripts and summaries</h1>
      <div className="mt-8 lg:col-span-8 lg:col-start-5 lg:mt-14">
        <p className="type-1">Free Chrome extension. Also&nbsp;summarises web pages.</p>
        <div className="mt-8"><AddToChrome /></div>
      </div>
    </section>
  );
}

const CLIPS = { video: ["Video", "Summarising a video"], page: ["Web page", "Summarising a web page"], search: ["Search", "Searching a transcript"] };

/** The real extension, recorded. Plays only while in view and stays still for people who ask for less motion. */
function Clips() {
  const video = useRef(null), dark = useDark();
  const [clip, setClip] = useState("video"), [ready, setReady] = useState(false), [seen, setSeen] = useState(false), [playing, setPlaying] = useState(false);
  const src = `./clips/${clip}-${dark ? "dark" : "light"}`;
  useEffect(() => {
    setReady(true);
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    o.observe(video.current);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (seen && playing) video.current.play().catch((e) => { if (e.name === "NotAllowedError") setPlaying(false); });
    else video.current.pause();
  }, [seen, playing, src, ready]);
  const next = () => { const all = Object.keys(CLIPS); setClip(all[(all.indexOf(clip) + 1) % all.length]); };
  return (
    <section aria-label="The extension in use" className={cn(wrap, "pt-16 lg:pt-24")}>
      <div className="mb-4 flex items-center justify-between">
        <Tabs value={clip} onValueChange={setClip}>
          <TabsList variant="line" className="-ml-3 h-11! gap-0 p-0" aria-label="Choose a recording">
            {Object.entries(CLIPS).map(([id, [name]]) => <TabsTrigger key={id} value={id} className="h-11 px-3 text-base font-normal data-active:font-bold after:bottom-0! after:inset-x-3!">{name}</TabsTrigger>)}
          </TabsList>
        </Tabs>
        <Button variant="ghost" className="size-11 [&_svg]:size-5!" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause className="fill-current" /> : <Play className="fill-current" />}</Button>
      </div>
      {/* The popup is on the right of every recording, so a phone shows that side, large enough to read. */}
      <video ref={video} src={ready ? `${src}.mp4` : undefined} poster={`${src}.webp`} muted playsInline preload="metadata" onEnded={next} aria-label={`Recording: ${CLIPS[clip][1]}`}
        className="aspect-square w-full rounded-xl border object-cover shadow-lift object-right-top sm:aspect-[12/7]" />
    </section>
  );
}

/** Marks every match, as the extension does. */
const Marked = ({ text, find }) => {
  const at = find ? text.toLowerCase().indexOf(find.toLowerCase()) : -1;
  return at < 0 ? text : <>{text.slice(0, at)}<mark className="rounded-xs bg-time-tint text-foreground">{text.slice(at, at + find.length)}</mark><Marked text={text.slice(at + find.length)} find={find} /></>;
};

function Transcript() {
  const [find, setFind] = useState("water"), [now, setNow] = useState(75), [copied, setCopied] = useState(false);
  const word = find.trim(), rows = LINES.filter(([, t]) => t.toLowerCase().includes(word.toLowerCase()));
  const copy = async () => { try { await navigator.clipboard.writeText(LINES.map(([s, t]) => `[${clock(s)}] ${t}`).join("\n")); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* the text can still be selected */ } };
  return (
    <Section name="Transcript" className={gap}>
      <p className="max-w-[56ch]">Search the transcript and click a time to jump to it in the video. Copy it, or download it as TXT or SRT.</p>
      <div className={cn(panel, "mt-8")}>
        <div className="flex gap-3">
          <Input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Search the transcript" aria-label="Search the transcript" className="h-12 px-4 text-base md:text-base" />
          <Button variant="outline" onClick={copy} className="h-12 px-4 text-base font-bold" aria-live="polite">{copied ? <Check /> : <Copy />}{copied ? "Copied" : <>Copy<span className="max-sm:sr-only"> transcript</span></>}</Button>
        </div>
        <div className="mt-6 flex items-center gap-4 tabular-nums">
          <span>{clock(now)}</span>
          <div className="h-1 flex-1 bg-border" aria-hidden="true"><div className="h-full bg-now transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(now / LENGTH) * 100}%` }} /></div>
          <span className="text-muted-foreground">{clock(LENGTH)}</span>
        </div>
        <p role="status" className="mt-6 text-muted-foreground">{rows.length ? `${rows.length} of ${LINES.length} lines` : `No results for "${word}"`}</p>
        <ul className="mt-2 h-[17.5rem] overflow-y-auto border-t" tabIndex={0} aria-label="Transcript">
          {rows.map(([s, t]) => (
            <li key={s} className="flex items-baseline border-b last:border-0">
              <button type="button" onClick={() => setNow(s)} aria-label={`Go to ${clock(s)}`} aria-current={s === now ? "true" : undefined} className={cn(time, "min-h-14 w-16 shrink-0 cursor-pointer text-left hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring sm:w-24", s === now && "font-bold")}>{clock(s)}</button>
              <span className={cn("py-3.5", s === now && "font-bold")}><Marked text={t} find={word} /></span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Summary() {
  return (
    <Section name="Summary" className={gap}>
      <p className="max-w-[56ch]">Five to seven points. For videos, each point has its time. Copy the summary, or save it to Obsidian or Notion.</p>
      <ol className={cn(panel, "mt-8 py-0! sm:py-0!")}>
        {POINTS.map(([s, t]) => <li key={s} className="flex items-baseline border-b py-4 last:border-0 lg:py-5"><span className={cn(time, "w-16 shrink-0 sm:w-24")}>{clock(s)}</span><span className="type-1 font-bold">{t}</span></li>)}
      </ol>
      <p className="mt-6 max-w-[56ch]">Summaries need an API key from Anthropic, DeepSeek, Google Gemini, Groq, Mistral, OpenAI or OpenRouter. <a href="help#api-key" className={link}>Add a key</a></p>
    </Section>
  );
}

function Privacy() {
  return (
    <Section name="Privacy" className={cn(gap, "pb-24 sm:pb-32 lg:pb-48")}>
      <p className="max-w-[56ch]">No account and no tracking. When you summarise, the text goes to your AI provider. API keys are stored on your computer. <a href="privacy" className={link}>Privacy policy</a></p>
    </Section>
  );
}

export default function Home() {
  return <main><Hero /><Clips /><Transcript /><Summary /><Privacy /></main>;
}
