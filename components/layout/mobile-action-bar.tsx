import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white p-3 md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={whatsappLink(
            `Hello ${siteConfig.shortName}, I'd like to discuss a project.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline" }), "h-11")}
        >
          WhatsApp
        </a>
        <Link href="/request-a-quote" className={cn(buttonVariants(), "h-11")}>
          Get a Quote
        </Link>
      </div>
    </div>
  );
}
