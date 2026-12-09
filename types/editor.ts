export type BlockType = 'title' | 'section' | 'paragraph' | 'list' | 'table' | 'highlight' | 'divider'

export type EditorBlock =
  | { id: string; type: 'title'; content: string; level: 1 | 2 }
  | { id: string; type: 'section'; content: string; level: 2 | 3 }
  | { id: string; type: 'paragraph'; content: string }
  | { id: string; type: 'list'; listType: 'ordered' | 'unordered'; items: string[] }
  | { id: string; type: 'table'; hasHeader: boolean; headerCharacteristic: string; headerValue: string; rows: { id: string; characteristic: string; value: string }[] }
  | { id: string; type: 'highlight'; title: string; content: string }
  | { id: string; type: 'divider' }

export const blockLabels: Record<BlockType, string> = {
  title: 'Título principal',
  section: 'Título de seção',
  paragraph: 'Parágrafo',
  list: 'Lista de itens',
  table: 'Tabela de especificações',
  highlight: 'Texto com destaque',
  divider: 'Divisor de seção',
}

export const blockDescriptions: Record<BlockType, string> = {
  title: 'Nome ou chamada do produto',
  section: 'Organize o conteúdo em seções',
  paragraph: 'Texto descritivo e comercial',
  list: 'Benefícios ou itens inclusos',
  table: 'Características e informações',
  highlight: 'Informação importante',
  divider: 'Separador horizontal',
}

export const createBlock = (type: BlockType): EditorBlock => {
  const id = crypto.randomUUID()
  switch (type) {
    case 'title': return { id, type, content: '', level: 1 }
    case 'section': return { id, type, content: '', level: 2 }
    case 'paragraph': return { id, type, content: '' }
    case 'list': return { id, type, listType: 'unordered', items: [''] }
    case 'table': return { id, type, hasHeader: false, headerCharacteristic: 'Característica', headerValue: 'Informação', rows: [{ id: crypto.randomUUID(), characteristic: '', value: '' }] }
    case 'highlight': return { id, type, title: '', content: '' }
    case 'divider': return { id, type }
  }
}

export const createSuggestedBlocks = (): EditorBlock[] => [
  { id: crypto.randomUUID(), type: 'title', level: 1, content: 'Ar-condicionado TCL Split Inverter 24.000 BTUs' },
  { id: crypto.randomUUID(), type: 'section', level: 2, content: 'Visão Geral' },
  { id: crypto.randomUUID(), type: 'paragraph', content: 'O ar-condicionado TCL oferece conforto térmico e eficiência para diferentes ambientes.' },
  { id: crypto.randomUUID(), type: 'section', level: 2, content: 'Características e Benefícios' },
  { id: crypto.randomUUID(), type: 'list', listType: 'unordered', items: ['Tecnologia Inverter', 'Maior eficiência energética', 'Funcionamento silencioso'] },
  { id: crypto.randomUUID(), type: 'section', level: 2, content: 'Especificações Técnicas' },
  { id: crypto.randomUUID(), type: 'table', hasHeader: false, headerCharacteristic: 'Característica', headerValue: 'Informação', rows: [
    { id: crypto.randomUUID(), characteristic: 'Marca', value: 'TCL' },
    { id: crypto.randomUUID(), characteristic: 'Capacidade', value: '24.000 BTUs' },
    { id: crypto.randomUUID(), characteristic: 'Ciclo', value: 'Frio' },
    { id: crypto.randomUUID(), characteristic: 'Tensão', value: '220V' },
  ] },
  { id: crypto.randomUUID(), type: 'section', level: 2, content: 'Conteúdo da Embalagem' },
  { id: crypto.randomUUID(), type: 'list', listType: 'unordered', items: ['Unidade interna', 'Unidade externa', 'Manual do produto'] },
]
