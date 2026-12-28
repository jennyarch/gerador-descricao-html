'use client'

import { useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Check, ChevronDown, Clipboard, Code2, Copy, GripVertical, List, Plus, RotateCcw, Trash2, Type, X } from 'lucide-react'
import { blockDescriptions, blockLabels, createBlock, createSuggestedBlocks, type BlockType, type EditorBlock } from '@/types/editor'
import { generateHtml } from '@/lib/html-generator'
import { ThemeToggle } from '@/components/theme-toggle'

const blockOrder: BlockType[] = ['title', 'section', 'paragraph', 'list', 'table', 'highlight', 'divider']

function EmptyEditor({ onTemplate, onBlank }: { onTemplate: () => void; onBlank: () => void }) {
  return <div className="empty-editor">
    <div className="empty-icon"><List size={21} /></div>
    <h2>Vamos montar sua descrição</h2>
    <p>Adicione blocos para organizar as informações do produto. O HTML fica pronto enquanto você escreve.</p>
    <div className="empty-actions">
      <button className="button button-primary" onClick={onTemplate}><Type size={16} /> Usar estrutura sugerida</button>
      <button className="button button-secondary" onClick={onBlank}>Começar em branco</button>
    </div>
  </div>
}

function AddBlockMenu({ onAdd }: { onAdd: (type: BlockType) => void }) {
  const [open, setOpen] = useState(false)
  return <div className="add-menu-wrap">
    <button className="button button-add" onClick={() => setOpen(!open)} aria-expanded={open}><Plus size={17} /> Adicionar bloco <ChevronDown size={15} /></button>
    {open && <>
      <button aria-label="Fechar menu" className="menu-backdrop" onClick={() => setOpen(false)} />
      <div className="add-menu" role="menu">{blockOrder.map((type) => <button key={type} role="menuitem" onClick={() => { onAdd(type); setOpen(false) }}>
        <span className="menu-type">{blockLabels[type]}</span><span className="menu-description">{blockDescriptions[type]}</span>
      </button>)}</div>
    </>}
  </div>
}

