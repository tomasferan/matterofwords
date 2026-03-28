"use client";

export default function ShareButton({ slug, title }: { slug: string; title: string }) {
  function handleShare() {
    const url = `https://matterofwords.com/poems/${slug}/`;
    if (navigator.share) {
      navigator.share({ title, url });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
    }
  }

  return (
    <button
      onClick={handleShare}
      className="font-sans text-sm text-text-meta hover:text-green-brand"
    >
      Share this poem
    </button>
  );
}
