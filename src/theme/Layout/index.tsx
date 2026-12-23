import React, { type ComponentProps } from 'react';
import { useLocation } from '@docusaurus/router';
import Layout from '@theme-original/Layout';

/**
 * The search plugin's page is the one page without a `<main>`, so a screen reader had nothing to jump to. Its content
 * component is not exported; giving its layout's children the landmark keeps the plugin's own page unforked.
 */
export default function LayoutWithMain({ children, ...props }: ComponentProps<typeof Layout>): React.ReactElement {
  const isSearch = /\/search\/?$/.test(useLocation().pathname);
  return <Layout {...props}>{isSearch ? <main>{children}</main> : children}</Layout>;
}
