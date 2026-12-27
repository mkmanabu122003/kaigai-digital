import Link from "next/link";
import { notFound } from "next/navigation";
import { getCountryById, countries } from "@/lib/countries";
import { getArticlesByCountry } from "@/lib/mdx";
import { generateSeoMetadata } from "@/lib/seo";
import Breadcrumb from "@/components/layout/Breadcrumb";
import ArticleCard from "@/components/article/ArticleCard";
import CountryFlag from "@/components/ui/CountryFlag";
import StarRating from "@/components/ui/StarRating";
import AffiliateButton from "@/components/affiliate/AffiliateButton";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

type Props = {
  params: Promise<{ country: string }>;
};

export async function generateStaticParams() {
  return countries.map((c) => ({ country: c.id }));
}

export async function generateMetadata({ params }: Props) {
  const { country: countryId } = await params;
  const country = getCountryById(countryId);
  if (!country) return {};
  return generateSeoMetadata({
    title: `${country.name}のネット・デジタル環境ガイド`,
    // 検索結果では見出しが見えないので、国名を先頭に付ける
    description: `${country.name}：${country.description}`,
    path: `/${country.id}`,
  });
}

export default async function CountryPage({ params }: Props) {
  const { country: countryId } = await params;
  const country = getCountryById(countryId);
  if (!country) notFound();

  const articles = getArticlesByCountry(countryId);
  const breadcrumbItems = [{ label: country.name }];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <div className="mx-auto max-w-[1200px] px-4">
        <Breadcrumb items={breadcrumbItems} />

        <div className="py-8">
          <div className="flex items-center gap-4">
            <CountryFlag flag={country.flag} name={country.name} size="lg" />
            <div>
              <h1 className="text-2xl font-bold text-primary-700 lg:text-3xl">
                {country.name}のネット・デジタル環境ガイド
              </h1>
              <div className="mt-2 flex items-center gap-2 text-sm text-neutral-700">
                <span>ネット規制レベル:</span>
                <StarRating rating={country.internetRestriction} />
              </div>
            </div>
          </div>

          <p className="mt-4 text-base leading-relaxed text-neutral-700">
            {country.description}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-neutral-700">
            出典（ネット規制など）：
            {country.sources.map((source, i) => (
              <span key={source.href}>
                {i > 0 && "、"}
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary-700"
                >
                  {source.label}
                </a>
              </span>
            ))}
            （{country.sourcesCheckedAt}確認）
          </p>
          <p className="mt-3 text-sm">
            <Link
              href={`/${country.id}/net-guide`}
              className="inline-block py-1 font-medium text-primary-700 underline"
            >
              {country.name}のネット環境と出発前の準備をくわしく見る
            </Link>
          </p>
        </div>

        {/* 通信の規制が強い国の注意書き（広告ボタンつき） */}
        {country.notice && (
          <section className="mb-8 rounded-xl border border-accent-200 bg-accent-50 p-6">
            <h2 className="text-lg font-bold text-primary-700">
              {country.notice.heading}
            </h2>
            <p className="mt-1 text-xs text-neutral-700">
              ※この枠には広告（アフィリエイトリンク）が含まれます
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-700">
              {country.notice.points.map((point) => (
                <li key={point.label}>
                  <strong>{point.label}</strong>：{point.text}
                </li>
              ))}
            </ul>
            {country.notice.note && (
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                {country.notice.note}
              </p>
            )}
            {country.notice.links && (
              <ul className="mt-3 text-sm">
                {country.notice.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-1 font-medium text-primary-700 underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <AffiliateButton
              serviceId={country.notice.serviceId}
              placement="top"
              text={country.notice.ctaText}
              articleSlug={countryId}
            />
          </section>
        )}

        {articles.length > 0 ? (
          <section className="pb-12">
            <h2 className="mb-6 text-xl font-bold text-primary-700">
              {country.name}の記事一覧
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard
                  key={article.slug}
                  slug={article.slug}
                  frontmatter={article.frontmatter}
                />
              ))}
            </div>
          </section>
        ) : (
          <p className="pb-12 text-neutral-700">
            この国の記事はまだありません。順次追加予定です。
          </p>
        )}
      </div>
    </>
  );
}
