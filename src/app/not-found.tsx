"use client";

import Link from "next/link";
import { Wind } from "lucide-react";
import { MotionWrapper } from "@/components/motion-wrapper";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4">
      <MotionWrapper className="flex flex-col items-center text-center">
        <Wind
          className="mb-6 size-16 text-bris-blue/70"
          aria-hidden
        />
        <p className="mb-2 font-mono text-8xl font-bold text-bris-deep sm:text-9xl">
          404
        </p>
        <h1 className="mb-4 text-2xl font-semibold text-bris-deep sm:text-3xl">
          Siden ble ikke funnet
        </h1>
        <p className="mb-8 max-w-md text-bris-gray">
          Beklager, men siden du leter etter finnes ikke eller har blitt flyttet.
        </p>
        <Button asChild size="lg" className="bg-bris-blue hover:bg-bris-blue/90">
          <Link href="/">Tilbake til forsiden</Link>
        </Button>
      </MotionWrapper>
    </div>
  );
}
