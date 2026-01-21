import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User, Heart, Menu, ChevronRight, Star, Truck, Shield, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Dashboard: React.FC = () => {
  const categories = [
    { name: 'Electronics', icon: '📱', color: 'bg-blue-100' },
    { name: 'Fashion', icon: '👗', color: 'bg-pink-100' },
    { name: 'Home & Garden', icon: '🏠', color: 'bg-green-100' },
    { name: 'Sports', icon: '⚽', color: 'bg-orange-100' },
    { name: 'Beauty', icon: '💄', color: 'bg-purple-100' },
    { name: 'Books', icon: '📚', color: 'bg-yellow-100' },
  ];

  const featuredProducts = [
    { id: 1, name: 'Wireless Headphones', price: 299, originalPrice: 399, rating: 4.8, reviews: 128 },
    { id: 2, name: 'Smart Watch Pro', price: 449, originalPrice: 599, rating: 4.9, reviews: 256 },
    { id: 3, name: 'Laptop Stand', price: 79, originalPrice: 99, rating: 4.7, reviews: 89 },
    { id: 4, name: 'Bluetooth Speaker', price: 149, originalPrice: 199, rating: 4.6, reviews: 312 },
  ];

  const features = [
    { icon: Truck, title: 'Free Delivery', description: 'On orders over $100' },
    { icon: Shield, title: 'Secure Payment', description: '100% secure checkout' },
    { icon: Headphones, title: '24/7 Support', description: 'Dedicated support' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-background-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <Link to="/dashboard" className="flex-shrink-0">
              <img src="/Fodwa name 2 1.png" alt="FODWA" className="h-8" />
            </Link>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="pl-12 pr-4 h-11 bg-secondary border-0 rounded-full w-full"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button className="md:hidden p-2 text-text-dark hover:bg-secondary rounded-lg">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-text-dark hover:bg-secondary rounded-lg relative">
                <Heart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              <button className="p-2 text-text-dark hover:bg-secondary rounded-lg relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                  2
                </span>
              </button>
              <Link 
                to="/profile" 
                className="p-2 text-text-dark hover:bg-secondary rounded-lg"
              >
                <User className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-primary/5 to-background py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-dark mb-4">
                Welcome to <span className="text-primary">FODWA</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
                Discover amazing products at unbeatable prices. Shop the latest trends with fast delivery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button className="h-12 px-8 bg-primary hover:bg-primary-light text-primary-foreground font-semibold rounded-full">
                  Shop Now
                </Button>
                <Button variant="outline" className="h-12 px-8 border-primary text-primary hover:bg-primary/10 rounded-full">
                  View Offers
                </Button>
              </div>
            </div>
            <div className="flex-1 w-full max-w-md lg:max-w-lg">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto bg-primary/30 rounded-full flex items-center justify-center mb-4">
                    <span className="text-5xl">🛍️</span>
                  </div>
                  <p className="text-muted-foreground">Featured Product Image</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-8 bg-background-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-4 p-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-dark">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-text-dark">Shop by Category</h2>
            <button className="flex items-center gap-1 text-primary font-medium hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <button
                key={category.name}
                className={`${category.color} p-6 rounded-2xl text-center hover:shadow-md transition-shadow`}
              >
                <span className="text-4xl mb-2 block">{category.icon}</span>
                <span className="font-medium text-text-dark">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-background-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-text-dark">Featured Products</h2>
            <button className="flex items-center gap-1 text-primary font-medium hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-background rounded-2xl border border-border p-4 hover:shadow-lg transition-shadow group"
              >
                <div className="aspect-square bg-secondary rounded-xl mb-4 flex items-center justify-center relative overflow-hidden">
                  <span className="text-6xl">📦</span>
                  <button className="absolute top-3 right-3 w-8 h-8 bg-background-white rounded-full flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="w-4 h-4 text-text-dark" />
                  </button>
                </div>
                <h3 className="font-semibold text-text-dark mb-1">{product.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-text-dark">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-primary">${product.price}</span>
                  <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text-dark text-background-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <img src="/Fodwa name 2 1.png" alt="FODWA" className="h-8 mb-4" />
              <p className="text-muted-foreground">
                Your trusted e-commerce destination for quality products.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-background-white">About Us</a></li>
                <li><a href="#" className="hover:text-background-white">Contact</a></li>
                <li><a href="#" className="hover:text-background-white">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-background-white">Shipping Info</a></li>
                <li><a href="#" className="hover:text-background-white">Returns</a></li>
                <li><a href="#" className="hover:text-background-white">Order Tracking</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-background-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  📘
                </a>
                <a href="#" className="w-10 h-10 bg-background-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  📸
                </a>
                <a href="#" className="w-10 h-10 bg-background-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  🐦
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-background-white/10 mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 FODWA. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
