"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileMenu({
  side,
  labels,
  links,
  cta,
}: {
  side: "left" | "right";
  labels: { open: string; close: string; title: string };
  links: { href: string; label: string }[];
  cta: { href: string; label: string };
}) {
  const [open, setOpen] = useState(false);
  const destination = useRef<string | null>(null);

  // The page cannot scroll while the menu locks it, so remember where to go
  // and move there once the menu has fully closed.
  function choose(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    destination.current = event.currentTarget.hash;
    setOpen(false);
  }

  function afterClose(event: Event) {
    const hash = destination.current;
    // Closed without choosing: let focus return to the menu button.
    if (!hash) return;
    event.preventDefault();
    destination.current = null;
    window.history.pushState(null, "", hash);
    document.querySelector(hash)?.scrollIntoView();
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" aria-label={labels.open} className="size-11 rounded-full bg-card lg:hidden">
          <Menu aria-hidden="true" className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side={side}
        showCloseButton={false}
        aria-describedby={undefined}
        onCloseAutoFocus={afterClose}
        className="gap-0 overflow-y-auto p-5"
      >
        <div className="flex items-center justify-between">
          <SheetTitle className="text-lg font-bold">{labels.title}</SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" aria-label={labels.close} className="size-11 rounded-full">
              <X aria-hidden="true" className="size-5" />
            </Button>
          </SheetClose>
        </div>
        <nav aria-label={labels.title} className="mt-4 flex flex-col">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={choose}
              className="border-b py-4 text-lg font-medium hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <Button asChild size="xl" className="mt-6 shrink-0">
          <a href={cta.href} onClick={choose}>
            {cta.label}
          </a>
        </Button>
      </SheetContent>
    </Sheet>
  );
}
