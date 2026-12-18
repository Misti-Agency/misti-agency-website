import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { BrandLogo } from "@/components/layout/BrandLogo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F7FA] px-4 text-center">
      <BrandLogo showText={true} />
      <p className="mt-8 font-heading text-7xl font-extrabold text-[#009DFF]">
        404
      </p>
      <h1 className="mt-3 text-2xl font-bold text-[#111111] sm:text-3xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-[#4B5563]">
        The page you are looking for may have been moved, renamed, or does not
        exist.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" variant="primary" size="md">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </ButtonLink>
        <ButtonLink href="/services" variant="outline" size="md">
          Explore Services
        </ButtonLink>
      </div>
    </div>
  );
}
