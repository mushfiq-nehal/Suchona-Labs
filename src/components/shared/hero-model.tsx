import Image from "next/image";

export function HeroModel({ className }: { className?: string }) {
  return (
    <div className={`relative ${className || ""}`}>
      <Image
        src="/hero-3d-logo-v2.png"
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 60vw, 380px"
        className="object-contain object-center"
      />
    </div>
  );
}
