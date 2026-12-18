import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import Tag from '@/components/Tag';
import siteMetadata from '@/data/siteMetadata';
import { getAllTags } from '@/lib/tags';
import kebabCase from '@/lib/utils/kebabCase';
import { GetStaticProps, InferGetStaticPropsType } from 'next';
import { fetchPage, useFields, readVunoraVisitorId, VunoraSections, type VunoraSectionMap } from '../lib/vunora';

export const getStaticProps: GetStaticProps<{
  tags: Record<string, number>;
}> = async () => {
  const tags = await getAllTags('blog');

  return { props: { tags } };
};

export default function Tags({
  tags,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  // Vunora: this page stays statically generated. The visitor variant arrives from the browser refetch below, so getStaticProps is left as you wrote it.
  const { data: cmsPage } = fetchPage('tags', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const sortedTags = Object.keys(tags).sort((a, b) => tags[b] - tags[a]);
  const sections: VunoraSectionMap = {
    section: (f) => (
      /* vunora-anchor: fragment[0]/div[0] */
      <div className='fade-in flex flex-col items-start justify-start divide-y-2 divide-gray-100 dark:divide-gray-800 md:mt-24 md:flex-row md:items-center md:justify-center md:space-x-6 md:divide-y-0'>
        <div className='space-x-2 pt-6 pb-8 md:space-y-5'>
          <h1 className='text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:border-r-2 md:px-6 md:text-6xl md:leading-14'>
            {f.heading_1 ?? 'Tags'}
          </h1>
        </div>
        <div className='flex max-w-lg flex-wrap'>
          {Object.keys(tags).length === 0 && (f.text_1 ?? 'No tags found.')}
          {sortedTags.map(t => {
            return (
              <div key={t} className='mt-2 mb-2 mr-5'>
                <Tag text={t} />
                <Link
                  href={`/tags/${kebabCase(t)}`}
                  className='-ml-2 text-sm font-semibold uppercase text-gray-600 dark:text-gray-300'
                >
                  {` (${tags[t]})`}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    ),
  }
  return (
    <>
      <PageSEO
        title={`Tags - ${siteMetadata.author}`}
        description={f.pageseo_description_1 ?? 'Things I blog about'}
      />
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section']} />
    </>
  );
}
