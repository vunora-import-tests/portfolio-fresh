import Link from '@/components/Link';
import { fetchPage, useFields, readVunoraVisitorId } from '../lib/vunora';

interface Props {
  totalPages: number;
  currentPage: number;
  type?: 'blog';
}

export default function Pagination({
  totalPages,
  currentPage,
  type = 'blog',
}: Props) {
  const { data: cmsPage } = fetchPage('blog', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const prevPage = currentPage - 1 > 0;
  const nextPage = currentPage + 1 <= totalPages;

  return (
    <div className='space-y-2 pt-6 pb-8 md:space-y-5'>
      <nav className='flex justify-between'>
        {!prevPage && (
          <button
            className='cursor-auto disabled:opacity-50'
            disabled={!prevPage}
          >
            {f.pagination_button_label_1 ?? 'Previous'}
          </button>
        )}
        {prevPage && (
          <Link
            href={
              currentPage - 1 === 1
                ? `/${type}/`
                : `/${type}/page/${currentPage - 1}`
            }
          >
            <button>{f.pagination_button_label_2 ?? 'Previous'}</button>
          </Link>
        )}
        <span>
          {currentPage} {f.pagination_text_1 ?? 'of'} {totalPages}
        </span>
        {!nextPage && (
          <button
            className='cursor-auto disabled:opacity-50'
            disabled={!nextPage}
          >
            {f.pagination_button_label_3 ?? 'Next'}
          </button>
        )}
        {nextPage && (
          <Link href={`/${type}/page/${currentPage + 1}`}>
            <button>{f.pagination_button_label_4 ?? 'Next'}</button>
          </Link>
        )}
      </nav>
    </div>
  );
}