function BlockFields({ block, onChange }: { block: EditorBlock; onChange: (next: EditorBlock) => void }) {
  if (block.type === 'divider') return <div className="divider-field"><span>Separador horizontal</span><hr /></div>
  if (block.type === 'title' || block.type === 'section') return <div className="field-stack">
    <div className="field-row"><label className="field-label" htmlFor={`${block.id}-content`}>Texto</label><select aria-label="Nível do título" value={block.level} onChange={(event) => onChange({ ...block, level: Number(event.target.value) } as EditorBlock)}>
      {(block.type === 'title' ? [1, 2] : [2, 3]).map((level) => <option key={level} value={level}>H{level}</option>)}
    </select></div>
    <input id={`${block.id}-content`} className="text-input" placeholder={block.type === 'title' ? 'Ex.: Ar-condicionado Split Inverter' : 'Ex.: Especificações Técnicas'} value={block.content} onChange={(event) => onChange({ ...block, content: event.target.value })} />
  </div>
  if (block.type === 'paragraph') return <div className="field-stack"><label className="field-label" htmlFor={`${block.id}-content`}>Conteúdo</label><textarea id={`${block.id}-content`} className="text-area" rows={4} placeholder="Escreva a descrição do produto..." value={block.content} onChange={(event) => onChange({ ...block, content: event.target.value })} /><span className="field-hint">O texto será exportado como texto simples e escapado com segurança.</span></div>
  if (block.type === 'list') return <div className="field-stack">
    <div className="field-row"><label className="field-label">Formato da lista</label><select aria-label="Formato da lista" value={block.listType} onChange={(event) => onChange({ ...block, listType: event.target.value as 'ordered' | 'unordered' })}><option value="unordered">Com marcadores</option><option value="ordered">Numerada</option></select></div>
    <div className="items-stack">{block.items.map((item, index) => <div className="item-row" key={`${block.id}-${index}`}><span className="item-marker">{block.listType === 'ordered' ? `${index + 1}.` : '•'}</span><input aria-label={`Item ${index + 1}`} className="text-input" value={item} placeholder={`Item ${index + 1}`} onChange={(event) => onChange({ ...block, items: block.items.map((value, itemIndex) => itemIndex === index ? event.target.value : value) })} /><button className="icon-button small" aria-label={`Remover item ${index + 1}`} onClick={() => onChange({ ...block, items: block.items.filter((_, itemIndex) => itemIndex !== index) })} disabled={block.items.length <= 1}><X size={15} /></button></div>)}</div>
    <button className="text-action" onClick={() => onChange({ ...block, items: [...block.items, ''] })}><Plus size={14} /> Adicionar item</button>
  </div>
  if (block.type === 'table') return <div className="field-stack">
    <div className="field-row"><label className="field-label" htmlFor={`${block.id}-header`}>Tipo de tabela</label><select id={`${block.id}-header`} value={block.hasHeader ? 'with-header' : 'without-header'} onChange={(event) => onChange({ ...block, hasHeader: event.target.value === 'with-header' })}><option value="with-header">Com header</option><option value="without-header">Sem header</option></select></div>
    {block.hasHeader && <div className="table-row"><input aria-label="Texto do header da característica" className="text-input" placeholder="Característica" value={block.headerCharacteristic} onChange={(event) => onChange({ ...block, headerCharacteristic: event.target.value })} /><input aria-label="Texto do header da informação" className="text-input" placeholder="Informação" value={block.headerValue} onChange={(event) => onChange({ ...block, headerValue: event.target.value })} /><span className="sr-only">Cabeçalhos da tabela</span></div>}
    <div className="table-head"><span>Característica</span><span>Informação</span><span className="sr-only">Ações</span></div>
    {block.rows.map((row, index) => <div className="table-row" key={row.id}><input aria-label={`Característica da linha ${index + 1}`} className="text-input" placeholder="Ex.: Capacidade" value={row.characteristic} onChange={(event) => onChange({ ...block, rows: block.rows.map((item) => item.id === row.id ? { ...item, characteristic: event.target.value } : item) })} /><input aria-label={`Informação da linha ${index + 1}`} className="text-input" placeholder="Ex.: 24.000 BTUs" value={row.value} onChange={(event) => onChange({ ...block, rows: block.rows.map((item) => item.id === row.id ? { ...item, value: event.target.value } : item) })} /><button className="icon-button small" aria-label={`Remover linha ${index + 1}`} onClick={() => onChange({ ...block, rows: block.rows.filter((item) => item.id !== row.id) })} disabled={block.rows.length <= 1}><X size={15} /></button></div>)}
    <button className="text-action" onClick={() => onChange({ ...block, rows: [...block.rows, { id: crypto.randomUUID(), characteristic: '', value: '' }] })}><Plus size={14} /> Adicionar linha</button>
  </div>
  return <div className="field-stack"><label className="field-label" htmlFor={`${block.id}-highlight-title`}>Título <span className="optional">opcional</span></label><input id={`${block.id}-highlight-title`} className="text-input" placeholder="Ex.: Atenção" value={block.title} onChange={(event) => onChange({ ...block, title: event.target.value })} /><label className="field-label" htmlFor={`${block.id}-highlight-content`}>Mensagem</label><textarea id={`${block.id}-highlight-content`} className="text-area" rows={3} placeholder="Informação importante para o cliente..." value={block.content} onChange={(event) => onChange({ ...block, content: event.target.value })} /></div>
}

