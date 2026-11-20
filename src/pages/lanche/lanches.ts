import type { Lanche } from '../../../../types/lanche'
export interface Lanche {
  id: number
  nome: string
  descricao: string
  valor: number
  imagem: string
}

export const lanches: Lanche[] = [
  {
    id: 1,
    nome: 'X-Burger',
    descricao: 'Pão macio, hambúrguer bovino de 120g, queijo prato, alface e tomate.',
    valor: 18.9,
    imagem:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    nome: 'X-Bacon',
    descricao: 'Hambúrguer bovino, fatias crocantes de bacon, queijo cheddar e molho especial.',
    valor: 24.5,
    imagem:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    nome: 'Cachorro-Quente',
    descricao: 'Salsicha, purê de batata, vinagrete, milho, ervilha e batata palha.',
    valor: 14.0,
    imagem:
      'https://images.unsplash.com/photo-1612392062631-94dd858cba88?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    nome: 'Sanduíche Natural',
    descricao: 'Pão integral, peito de peru, ricota, cenoura ralada e folhas verdes.',
    valor: 16.5,
    imagem:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    nome: 'Pizza Fatia',
    descricao: 'Fatia grande de pizza de mussarela com tomate e orégano.',
    valor: 9.9,
    imagem:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    nome: 'Batata Frita',
    descricao: 'Porção crocante de batatas fritas com sal e opção de molho.',
    valor: 12.0,
    imagem:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
  },
]
