import { ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import CodeBlock from './CodeBlock'

interface MarkdownRendererProps {
  children: string
}

interface TableProps {
  children?: ReactNode
}

const Table = ({ children }: TableProps) => (
  <div className="table-container">
    <table className="table w-full">{children}</table>
  </div>
)

const MDXComponent = ({ children }: MarkdownRendererProps) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: (props) => (
          <a
            className="cursor-pointer font-medium text-[var(--blue)] underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
            {...props}
          />
        ),
        p: (props) => <p {...props} className="my-4 font-sans" />,
        h2: (props) => (
          <h2
            className="pt-4 font-sans text-2xl font-semibold tracking-tight text-[var(--ink)]"
            {...props}
          />
        ),
        h3: (props) => (
          <h3
            className="pt-4 text-lg font-semibold leading-snug text-[var(--ink)]"
            {...props}
          />
        ),
        ul: (props) => (
          <ul className="list-disc space-y-2.5 pb-5 pl-7 font-sans" {...props} />
        ),
        ol: (props) => (
          <ol className="list-decimal space-y-2.5 pb-5 pl-7 font-sans" {...props} />
        ),
        pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
        img: ({ node: _node, alt, ...props }) => (
          <img
            {...props}
            alt={alt ?? ''}
            loading="lazy"
            decoding="async"
            className="my-6 h-auto max-w-full rounded-xl border border-[var(--line)]"
          />
        ),
        blockquote: (props) => (
          <blockquote
            className="text-md my-5 rounded-xl border-l-4 border-l-[var(--blue)] bg-[var(--canvas)] py-3.5 pl-5 pr-4 text-[var(--ink)]"
            {...props}
          />
        ),
        table: (props) => <Table {...props} />,
        th: (props) => (
          <th className="border border-[var(--line)] bg-[var(--canvas)] px-3 py-2 text-left font-semibold">
            {props.children}
          </th>
        ),
        td: (props) => (
          <td className="border border-[var(--line)] px-3 py-2">
            {props.children}
          </td>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  )
}

export default MDXComponent