function EditorCard({ block, index, total, onChange, onMove, onDuplicate, onDelete, onDragStart, onDrop }: {
  block: EditorBlock; index: number; total: number; onChange: (next: EditorBlock) => void; onMove: (from: number, to: number) => void; onDuplicate: () => void; onDelete: () => void; onDragStart: (index: number) => void; onDrop: (index: number) => void
}) {
  return <article className="block-card" onDragOver={(event) => event.preventDefault()} onDrop={() => onDrop(index)}>
    <div className="block-header"><div className="block-ident"><button className="drag-handle" aria-label={`Arrastar ${blockLabels[block.type]}`} draggable onDragStart={() => onDragStart(index)} title="Arraste para reorganizar"><GripVertical size={17} /></button><span className="block-type">{blockLabels[block.type]}</span><span className="block-position">{String(index + 1).padStart(2, '0')}</span></div>
      <div className="block-actions"><button className="icon-button small" aria-label="Mover bloco para cima" onClick={() => onMove(index, index - 1)} disabled={index === 0}><ArrowUp size={15} /></button><button className="icon-button small" aria-label="Mover bloco para baixo" onClick={() => onMove(index, index + 1)} disabled={index === total - 1}><ArrowDown size={15} /></button><span className="action-divider" /><button className="icon-button small" aria-label="Duplicar bloco" onClick={onDuplicate}><Copy size={15} /></button><button className="icon-button small danger" aria-label="Excluir bloco" onClick={onDelete}><Trash2 size={15} /></button></div>
    </div>
    <div className="block-content"><BlockFields block={block} onChange={onChange} /></div>
  </article>
}

function PreviewPane({ html, mode, onModeChange, copied, onCopy }: { html: string; mode: 'preview' | 'code'; onModeChange: (mode: 'preview' | 'code') => void; copied: boolean; onCopy: () => void }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  return <section className="preview-panel">
    <div className="preview-top"><div><span className="eyebrow">SAÍDA</span><h2>Resultado</h2></div><span className="live-status"><span /> Ao vivo</span></div>
    <div className="preview-tabs" role="tablist" aria-label="Modo de visualização"><button role="tab" aria-selected={mode === 'preview'} className={mode === 'preview' ? 'selected' : ''} onClick={() => onModeChange('preview')}><Type size={15} /> Pré-visualização</button><button role="tab" aria-selected={mode === 'code'} className={mode === 'code' ? 'selected' : ''} onClick={() => onModeChange('code')}><Code2 size={15} /> Código HTML</button></div>
    <div className="preview-body">
      {mode === 'preview' ? <div className="iframe-wrap">{html ? <iframe ref={iframeRef} title="Pré-visualização da descrição" sandbox="" srcDoc={`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:Arial,Helvetica,sans-serif;margin:24px auto;padding:0 20px;max-width:720px;color:#3b4652}*{box-sizing:border-box}table{max-width:100%}img{max-width:100%}</style></head><body>${html}</body></html>`} /> : <div className="preview-empty"><div className="preview-empty-icon"><Type size={20} /></div><p>Sua descrição aparecerá aqui</p><span>Adicione um bloco para começar a visualizar.</span></div>}</div> : <div className="code-wrap"><div className="code-top"><span>HTML pronto para a sua loja</span><button className="icon-button" onClick={onCopy} aria-label="Copiar código"><Clipboard size={16} /></button></div><pre className="code-output"><code>{html || '<!-- Adicione conteúdo para gerar o HTML -->'}</code></pre>{copied && <div className="code-copied"><Check size={14} /> HTML copiado</div>}</div>}
    </div>
    <div className="preview-foot"><span><span className="lock-dot" /> Prévia isolada e segura</span><span>{html ? `${html.length.toLocaleString('pt-BR')} caracteres` : 'Sem conteúdo'}</span></div>
  </section>
}

