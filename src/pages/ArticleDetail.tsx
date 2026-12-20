import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Lightbulb } from 'lucide-react';
import { getArticleBySlug, getRelatedArticles } from '../data/articles';
import { FoodImage } from '../components/ui/FoodImage';
import { ArticleCard } from '../components/journal/ArticleCard';
import { EmptyState } from '../components/ui/EmptyState';
import { Newsletter } from '../components/home/Newsletter';
import { useSEO } from '../hooks/useSEO';
import { formatDate } from '../utils/format';

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug ?? '');

  useSEO({
    title: article ? article.title : 'Article not found',
    description: article?.excerpt,
  });

  if (!article) {
    return (
      <div className="container-x py-20">
        <EmptyState
          icon={<BookOpen className="h-9 w-9" />}
          title="We could not find that article"
          description="It may have been moved. There are plenty more stories in the journal."
          action={{ label: 'Back to the journal', to: '/journal' }}
        />
      </div>
    );
  }

  const related = getRelatedArticles(article);

  return (
    <div className="pb-10">
      <article>
        <header className="bg-beige/55 pt-6 pb-10 sm:pt-10">
          <div className="container-x max-w-4xl">
            <Link
              to="/journal"
              className="group inline-flex items-center gap-2 text-sm font-bold text-charcoal/65 transition hover:text-cravely"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to the journal
            </Link>
            <span className="mt-6 inline-block rounded-full bg-cravely px-3.5 py-1 text-xs font-bold text-white">
              {article.category}
            </span>
            <h1 className="mt-3 font-display text-3xl leading-[1.05] font-black text-balance text-charcoal sm:text-5xl lg:text-6xl">
              {article.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/70 sm:text-lg">{article.excerpt}</p>
            <p className="mt-5 flex flex-wrap items-center gap-2 text-xs text-charcoal/55">
              <span className="font-bold text-charcoal">{article.author}</span>
              <span>·</span>
              <span>{formatDate(article.date)}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {article.readTime}
              </span>
            </p>
          </div>
        </header>

        <div className="container-x max-w-4xl">
          <div className="-mt-4 aspect-[16/9] overflow-hidden rounded-[2.5rem] bg-beige shadow-soft sm:-mt-6">
            <FoodImage src={article.image} alt={article.title} width={1300} className="h-full w-full object-cover" priority />
          </div>

          <div className="mx-auto mt-10 max-w-2xl space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-extrabold text-charcoal sm:text-3xl">{section.heading}</h2>
                <div className="mt-3 space-y-4">
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-charcoal/80">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <div className="flex items-start gap-4 rounded-3xl bg-butter-soft p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-butter text-charcoal">
                <Lightbulb className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-charcoal/55 uppercase">The takeaway</p>
                <p className="mt-1 font-display text-lg font-bold text-charcoal">{article.takeaway}</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="container-x mt-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <span className="text-xs font-bold tracking-[0.14em] text-cravely uppercase">Keep reading</span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-charcoal sm:text-3xl">Related posts</h2>
          </div>
          <Link to="/journal" className="text-sm font-bold text-cravely hover:underline">
            All articles
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ArticleCard key={item.id} article={item} />
          ))}
        </div>
      </section>

      <div className="mt-10">
        <Newsletter />
      </div>
    </div>
  );
}
