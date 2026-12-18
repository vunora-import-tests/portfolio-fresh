import SocialIcons from '@/components/SocialIcons';
import { memo } from 'react';
import { fetchSharedBlock, useSharedFields } from '../lib/vunora';

function Footer(): React.ReactElement {
  const sb = fetchSharedBlock('c563c4e37577fad4');
  const f = useSharedFields(sb.data);
  const year: number = new Date().getFullYear();

  return (
    <div className='mt-4 flex flex-col items-center py-8 font-light dark:text-white lg:py-8'>
      <SocialIcons />
      <span className='mt-4 text-xs font-light lg:mt-8'>
        &copy; {year} {f.text_1 ?? 'Karan Pratap Singh'}
      </span>
    </div>
  );
}

export default memo(Footer);
