import Link from "next/link";

const prototypes = [
  { theme: "citrus", href: "/work/smartbot/citrus" },
  { theme: "glacier", href: "/work/smartbot/glacier" },
  { theme: "porcelain", href: "/work/smartbot/porcelain" },
] as const;

export function SmartBotPrototypes() {
  return (
    <section className="mt-10" aria-labelledby="smartbot-prototypes-heading">
      <h2 id="smartbot-prototypes-heading" className="text-2xl sm:text-3xl">
        Mikan · 聊天
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {prototypes.map((item) => (
          <li key={item.theme}>
            <Link
              href={item.href}
              className="flex w-full items-center justify-between border border-ink px-4 py-3 text-sm tracking-wide text-ink no-underline"
            >
              {item.theme}
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
