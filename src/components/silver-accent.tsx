import Image from "next/image";

export function SilverAccent({ className = "" }: { className?: string }) {
  return <div className={`silver-accent ${className}`} aria-hidden="true">
    <Image src="/images/chrome/star.png" alt="" width={1312} height={1199} sizes="(max-width: 700px) 80px, 150px" loading="lazy" />
  </div>;
}
