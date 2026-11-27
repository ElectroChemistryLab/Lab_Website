import Image from "next/image";

export function Portrait({ name, image, big }: { name: string; image?: string; big?: boolean }) {
  const initials = name.replace(/^(Dr|Prof)\.\s*/g, "").split(" ").map((s) => s[0]).join("").slice(0, 2);
  return (
    <div className={`relative grid aspect-[4/5] place-items-center overflow-hidden rounded border border-line bg-surface font-bold text-powder ${big ? "text-6xl" : "text-4xl"}`}>
      {image ? <Image src={image} alt={name} fill sizes={big ? "240px" : "(min-width:1024px) 25vw, 50vw"} className="object-cover" /> : <span aria-hidden="true">{initials}</span>}
    </div>
  );
}
