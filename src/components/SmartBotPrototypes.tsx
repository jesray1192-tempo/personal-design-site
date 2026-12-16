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
            <a
              href={item.href}
              className="flex w-full items-center justify-between border border-ink px-4 py-3 text-sm tracking-wide text-ink no-underline"
            >
              {item.theme}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

const chapters = [
  ["definition", "定义下一代个人 AI 助理", "Product Definition"],
  ["collaboration", "设计人与 AI 长期协作的方式", "Human–AI Interaction"],
  ["builder", "设计师如何成为 AI Product Builder", "AI-native Product Building"],
] as const;

export function SmartBotStories() {
  return (
    <nav lang="zh-Hans" aria-label="SmartBot 三篇案例" className="order-first lg:order-none">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-serif text-2xl sm:text-3xl">SmartBot · 三篇案例</h2>
        <a className="text-sm text-muted underline" href="/smartbot/stories.html">从头阅读 ↗</a>
      </div>
      <ol className="border-b border-rule">
        {chapters.map(([id, title, subtitle], index) => (
          <li key={id} className="border-t border-rule">
            <a
              href={`/smartbot/stories.html#${id}`}
              className="group flex items-center gap-4 py-5 no-underline sm:gap-7"
            >
              <span className="font-serif text-lg text-muted">0{index + 1}</span>
              <span>
                <span className="block text-lg font-medium sm:text-xl">{title}</span>
                <span className="mt-1 block text-sm text-muted" lang="en">{subtitle}</span>
              </span>
              <span className="ml-auto text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
