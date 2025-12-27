import { useTina } from 'tinacms/dist/react';
import type { PagesQuery } from '../../tina/__generated__/types';

type Props = {
  query: string;
  variables: Record<string, any>;
  data: PagesQuery;
};

export function Page(props: Props) {
  const { data } = useTina(props);

  return (
    <>
      <h1>{data.pages.title}</h1>
    </>
  );
}
