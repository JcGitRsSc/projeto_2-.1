export interface Incremento {
  id: string;
  nome: string;
  preco: number;
}

export const INCREMENTOS_DISPONIVEIS: Incremento[] = [
  { id: 'bacon', nome: 'Bacon Crocante Extra', preco: 4.5 },
  { id: 'cheddar', nome: 'Queijo Cheddar Cremoso', preco: 3.5 },
  { id: 'hamburguer', nome: 'Hambúrguer Bovino 120g Extra', preco: 7.0 },
  { id: 'ovo', nome: 'Ovo Caipira na Chapa', preco: 2.5 },
  { id: 'maionese', nome: 'Maionese Verde da Casa (Pote)', preco: 2.0 },
];