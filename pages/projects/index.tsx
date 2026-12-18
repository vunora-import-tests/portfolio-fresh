import Card from '@/components/Card';
import { Header } from '@/components/Form';
import { PageSEO } from '@/components/SEO';
import siteMetadata from '@/data/siteMetadata';
import config from 'config';
import { fetchPage, useFields, readVunoraVisitorId, VunoraSections, type VunoraSectionMap } from '../../lib/vunora';

export default function Projects() {
  const { data: cmsPage } = fetchPage('projects', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const sections: VunoraSectionMap = {
    header: (f) => (
      /* vunora-anchor: fragment[0]/div[0]/header[0] */
      <Header title={f.header_title_1 ?? 'Projects'} />
    ),
    section: (f) => (
      /* vunora-anchor: fragment[0]/div[0]/div[0] */
      <div className='container py-12'>
          <div className='-m-4 flex flex-wrap'>
            {config.projects.map(({ slug, title, description, banner }) => (
              <Card
                key={slug}
                title={title}
                description={description}
                banner={banner}
                href={`/projects/${slug}`}
              />
            ))}
          </div>
        </div>
    ),
  }
  return (
    <>
      <PageSEO
        title={`Projects - ${siteMetadata.author}`}
        description={siteMetadata.description}
      />
      <div className='fade-in divide-y-2 divide-gray-100 dark:divide-gray-800'>
        <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['header', 'section']} />
      </div>
    </>
  );
}
