import Link from '@/components/Link';
import { useRandomColorPair } from '@/lib/hooks/useRandomColorPair';
import { memo } from 'react';
import { RoughNotation } from 'react-rough-notation';
import { AuthorFrontMatter } from 'types/AuthorFrontMatter';
import { fetchPage, useFields, readVunoraVisitorId } from '../lib/vunora';

interface BannerProps {
  frontMatter: AuthorFrontMatter;
}

function Banner(props: BannerProps): React.ReactElement {
  const { data: cmsPage } = fetchPage('index', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const { frontMatter } = props;
  const [aboutColor, contactColor] = useRandomColorPair();

  return (
    <div className='fade-in banner flex flex-1 flex-col justify-center px-6 py-10 dark:text-white lg:px-10'>
      <h1 className='text-3xl font-bold dark:text-white lg:text-5xl'>
        {f.banner_heading_1 ?? 'Hi, I am'} {frontMatter.shortname}
      </h1>
      <p className='my-2 text-lg lg:my-4 lg:text-2xl'>
        {frontMatter.occupation}
      </p>
      <p className='font-light lg:text-xl'>
        {f.banner_para_3 ?? 'Read more'}
        <Link className='ml-2 mr-2 font-normal text-black' href={f.banner_link_href_1 ?? '/about'}>
          <RoughNotation
            show
            type='highlight'
            animationDelay={250}
            animationDuration={2000}
            color={aboutColor}
          >
            {f.banner_text_1 ?? 'about me'}
          </RoughNotation>
        </Link>
        {f.banner_para_2 ?? 'or'}
        <Link className='ml-2 font-normal text-black' href={f.banner_link_href_2 ?? '/contact'}>
          <RoughNotation
            show
            type='highlight'
            animationDelay={250}
            animationDuration={2000}
            color={contactColor}
          >
            {f.banner_text_2 ?? 'contact me'}
          </RoughNotation>
        </Link>
      </p>
    </div>
  );
}

export default memo(Banner);
