import Link from "next/link";
import SecretPassage from "../components/SecretPassage";

export { homeMetadata as metadata } from "./seo";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#062b20] text-[#f4e9cb]">
      <h1 className="sr-only">Wyrmfern Hall</h1>

      <section aria-label="Welcome to Wyrmfern Hall" className="relative mx-auto max-w-[1800px]">
        <picture className="block aspect-[2/3] w-full md:aspect-video">
          <source
            media="(max-width: 767px)"
            srcSet="/images/wyrmfern-coming-soon-mobile.png"
          />

          <img
            src="/images/wyrmfern-coming-soon.png"
            alt="A golden dragon guards an open book in an enchanted forest. A little wonder. A world of learning."
            width={1672}
            height={941}
            fetchPriority="high"
            className="block h-full w-full object-contain"
          />
        </picture>
        <Link
          href="/great-hall"
          prefetch={false}
          className="absolute top-[79.1%] left-1/2 flex min-h-11 w-[max(12rem,57%)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-sm border border-[#d4b56a] bg-[#0b3023] px-3 text-center font-serif text-base text-[#f8dfa6] shadow-md hover:bg-[#174635] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffe3a0] sm:text-xl md:top-[84.3%] md:min-h-12 md:w-[36%] lg:min-h-14 lg:text-2xl"
        >
          Enter Wyrmfern Hall
        </Link>
      </section>

      <section className="mx-auto max-w-2xl px-6 py-10 text-center sm:py-14">
        <h2 className="font-serif text-2xl sm:text-3xl">
          The academy is open for exploration.
        </h2>

        <p className="mt-4 text-base leading-7 text-[#d3dfd2] sm:text-lg">
          Step into the Great Hall and explore the four schools. Lantern School’s first adventure is free to explore.
        </p>
      </section>

      <SecretPassage />
      <footer className="border-t border-[#d4b56a]/20 px-6 py-5 text-center text-xs text-[#c5d0c3]">
        <Link href="/about" prefetch={false} className="mb-2 inline-flex min-h-11 items-center text-sm text-[#f8dfa6] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffe3a0]">
          About Wyrmfern Hall
        </Link>
        <p>© 2026 Wyrmfern Hall</p>
      </footer>
    </main>
  );
}
