import React, { type ComponentProps } from 'react';
import { Prism } from 'prism-react-renderer';
import prismIncludeLanguages from '@theme/prism-include-languages';
import CodeBlock from '@theme-original/CodeBlock';

// The extra languages arrive with the first code block; `codeColoursWithCodePlugin` takes them out of every page's start.
prismIncludeLanguages(Prism);

/** The theme's own code block, with the languages this site uses. */
export default function CodeBlockWithLanguages(props: ComponentProps<typeof CodeBlock>): React.ReactElement {
  return <CodeBlock {...props} />;
}
