import { reelPoster, reelPreview } from '@/data/media';
import { notFound } from 'next/navigation';
import ContentFrame from '@/components/ContentFrame';
import StructuredData from '@/components/StructuredData';
import { filmDetails, reelPublicationDates, durationSeconds } from '@/data/reel-details';
import { absoluteUrl } from '@/data/site';
import { pageMetadata, breadcrumbs } from '@/lib/seo';
import { organizationId } from '@/lib/business-schema';

type Props = { params: Promise<{slug: string}> };
export const dynamicParams = false;
export function generateStaticParams() { return filmDetails.map(film => ({slug: film.slug})); }
export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const film = filmDetails.find(item => item.slug === slug);
  if (!film) notFound();
  // Add the category only while the title stays within about 60 characters.
  const detailed = `${film.watchTitle} — ${film.category} | SocialMint`;
  return pageMetadata(detailed.length <= 60 ? detailed : `${film.watchTitle} | SocialMint`, film.description, `/work/${film.slug}`, reelPoster(film.slug));
}

export default async function FilmPage({params}: Props) {
  const {slug} = await params;
  const film = filmDetails.find(item => item.slug === slug);
  if (!film) notFound();
  const index = filmDetails.indexOf(film);
  const nextFilm = filmDetails[(index + 1) % filmDetails.length];
  const published = reelPublicationDates[slug];
  return <ContentFrame>
    <StructuredData data={breadcrumbs([{name: 'Home', path: '/'}, {name: 'Films', path: '/work'}, {name: film.title, path: `/work/${slug}`}])} />
    {/* Google requires a real uploadDate for VideoObject rich results. Emit the
        full object only when the owner has confirmed first publication. */}
    {published && <StructuredData data={{'@context': 'https://schema.org', '@type': 'VideoObject', '@id': absoluteUrl(`/work/${slug}#video`), name: film.watchTitle, description: film.description, thumbnailUrl: [absoluteUrl(reelPoster(slug))], contentUrl: absoluteUrl(reelPreview(slug)), uploadDate: published, duration: `PT${durationSeconds(film.duration)}S`, publisher: {'@id': organizationId}}} />}
    <div className="watch-heading"><a className="content-back" href="/work">← All films</a><p className="content-kicker">{film.category} · {film.duration}</p><h1>{film.watchTitle}</h1></div>
    <div className={`watch-screen ${film.landscape ? 'watch-landscape' : ''}`}><video controls playsInline muted preload="none" poster={reelPoster(slug)} width={film.landscape ? 1280 : 480} height={film.landscape ? 720 : 854} aria-label={`Watch ${film.title}`}><source src={reelPreview(slug)} type="video/mp4"/><p><a href={`/reels/${slug}.mp4`}>Open {film.title} as an MP4 video</a>.</p></video></div>
    <div className="watch-description"><h2>About this video sample</h2><p>{film.description}</p><dl className="watch-facts"><div><dt>Runtime</dt><dd>{film.duration}</dd></div><div><dt>Format</dt><dd>{film.format}</dd></div><div><dt>Category</dt><dd>{film.category}</dd></div></dl><a className="content-action" href={`/reels/${slug}.mp4`}>Watch the HD file <span aria-hidden="true">↗</span></a><h2>Planning a similar film?</h2><p>{film.projectGuidance}</p><p>Explore our <a href="/services/reels-video-editing">reels and video editing</a> or <a href="/services/video-production">video production</a> services for projects in Mumbai and across India.</p></div>
    <div className="watch-next"><a href="/work">Back to all films</a><a href={`/work/${nextFilm.slug}`}>Next: {nextFilm.title} <span aria-hidden="true">→</span></a></div>
    <aside className="content-close"><h2>Let’s tell your story.</h2><a className="button primary" href="/#contact">Discuss your project <span aria-hidden="true">↗</span></a></aside>
  </ContentFrame>;
}
