import { Header } from '@/components/Form';
import { PageSEO } from '@/components/SEO';
import siteMetadata from '@/data/siteMetadata';
import { useRandomColorPair } from '@/lib/hooks/useRandomColorPair';
import { contact } from 'config/contact';
import { openPopupWidget } from 'react-calendly';
import { RoughNotation } from 'react-rough-notation';
import { fetchPage, useFields, readVunoraVisitorId, VunoraSections, type VunoraSectionMap } from '../lib/vunora';

function Contact(): React.ReactElement {
  const { data: cmsPage } = fetchPage('contact', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const [randomColor] = useRandomColorPair();

  function onScheduleMeeting(): void {
    if (!contact.calendly) {
      console.error('err: calendly link was not provided.');
      return;
    }

    const config = {
      url: contact.calendly,
    };

    openPopupWidget(config);
  }

  const sections: VunoraSectionMap = {
    header: (f) => (
      /* vunora-anchor: fragment[0]/div[0]/header[0] */
      <Header title={f.header_title_1 ?? 'Contact'} />
    ),
    section: (f) => (
      /* vunora-anchor: fragment[0]/div[0]/div[0] */
      <div className='container py-12'>
          <p>
            {f.para_1 ?? 'Got a question or an idea? Let\'s connect! Email me at'}
            <a
              className='ml-2 cursor-pointer !font-normal !text-black !no-underline dark:!text-white'
              href='mailto:contact@karanpratapsingh.com'
              aria-label={f.link_aria_label_1 ?? 'Send an email to Karan Pratap Singh'}
            >
              <RoughNotation
                show
                type='underline'
                strokeWidth={2}
                animationDelay={250}
                animationDuration={2000}
                color={randomColor}
              >
                {f.text_1 ?? 'contact@karanpratapsingh.com'}
              </RoughNotation>
            </a>
          </p>
        </div>
    ),
  }
  return (
    <>
      <PageSEO
        title={`Contact - ${siteMetadata.author}`}
        description={siteMetadata.description}
      />
      <div className='fade-in divide-y-2 divide-gray-100 dark:divide-gray-800'>
        <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['header', 'section']} />
      </div>
    </>
  );
}

export default Contact;
