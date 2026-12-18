import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  showText?: boolean;
  href?: string;
}

export function BrandLogo({
  showText = true,
  href = "/",
}: BrandLogoProps) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5 group">
      <Image
        src="/brand/logo.png"
        alt="MISTI AGENCY Logo"
        width={40}
        height={40}
        priority
        className="h-9 w-9 object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105"
      />
      {showText && (
        <span className="font-heading text-xl font-bold tracking-tight text-[#111111]">
          MISTI<span className="text-[#009DFF]">.</span>AGENCY
        </span>
      )}
    </Link>
  );
}
