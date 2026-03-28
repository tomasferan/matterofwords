import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-28 text-center">
      <div className="mx-auto max-w-[500px] px-6">
        <p className="font-serif text-xl italic leading-[1.9] text-text-body">
          You have wandered past the last page.
        </p>
        <p className="font-serif text-xl italic leading-[1.9] text-text-body">
          The words are here, but not this one.
        </p>
        <p className="font-serif text-xl italic leading-[1.9] text-text-body">
          Turn back. Something is waiting.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4">
          <Link
            href="/"
            className="inline-block bg-green-brand px-8 py-3 font-sans text-sm font-medium tracking-wide text-white transition-colors hover:bg-green-brand/90"
          >
            Find your way back →
          </Link>
          <Link
            href="/shop/"
            className="font-sans text-sm text-green-brand hover:underline"
          >
            Or find something in the shop →
          </Link>
        </div>
      </div>
    </div>
  );
}
