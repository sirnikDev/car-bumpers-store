// This is our simple database for products
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  carModel: string;
  carYear: string;
  condition: 'new' | 'used';
  stock: number;
  image: string;
  featured: boolean;
}

// Sample products (car bumpers)
export const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Front Bumper Toyota Mark X',
    description: 'Original quality front bumper for Toyota Mark X 2010-2015 model',
    price: 250,
    carModel: 'Mark X',
    carYear: '2010-2015',
    condition: 'new',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400',
    featured: true,
  },
  {
    id: '2',
    name: 'Rear Bumper Toyota Premio',
    description: 'High quality rear bumper for Toyota Premio 2012-2018',
    price: 220,
    carModel: 'Premio',
    carYear: '2012-2018',
    condition: 'new',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1552519507-88aa2dfa9fdb?w=400',
    featured: true,
  },
  {
    id: '3',
    name: 'Front Bumper Toyota Axio',
    description: 'Durable front bumper for Toyota Axio',
    price: 200,
    carModel: 'Axio',
    carYear: '2010-2016',
    condition: 'used',
    stock: 5,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400',
    featured: false,
  },
  {
    id: '4',
    name: 'Sport Bumper Toyota Allion',
    description: 'Sport style front bumper for Toyota Allion',
    price: 280,
    carModel: 'Allion',
    carYear: '2015-2020',
    condition: 'new',
    stock: 7,
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400',
    featured: true,
  },
  {
    id: '5',
    name: 'Front Bumper Toyota Harrier',
    description: 'Premium front bumper for Toyota Harrier',
    price: 350,
    carModel: 'Harrier',
    carYear: '2013-2019',
    condition: 'new',
    stock: 4,
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=400',
    featured: false,
  },
  {
    id: '6',
    name: 'Rear Bumper Toyota Fielder',
    description: 'Original rear bumper for Toyota Fielder',
    price: 190,
    carModel: 'Fielder',
    carYear: '2010-2017',
    condition: 'used',
    stock: 6,
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7fa0ac7?w=400',
    featured: false,
  },
];