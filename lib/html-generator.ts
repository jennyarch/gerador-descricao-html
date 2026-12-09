import type { EditorBlock } from '@/types/editor'

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character] as string)
}

const text = (value: string) => escapeHtml(value.trim())

export function generateHtml(blocks: EditorBlock[]): string {
  const output = blocks.flatMap((block) => {
    switch (block.type) {
      case 'title': {
        const content = text(block.content)
        return content ? [`<h${block.level} style="font-size: ${block.level === 1 ? '24px' : '22px'}; line-height: 1.35; margin: 0 0 16px; color: #202b36;">${content}</h${block.level}>`] : []
      }
      case 'section': {
        const content = text(block.content)
        return content ? [`<h${block.level} style="font-size: ${block.level === 2 ? '20px' : '18px'}; line-height: 1.4; margin: 24px 0 12px; color: #202b36;">${content}</h${block.level}>`] : []
      }
      case 'paragraph': {
        const content = text(block.content)
        return content ? [`<p style="font-size: 15px; line-height: 1.7; margin: 0 0 16px; color: #3b4652;">${content.replace(/\n/g, '<br>')}</p>`] : []
      }
      case 'list': {
        const items = block.items.map(text).filter(Boolean)
        if (!items.length) return []
        const tag = block.listType === 'ordered' ? 'ol' : 'ul'
        return [`<${tag} style="font-size: 15px; line-height: 1.8; margin: 0 0 18px; padding-left: 24px; color: #3b4652;">${items.map((item) => `<li style="padding-left: 4px;">${item}</li>`).join('\n')}</${tag}>`]
      }
      case 'table': {
        const rows = block.rows.filter((row) => row.characteristic.trim() || row.value.trim())
        if (!rows.length) return []
        return [`<table style="width: 100%; border-collapse: collapse; font-size: 14px; margin: 0 0 20px; color: #3b4652;"><tbody>${rows.map((row) => `<tr><th scope="row" style="width: 40%; text-align: left; font-weight: 600; padding: 10px 12px; border: 1px solid #d9e0e6; background-color: #f5f7f8;">${text(row.characteristic)}</th><td style="padding: 10px 12px; border: 1px solid #d9e0e6;">${text(row.value)}</td></tr>`).join('\n')}</tbody></table>`]
      }
      case 'highlight': {
        const title = text(block.title)
        const content = text(block.content)
        if (!title && !content) return []
        return [`<p style="font-size: 14px; line-height: 1.7; margin: 16px 0; padding: 12px 16px; border-left: 3px solid #1685a3; background-color: #f2f7f8; color: #3b4652;">${title ? `<strong>${title}</strong>${content ? ' ' : ''}` : ''}${content}</p>`]
      }
      case 'divider': return ['<hr style="border: 0; border-top: 1px solid #d9e0e6; margin: 24px 0;">']
    }
  })
  return output.length ? `<div style="font-family: Arial, Helvetica, sans-serif; color: #3b4652;">\n${output.join('\n')}\n</div>` : ''
}
