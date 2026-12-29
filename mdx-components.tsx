import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { Route } from "next";

import { CodeBlock } from "@/components/mdx/code-block";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    a: ({ href, ...props }) => {
      if (href && href.startsWith("/")) {
        return <Link href={href as Route} {...props} />;
      }
      return <a href={href} {...props} />;
    },
    pre: CodeBlock,
    table: (props) => (
      <div
        className="table-scroll"
        tabIndex={0}
        role="region"
        aria-label="Tabla de datos del artículo"
      >
        <table {...props} />
      </div>
    ),
    ...components,
  };
}
