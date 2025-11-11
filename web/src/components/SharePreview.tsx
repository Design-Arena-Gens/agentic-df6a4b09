import { PlatformBadge } from "@/components/PlatformBadge";
import { PlatformShare } from "@/lib/shareGenerator";

interface SharePreviewProps {
  share: PlatformShare;
  onCopy(message: string): void;
}

export function SharePreview({ share, onCopy }: SharePreviewProps) {
  const { platform, message, hashtags, recommendedImageAlt, callToAction } =
    share;

  const combined = `${message}\n\n${hashtags.join(" ")}`.trim();

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white/70 p-5 shadow-sm backdrop-blur-lg dark:border-zinc-800 dark:bg-zinc-900/70">
      <header className="flex items-center justify-between gap-4">
        <PlatformBadge platform={platform} />
        <button
          onClick={() => onCopy(combined)}
          className="rounded-full border border-transparent bg-zinc-900 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Copy
        </button>
      </header>

      <p className="whitespace-pre-wrap text-sm leading-6 text-zinc-800 dark:text-zinc-200">
        {message}
      </p>

      {hashtags.length > 0 ? (
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          {hashtags.join(" ")}
        </p>
      ) : null}

      <footer className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <span>{callToAction}</span>
        <span>{recommendedImageAlt}</span>
      </footer>
    </article>
  );
}

