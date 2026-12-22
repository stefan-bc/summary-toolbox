import { cn } from "@/lib/utils";
import { GITHUB, STORE } from "./content.js";
import { link, wrap } from "./parts.jsx";

const A = (p) => <a {...p} className={link} />;
const Code = ({ children }) => <code className="rounded-xs bg-muted px-1.5 py-0.5 font-mono text-base wrap-anywhere">{children}</code>;
const Steps = ({ children }) => <ol className="list-decimal space-y-3 pl-6 marker:text-muted-foreground">{children}</ol>;
/** What on the left, details on the right, a line between. */
const Rows = ({ rows }) => <dl className="border-b">{rows.map(([k, v], i) => <div key={i} className="grid gap-x-8 gap-y-1 border-t py-4 sm:grid-cols-3"><dt className="font-bold">{k}</dt><dd className="sm:col-span-2">{v}</dd></div>)}</dl>;

const HELP = {
  title: "Help",
  parts: [
    ["install", "Install", <Steps>
      <li>Add Summary Toolbox from the <A href={STORE}>Chrome Web Store</A>.</li>
      <li>Click the puzzle icon in Chrome's toolbar and pin Summary Toolbox.</li>
    </Steps>],
    ["api-key", "API key", <>
      <p>Only summaries need a key. Your provider may charge for them.</p>
      <Steps>
        <li>Create a key with Anthropic, DeepSeek, Google Gemini, Groq, Mistral, OpenAI or OpenRouter.</li>
        <li>In the extension, open Settings, then AI provider.</li>
        <li>Select the provider and paste the key.</li>
      </Steps>
    </>],
    ["options", "Options", <Rows rows={[
      ["Custom instruction", "Tells the AI what to focus on, such as \"key points for beginners\". It clears on the next page unless you click the lock."],
      ["Auto", "Summarises when you open the extension. Off by default."],
    ]} />],
    ["obsidian", "Obsidian", <>
      <Steps>
        <li>Install the <A href="https://github.com/Vinzent03/obsidian-advanced-uri">Advanced URI</A> plugin in Obsidian.</li>
        <li>In the extension's Settings, enter your vault name and a file path, such as <Code>Inbox/YouTube.md</Code>.</li>
      </Steps>
      <p>Summaries are added to the end of that file.</p>
    </>],
    ["notion", "Notion", <Steps>
      <li>Create an integration at <A href="https://www.notion.so/my-integrations">notion.so/my-integrations</A> and copy the token.</li>
      <li>In Notion, open the page you want to save to. Click ⋯, then Connections, and add the integration.</li>
      <li>In the extension's Settings, paste the token and the page ID. The ID is the 32 characters at the end of the page's URL.</li>
    </Steps>],
    ["custom-endpoint", "Custom endpoint", <>
      <p>The Chrome Web Store version doesn't have this yet. To install from <A href={GITHUB}>GitHub</A>, download the code, open <Code>chrome://extensions</Code>, turn on Developer mode, click Load unpacked and select the folder.</p>
      <Steps>
        <li>In Settings, select Custom endpoint and enter the base URL, such as <Code>http://localhost:3001/v1</Code>. The API must be OpenAI-compatible.</li>
        <li>On your server, allow the origin shown in Settings (CORS).</li>
      </Steps>
    </>],
    ["troubleshooting", "Troubleshooting", <Rows rows={[
      ["No captions found", "Check that the video has captions. If YouTube isn't in English, switch it to English."],
      ["Not supported", <>Shorts, live streams, YouTube Music, the Chrome Web Store and <Code>chrome://</Code> pages.</>],
      ["Other problems", <A href={`${GITHUB}/issues`}>Report a bug</A>],
    ]} />],
  ],
};

const PRIVACY = {
  title: "Privacy",
  parts: [
    ["stored", "Stored on your computer", <p>Settings, API keys and your last 20 summaries. They aren't synced.</p>],
    ["sent", "Sent", <Rows rows={[
      ["Summarise", "Transcript or page text, your instruction and your API key, to your AI provider. With Auto on, this happens when you open the extension."],
      ["Load models", "API key, to your AI provider."],
      ["Save to Notion", "Summary, page URL and your Notion token, to Notion."],
      ["Save to Obsidian", "Summary, to the Obsidian app on your computer."],
      ["Open on a YouTube video", "Caption request, to YouTube."],
      ["Open with a DeepSeek key", "API key, to DeepSeek, to show your balance."],
    ]} />],
    ["servers", "Servers", <Rows rows={[["Anthropic", "api.anthropic.com"], ["DeepSeek", "api.deepseek.com"], ["Google Gemini", "generativelanguage.googleapis.com"], ["Groq", "api.groq.com"], ["Mistral", "api.mistral.ai"], ["OpenAI", "api.openai.com"], ["OpenRouter", "openrouter.ai"], ["Notion", "api.notion.com"], ["YouTube", "youtube.com"]].map(([k, v]) => [k, <Code>{v}</Code>]).concat([["Custom endpoint", "The URL you enter"]])} />],
    ["permissions", "Permissions", <Rows rows={[
      [<Code>activeTab</Code>, "Read the current tab when you open the extension."],
      [<Code>scripting</Code>, "Get the transcript or page text, and control the video."],
      [<Code>storage</Code>, "Save settings, API keys and summaries."],
      ["Host access", "Connect to the AI providers and Notion."],
    ]} />],
    ["website", "Website", <p>Cloudflare hosts this website, counts visits and measures page speed. It says it <A href="https://developers.cloudflare.com/web-analytics/about/">doesn't collect personal data</A>. The theme you choose is saved in your browser.</p>],
    ["contact", "Contact", <p><A href={`${GITHUB}/issues`}>GitHub issues</A></p>],
  ],
};

export default function Text({ page }) {
  const { title, parts } = page === "help" ? HELP : PRIVACY;
  return (
    <main className={cn(wrap, "pt-12 pb-24 sm:pt-20 lg:pb-48")}>
      <h1 className="type-4 -ml-[0.04em]">{title}</h1>
      <div className="mt-8 grid gap-x-8 gap-y-12 lg:mt-14 lg:grid-cols-12">
        <nav aria-label="On this page" className="lg:col-span-4"><ul className="border-t border-foreground pt-2 lg:sticky lg:top-20">{parts.map(([id, name]) => <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center hover:underline hover:underline-offset-4">{name}</a></li>)}</ul></nav>
        <div className="min-w-0 lg:col-span-8">
          {parts.map(([id, name, body]) => <section key={id} id={id} className="border-t border-foreground pt-4 pb-16 lg:pb-24"><h2 className="type-2 -ml-[0.03em]">{name}</h2><div className="mt-8 max-w-[46rem] space-y-6">{body}</div></section>)}
        </div>
      </div>
    </main>
  );
}
