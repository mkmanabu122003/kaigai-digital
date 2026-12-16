type FaqItem = {
  question: string;
  answer: string;
};

type Props = {
  items: FaqItem[];
};

// 回答は最初からHTMLに入れ、<details> で閉じた状態にしておく。
// 構造化データ（FaqJsonLd）と同じ内容がページ上で読めるようにするため（BACKLOG S-41）。
// name を揃えると、ブラウザが「1つ開くと他が閉じる」動きにしてくれる（以前の useState と同じ動き）。
export default function FAQ({ items }: Props) {
  return (
    <div className="my-6 space-y-3">
      {items.map((item, i) => (
        <details
          key={i}
          name="article-faq"
          className="group rounded-xl border border-neutral-200 bg-white"
        >
          {/* summary 自体を flex にすると古い Safari（16以前）で効かないため、中の div で並べる */}
          <summary className="list-none px-5 py-4 text-left [&::-webkit-details-marker]:hidden">
            <div className="flex w-full items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-bold text-neutral-900">
                <span className="text-primary-700">Q.</span>
                {item.question}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-open:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </summary>
          <div className="border-t border-neutral-200 px-5 py-4">
            <p className="flex gap-2 text-sm leading-relaxed text-neutral-700">
              <span className="font-bold text-accent-500">A.</span>
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
