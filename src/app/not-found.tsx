import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-28 sm:px-[5vw]">
      <h1 className="text-5xl text-head">Page not found</h1>
      <p className="mt-4 text-mute">That page isn’t here. It may have moved.</p>
      <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-md bg-powder px-5 font-semibold text-bg">Back to the lab</Link>
    </section>
  );
}