export default function DescriptionEditor() {
  const [blocks, setBlocks] = useState<EditorBlock[]>(() => createSuggestedBlocks())
  const [mode, setMode] = useState<'preview' | 'code'>('preview')
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null)
  const [textColor, setTextColor] = useState('#5a6b7c')
  const html = useMemo(() => generateHtml(blocks, textColor), [blocks, textColor])

  const updateBlock = (id: string, next: EditorBlock) => setBlocks((current) => current.map((block) => block.id === id ? next : block))
  const addBlock = (type: BlockType) => setBlocks((current) => [...current, createBlock(type)])
  const moveBlock = (from: number, to: number) => setBlocks((current) => {
    if (to < 0 || to >= current.length) return current
    const next = [...current]; const [item] = next.splice(from, 1); next.splice(to, 0, item); return next
  })
  const duplicateBlock = (index: number) => setBlocks((current) => {
    const original = current[index]
    const copy = { ...original, id: crypto.randomUUID() } as EditorBlock
    if (copy.type === 'table') copy.rows = copy.rows.map((row) => ({ ...row, id: crypto.randomUUID() }))
    const next = [...current]; next.splice(index + 1, 0, copy); return next
  })
  const copyHtml = async () => {
    if (!html) return
    setCopyError(false)
    try { await navigator.clipboard.writeText(html); setCopied(true); window.setTimeout(() => setCopied(false), 2400) }
    catch { setCopyError(true); setMode('code') }
  }
  const clearEditor = () => { if (window.confirm('Tem certeza que deseja apagar todos os blocos? Esta ação não pode ser desfeita.')) setBlocks([]) }

  return <main className="app-shell">
    <header className="topbar"><a className="brand" href="#"><img className="brand-mark" src="/logo.svg" alt="" width={34} height={34} /><span className="brand-copy"><strong>Descrevo</strong></span></a><div className="top-actions"><ThemeToggle /><button className="button button-quiet" onClick={() => { if (!blocks.length || window.confirm('Iniciar uma nova descrição? O conteúdo atual será substituído pela estrutura sugerida.')) setBlocks(createSuggestedBlocks()) }}><RotateCcw size={15} /> Nova descrição</button><button className="button button-quiet clear-button" onClick={clearEditor}><Trash2 size={15} /> Limpar</button><button className="button button-primary copy-button" onClick={copyHtml} disabled={!html}>{copied ? <Check size={16} /> : <Clipboard size={16} />}{copied ? 'HTML copiado!' : 'Copiar HTML'}</button></div></header>
    <div className="workspace-heading"><div><div className="breadcrumb">FERRAMENTAS <span>/</span> DESCRIÇÃO DE PRODUTO</div><h1>Monte sua descrição<span>.</span></h1><p>Organize o conteúdo em blocos. O HTML fica pronto para colar na sua loja.</p></div><div className="workspace-note"><span className="note-dot" /> {blocks.length} {blocks.length === 1 ? 'bloco' : 'blocos'} na descrição</div></div>
    <div className="workspace-grid"><section className="editor-panel"><div className="editor-top"><div><span className="eyebrow">CONTEÚDO</span><h2>Editor de blocos</h2></div><div className="field-row"><label className="text-color-control" htmlFor="default-text-color">Cor padrão do texto<input id="default-text-color" type="color" value={textColor} onChange={(event) => setTextColor(event.target.value)} aria-label="Selecionar cor padrão do texto" /></label><span className="editor-count">{blocks.length} blocos</span></div></div>
      <div className="block-list">{blocks.length ? blocks.map((block, index) => <EditorCard key={block.id} block={block} index={index} total={blocks.length} onChange={(next) => updateBlock(block.id, next)} onMove={moveBlock} onDuplicate={() => duplicateBlock(index)} onDelete={() => { if (window.confirm('Excluir este bloco da descrição?')) setBlocks((current) => current.filter((item) => item.id !== block.id)) }} onDragStart={setDraggingIndex} onDrop={(target) => { if (draggingIndex !== null) moveBlock(draggingIndex, target); setDraggingIndex(null) }} />) : <EmptyEditor onTemplate={() => setBlocks(createSuggestedBlocks())} onBlank={() => setBlocks([])} />}</div>
      <div className="editor-footer"><AddBlockMenu onAdd={addBlock} /><span>Arraste os blocos para reorganizar</span></div>
    </section>
    <PreviewPane html={html} mode={mode} onModeChange={setMode} copied={copied} onCopy={copyHtml} />
    </div>
    {copyError && <div className="copy-error" role="alert"><span>Não foi possível copiar automaticamente. Selecione e copie o código HTML.</span><button aria-label="Fechar aviso" onClick={() => setCopyError(false)}><X size={15} /></button></div>}
  </main>
}
