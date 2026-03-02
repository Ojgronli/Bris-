"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row sm:gap-2"
      onSubmit={(e) => e.preventDefault()}
    >
      <Input
        type="email"
        placeholder="Din e-postadresse"
        className="flex-1 border-bris-gray/30 focus:border-bris-blue focus:ring-bris-blue/30"
        aria-label="E-postadresse for nyhetsbrev"
      />
      <Button
        type="submit"
        className="bg-bris-blue hover:bg-bris-blue/90 sm:shrink-0"
      >
        Abonner
      </Button>
    </form>
  );
}
