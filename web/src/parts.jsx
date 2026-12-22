import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { GITHUB, STORE } from "./content.js";

export const wrap = "mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12";
export const link = "underline decoration-1 underline-offset-4 hover:decoration-2";
const big = "h-12 rounded-lg px-6 text-base font-bold";

const watch = (cb) => { const o = new MutationObserver(cb); o.observe(document.documentElement, { attributeFilter: ["class"] }); return () => o.disconnect(); };
export const useDark = () => useSyncExternalStore(watch, () => document.documentElement.classList.contains("dark"), () => false);

function ThemeButton() {
  const dark = useDark();
  const flip = () => { const next = !dark; document.documentElement.classList.toggle("dark", next); try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* the choice lasts until the page closes */ } };
  return <Button variant="ghost" onClick={flip} className="size-11 [&_svg]:size-5!" aria-label={dark ? "Light theme" : "Dark theme"}>{dark ? <Sun /> : <Moon />}</Button>;
}

export const AddToChrome = ({ className }) => <a href={STORE} className={cn(buttonVariants(), big, className)}>Add to Chrome</a>;

export function Header({ page }) {
  const item = "flex min-h-11 items-center rounded-lg px-3 hover:bg-muted max-sm:px-2";
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <nav aria-label="Main" className={cn(wrap, "flex h-16 items-center gap-1")}>
        <a href="./" className="mr-auto flex min-h-11 items-center gap-3 font-bold"><img src="./icon.png" alt="" width="28" height="28" className="size-7" /><span className="max-[24rem]:sr-only">Summary Toolbox</span></a>
        <a href="help" aria-current={page === "help" ? "page" : undefined} className={item}>Help</a>
        <a href={GITHUB} className={cn(item, "max-sm:hidden")}>GitHub</a>
        <ThemeButton />
        <AddToChrome className="ml-2 h-11 px-4 max-md:hidden" />
      </nav>
    </header>
  );
}

export function Footer() {
  const item = "flex min-h-11 items-center hover:underline hover:underline-offset-4";
  return (
    <footer className="border-t">
      <div className={cn(wrap, "flex flex-wrap gap-x-8 py-8")}>
        <span className="mr-auto flex min-h-11 items-center font-bold max-sm:w-full">Summary Toolbox</span>
        <a href="help" className={item}>Help</a>
        <a href="privacy" className={item}>Privacy</a>
        <a href={GITHUB} className={item}>GitHub</a>
        <a href={`${GITHUB}/issues`} className={item}>Report a bug</a>
        <a href="https://buymeacoffee.com/stefanvca" className={item}>Buy me a coffee</a>
      </div>
    </footer>
  );
}

/** Every section hangs on the same line: its name in the first four columns, its content from the fifth. */
export const Section = ({ name, children, className }) => (
  <section className={cn(wrap, className)}>
    <div className="grid gap-x-8 gap-y-6 border-t border-foreground pt-4 lg:grid-cols-12">
      <h2 className="type-2 -ml-[0.03em] lg:col-span-4">{name}</h2>
      <div className="min-w-0 lg:col-span-8 lg:pt-2">{children}</div>
    </div>
  </section>
);
