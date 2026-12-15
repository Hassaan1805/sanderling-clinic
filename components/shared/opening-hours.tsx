import { siteConfig } from "@/config/site";
import { groupOpeningHours } from "@/lib/hours";
import { cn } from "@/lib/utils";

/** Opening hours as a definition list, consecutive identical days grouped. */
export function OpeningHours({ className }: { className?: string }) {
  const rows = groupOpeningHours();

  return (
    <dl className={cn("grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-small", className)}>
      {rows.map((row) => (
        <div key={row.days} className="contents">
          <dt className="font-medium">{row.days}</dt>
          <dd className="tabular text-right text-muted">
            {row.times.length === 0
              ? siteConfig.ui.footer.closed
              : row.times.map((time) => (
                  <span key={time} className="block">
                    {time}
                  </span>
                ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
