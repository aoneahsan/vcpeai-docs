import React, { type ReactNode } from 'react';
import { TitleFormatterProvider } from '@docusaurus/theme-common/internal';

/** Titles stay within 60 characters, the length search results show whole. */
const LIMIT = 60;

/** "Page | Video Controls Plus Docs" when it fits; a long page title keeps its own words and the shortest ending that does. */
const formatter: React.ComponentProps<typeof TitleFormatterProvider>['formatter'] = (params) => {
  const full = params.defaultFormatter(params);
  const title = params.title.trim();
  if ([...full].length <= LIMIT) return full;
  const short = `${title} ${params.titleDelimiter} Docs`;
  return [...short].length <= LIMIT ? short : title;
};

export default function ThemeProviderTitleFormatter({ children }: { children: ReactNode }): React.JSX.Element {
  return <TitleFormatterProvider formatter={formatter}>{children}</TitleFormatterProvider>;
}
