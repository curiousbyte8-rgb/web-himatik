import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import type { DefaultNodeTypes, SerializedLinkNode } from '@payloadcms/richtext-lexical'
import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText,
} from '@payloadcms/richtext-lexical/react'
import React from 'react'
import { PLACEHOLDER_TEXT } from '@/lib/cms'

type RichTextContentProps = {
  data?: SerializedEditorState | null
  className?: string
}

function internalDocToHref({ linkNode }: { linkNode: SerializedLinkNode }): string {
  const doc = linkNode.fields.doc
  if (!doc || typeof doc.value !== 'object' || !doc.value) {
    return '#'
  }

  const slug = typeof doc.value.slug === 'string' ? doc.value.slug : ''
  if (!slug) return '#'

  switch (doc.relationTo) {
    case 'berita':
      return `/berita/${slug}`
    case 'kegiatan':
      return `/kegiatan/${slug}`
    case 'galeri':
      return `/galeri/${slug}`
    default:
      return '#'
  }
}

const jsxConverters: JSXConvertersFunction<DefaultNodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
})

export const RichTextContent: React.FC<RichTextContentProps> = ({ data, className = '' }) => {
  if (!data || !data.root || !data.root.children || data.root.children.length === 0) {
    return <p className={`text-[#1F1A17]/70 ${className}`}>{PLACEHOLDER_TEXT}</p>
  }

  return (
    <div className={`prose-himatik ${className}`}>
      <RichText data={data} converters={jsxConverters} />
    </div>
  )
}
