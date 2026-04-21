'use client';
import { useState } from 'react';
import { ShoppingCart, Filter } from 'lucide-react';

// Product data (car bumpers)
const products = [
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

// Define types
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  carModel: string;
  carYear: string;
  condition: string;
  stock: number;
  image: string;
  featured: boolean;
};

type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Get unique car models
  const carModels = ['all', ...new Set(products.map(p => p.carModel))];

  // Filter products
  const filteredProducts = products.filter((product: Product) => {
    const matchesModel = selectedModel === 'all' || product.carModel === selectedModel;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.carModel.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesModel && matchesSearch;
  });

  // Add to cart
  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.productId === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image
      }]);
    }
    alert('Added to cart!');
  };

  // Update quantity
  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.productId !== productId));
    } else {
      setCart(cart.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      ));
    }
  };

  // Calculate total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Handle checkout
  const handleCheckout = () => {
    const cryptoMessage = `%0A%0A*Crypto Payment Details:*%0A` +
      `BTC Address: 14tVsNZPCthZ2isFad5yoALGc38wM4Z81c%0A` +
      `USDT (TRC20): TMdqTKAooSaH1M3zsEu5PGgkyDSizQTVn5%0A%0A` +
      `Send payment and reply with transaction ID.`;
    
    const orderMessage = `*NEW ORDER!*%0A%0A` +
      `*Items:*%0A${cart.map(item => `- ${item.name} x${item.quantity} = $${item.price * item.quantity}`).join('%0A')}%0A%0A` +
      `*Total: $${total}*${cryptoMessage}`;
    
    window.open(`https://wa.me/254727939626?text=${orderMessage}`, '_blank');
    setCart([]);
    setIsCartOpen(false);
    alert('Order sent! Check WhatsApp for payment instructions.');
  };

  return (
    <>
      {/* Header */}
      <header className="bg-red-600 text-white sticky top-0 z-40 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Car Bumpers Kenya</h1>
            <p className="text-sm">Quality bumpers for Toyota models</p>
          </div>
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative bg-red-700 p-2 rounded-full hover:bg-red-800"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Premium Car Bumpers</h2>
          <p className="text-xl mb-8">For Toyota Mark X, Premio, Axio, Allion, Harrier & More</p>
          <div className="max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search by car model..."
              className="w-full px-4 py-3 rounded-lg text-gray-800"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="mb-8 flex items-center gap-4 overflow-x-auto pb-2">
          <Filter size={20} className="text-gray-600" />
          {carModels.map((model: string) => (
            <button
              key={model}
              onClick={() => setSelectedModel(model)}
              className={`px-4 py-2 rounded-full whitespace-nowrap ${
                selectedModel === model
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {model === 'all' ? 'All Models' : model}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product: Product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{product.carModel} • {product.carYear}</p>
                <p className="text-sm text-gray-500 mb-3">{product.description.substring(0, 100)}...</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-red-600">${product.price}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    product.condition === 'new' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {product.condition}
                  </span>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                  className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition-colors disabled:bg-gray-400"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="flex flex-col h-full">
              <div className="flex justify-between items-center p-4 border-b">
                <h2 className="text-xl font-bold">Your Cart ({cart.length} items)</h2>
                <button onClick={() => setIsCartOpen(false)} className="p-1 hover:bg-gray-100 rounded">
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {cart.length === 0 ? (
                  <p className="text-center text-gray-500 mt-8">Your cart is empty</p>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item: CartItem) => (
                      <div key={item.productId} className="flex gap-4 border-b pb-4">
                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                        <div className="flex-1">
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-red-600 font-bold">${item.price}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              className="p-1 border rounded hover:bg-gray-100"
                            >
                              -
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              className="p-1 border rounded hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t p-4">
                <div className="flex justify-between mb-4">
                  <span className="font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-red-600">${total.toFixed(2)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className="w-full bg-red-600 text-white py-3 rounded-md hover:bg-red-700 disabled:bg-gray-400"
                >
                  Checkout with Crypto
                </button>
                <p className="text-xs text-gray-500 text-center mt-2">
                  BTC & USDT (TRC20) Accepted
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}