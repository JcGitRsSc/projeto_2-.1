export interface Bebida {
  id: number;
  nome: string;
  descricao: string;
  volume: string;
  valor: number;
  imagem: string;
}

export const bebidas: Bebida[] = [
  {
    id: 101,
    nome: 'Coca-Cola Lata',
    descricao: 'Refrigerante Coca-Cola original bem gelado.',
    volume: '350ml',
    valor: 6.5,
    imagem:
      'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 102,
    nome: 'Guaraná Antarctica Lata',
    descricao: 'Refrigerante sabor guaraná tradicional gelado.',
    volume: '350ml',
    valor: 6.0,
    imagem:
      'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 103,
    nome: 'Suco Natural de Laranja',
    descricao: 'Suco de laranja espremido na hora, sem conservantes.',
    volume: '500ml',
    valor: 9.5,
    imagem:
      'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 104,
    nome: 'Milkshake de Chocolate',
    descricao: 'Sorvete cremoso de chocolate batido com calda artesanal e chantilly.',
    volume: '400ml',
    valor: 15.9,
    imagem:
      'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 105,
    nome: 'Água Mineral com Gás',
    descricao: 'Água mineral natural gaseificada gelada.',
    volume: '500ml',
    valor: 4.5,
    imagem:
      'https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 106,
    nome: 'Chá Gelado de Pêssego',
    descricao: 'Chá preto gelado com toque refrescante de pêssego e limão.',
    volume: '450ml',
    valor: 8.0,
    imagem:
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80',
  },
];