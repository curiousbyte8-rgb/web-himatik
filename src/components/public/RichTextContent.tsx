import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText } from '@payloadcms/richtext-lexical/react'
import React from 'react'
import { PLACEHOLDER_TEXT } from '@/lib/cms'

type RichTextContentProps = {
  data?: SerializedEditorState | null
  className?: string
}

export const RichTextContent: React.FC<RichTextContentProps> = ({ data, className = '' }) => {
  if (!data || !data.root || !data.root.children || data.root.children.length === 0) {
    return <p className={`text-[#1F1A17]/70 ${className}`}>{PLACEHOLDER_TEXT}</p>
  }

  return (
    <div className={`prose-himatik ${className}`}>
      <RichText data={data} />
    </div>
  )
}
