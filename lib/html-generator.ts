import type { EditorBlock } from '@/types/editor'

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character] as string)
}

const text = (value: string) => escapeHtml(value.trim())

export function generateHtml(blocks: EditorBlock[], textColor = '#5a6b7c'): string {
  const safeTextColor = /^#[0-9a-fA-F]{6}$/.test(textColor) ? textColor : '#5a6b7c'
  const output = blocks.flatMap((block) => {
    switch (block.type) {
      case 'title': {
        const content = text(block.content)
        return content ? [`<h${block.level} style="${block.level === 2 ? 'margin: 0 0 18px 0; font-size: 22px; line-height: 1.3; color: ${safeTextColor};' : 'font-size: 24px; line-height: 1.35; margin: 0 0 16px; color: ${safeTextColor};'}">${content}</h${block.level}>`] : []
      }
      case 'section': {
        const content = text(block.content)
        return content ? [`<h${block.level} style="${block.level === 2 ? 'margin: 0 0 18px 0; font-size: 22px; line-height: 1.3; color: ${safeTextColor};' : 'margin: 0 0 8px 0; font-size: 18px; color: ${safeTextColor};'}">${content}</h${block.level}>`] : []
      }
      case 'paragraph': {
        const content = text(block.content)
        return content ? [`<p style="margin: 0 0 20px 0; color: ${safeTextColor};">${content.replace(/\n/g, '<br>')}</p>`] : []
      }
      case 'list': {
        const items = block.items.map(text).filter(Boolean)
        if (!items.length) return []
        const tag = block.listType === 'ordered' ? 'ol' : 'ul'
        return [`<${tag} style="margin: 0 0 20px 0; padding-left: 22px;">${items.map((item) => `<li style="margin-bottom: 8px; color: ${safeTextColor};">${item}</li>`).join('\n')}</${tag}>`]
      }
      case 'table': {
        const rows = block.rows.filter((row) => row.characteristic.trim() || row.value.trim())
        if (!rows.length) return []
        const tableHeader = block.hasHeader ? `<thead><tr><th scope="col" style="text-align: left; padding: 10px 12px; border: 1px solid #d9e0e6; background-color: #f5f7f8;">${text(block.headerCharacteristic)}</th><th scope="col" style="text-align: left; padding: 10px 12px; border: 1px solid #d9e0e6; background-color: #f5f7f8;">${text(block.headerValue)}</th></tr></thead>` : ''
        return [`<table style="width: 100%; border-collapse: collapse; font-size: 14px; margin: 0 0 20px; color: ${safeTextColor};">${tableHeader}<tbody>${rows.map((row) => `<tr><th scope="row" style="width: 40%; text-align: left; font-weight: 600; padding: 10px 12px; border: 1px solid #d9e0e6; background-color: #f5f7f8;">${text(row.characteristic)}</th><td style="padding: 10px 12px; border: 1px solid #d9e0e6;">${text(row.value)}</td></tr>`).join('\n')}</tbody></table>`]
      }
      case 'highlight': {
        const title = text(block.title)
        const content = text(block.content)
        if (!title && !content) return []
        return [`<p style="margin: 0 0 20px 0; padding: 12px 16px; border-left: 3px solid #1685a3; background-color: #f2f7f8; color: ${safeTextColor};">${title ? `<strong style="color: ${safeTextColor};">${title}</strong>${content ? ' ' : ''}` : ''}${content}</p>`]
      }
      case 'divider': return ['<hr style="border: 0; border-top: 1px solid #d9e0e6; margin: 24px 0;">']
    }
  })
  return output.length ? `<div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.5; color: ${safeTextColor};">\n${output.join('\n')}\n</div>` : ''
}
