export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Camisa Polo',
    price: 25.00,
    image: 'https://via.placeholder.com/150',
    category: 'Roupas',
    description: 'Camisa polo em bom estado, tamanho M.',
  },
  {
    id: '2',
    name: 'Calça Jeans',
    price: 40.00,
    image: 'https://via.placeholder.com/150',
    category: 'Roupas',
    description: 'Calça jeans azul, tamanho 38.',
  },
  {
    id: '3',
    name: 'Tênis Esportivo',
    price: 60.00,
    image: 'https://via.placeholder.com/150',
    category: 'Calçados',
    description: 'Tênis esportivo confortável, tamanho 42.',
  },
  {
    id: '4',
    name: 'Bolsa de Couro',
    price: 80.00,
    image: 'https://via.placeholder.com/150',
    category: 'Acessórios',
    description: 'Bolsa de couro preta, em excelente estado.',
  },
  {
    id: '5',
    name: 'Jaqueta de Couro',
    price: 120.00,
    image: 'https://via.placeholder.com/150',
    category: 'Roupas',
    description: 'Jaqueta de couro marrom, tamanho L.',
  },
];