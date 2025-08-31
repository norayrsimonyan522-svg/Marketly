import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart, Star, Phone, Mail, Truck, RotateCcw, Lock, Headphones } from "lucide-react";

const mockProducts = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    description: "Noise-cancelling over-ear headphones with 30-hour battery life",
    price: 199.99,
    originalPrice: 249.99,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    rating: 5.0,
    reviewCount: 124,
    discount: 20
  },
  {
    id: "2", 
    name: "Classic Denim Jacket",
    description: "Vintage-style denim jacket made from premium cotton",
    price: 79.99,
    imageUrl: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    rating: 4.0,
    reviewCount: 89
  },
  {
    id: "3",
    name: "Latest Smartphone Pro", 
    description: "128GB storage, triple camera system, 5G enabled",
    price: 899.99,
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    rating: 4.5,
    reviewCount: 256,
    isNew: true
  },
  {
    id: "4",
    name: "Modern Indoor Plant",
    description: "Low-maintenance plant perfect for home decoration", 
    price: 34.99,
    imageUrl: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    rating: 4.0,
    reviewCount: 67
  }
];

export default function Landing() {
  const handleLoginRedirect = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between py-2 text-sm text-muted-foreground border-b border-border">
            <div className="flex items-center space-x-4">
              <span><Phone className="w-3 h-3 inline mr-1" /> +1 (555) 123-4567</span>
              <span><Mail className="w-3 h-3 inline mr-1" /> support@honorshop.com</span>
            </div>
            <div className="flex items-center space-x-4">
              <span>Free shipping on orders over $50</span>
              <button 
                onClick={handleLoginRedirect}
                className="hover:text-foreground transition-colors"
                data-testid="button-admin-login"
              >
                Admin Login
              </button>
            </div>
          </div>
          
          {/* Main Header */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary mr-8" data-testid="text-brand-name">Honor Shop Market</h1>
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="hover:text-primary transition-colors" data-testid="link-home">Home</a>
                <a href="#" className="hover:text-primary transition-colors" data-testid="link-categories">Categories</a>
                <a href="#" className="hover:text-primary transition-colors" data-testid="link-about">About</a>
                <a href="#" className="hover:text-primary transition-colors" data-testid="link-contact">Contact</a>
              </nav>
            </div>
            
            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-8">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="w-full px-4 py-2 pl-10 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                  data-testid="input-search"
                />
                <div className="absolute left-3 top-3 text-muted-foreground">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={handleLoginRedirect}
                data-testid="button-account"
                className="hover:text-primary transition-colors"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Account
              </Button>
              <Button 
                variant="ghost"
                className="hover:text-primary transition-colors"
                data-testid="button-wishlist"
              >
                <Heart className="w-4 h-4 mr-1" />
                Wishlist <Badge variant="secondary" className="ml-1">0</Badge>
              </Button>
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-cart"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart <Badge variant="secondary" className="ml-1 bg-primary-foreground text-primary">0</Badge>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-4" data-testid="text-hero-title">Welcome to Honor Shop Market</h2>
          <p className="text-xl mb-8" data-testid="text-hero-subtitle">Discover amazing products at unbeatable prices</p>
          <div className="flex justify-center space-x-4">
            <Button 
              className="bg-primary-foreground text-primary px-8 py-3 text-lg font-semibold hover:bg-primary-foreground/90"
              data-testid="button-shop-now"
            >
              Shop Now
            </Button>
            <Button 
              variant="outline"
              className="border-2 border-primary-foreground text-primary-foreground px-8 py-3 text-lg font-semibold hover:bg-primary-foreground hover:text-primary"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-6" data-testid="text-featured-products">Featured Products</h3>
          
          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300" data-testid={`card-product-${product.id}`}>
                <div className="relative overflow-hidden">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    data-testid={`img-product-${product.id}`}
                  />
                  <div className="absolute top-2 right-2">
                    <Button 
                      size="sm" 
                      variant="secondary" 
                      className="p-2 rounded-full shadow-md hover:text-destructive"
                      data-testid={`button-wishlist-${product.id}`}
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                  {product.discount && (
                    <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground" data-testid={`badge-discount-${product.id}`}>
                      -{product.discount}%
                    </Badge>
                  )}
                  {product.isNew && (
                    <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground" data-testid={`badge-new-${product.id}`}>
                      New
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2" data-testid={`text-product-name-${product.id}`}>{product.name}</h4>
                  <p className="text-muted-foreground text-sm mb-2" data-testid={`text-product-description-${product.id}`}>{product.description}</p>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400 text-sm">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`}
                        />
                      ))}
                    </div>
                    <span className="text-muted-foreground text-sm ml-2" data-testid={`text-review-count-${product.id}`}>({product.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-primary" data-testid={`text-price-${product.id}`}>${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-muted-foreground line-through ml-2" data-testid={`text-original-price-${product.id}`}>${product.originalPrice}</span>
                      )}
                    </div>
                    <Button 
                      onClick={handleLoginRedirect}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      data-testid={`button-add-cart-${product.id}`}
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      {/* Trust Section */}
      <section className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div data-testid="trust-free-shipping">
              <Truck className="text-primary text-3xl mb-4 mx-auto" />
              <h3 className="font-semibold mb-2">Free Shipping</h3>
              <p className="text-muted-foreground text-sm">On orders over $50</p>
            </div>
            <div data-testid="trust-easy-returns">
              <RotateCcw className="text-primary text-3xl mb-4 mx-auto" />
              <h3 className="font-semibold mb-2">Easy Returns</h3>
              <p className="text-muted-foreground text-sm">30-day return policy</p>
            </div>
            <div data-testid="trust-secure-payment">
              <Lock className="text-primary text-3xl mb-4 mx-auto" />
              <h3 className="font-semibold mb-2">Secure Payment</h3>
              <p className="text-muted-foreground text-sm">SSL encrypted checkout</p>
            </div>
            <div data-testid="trust-24-7-support">
              <Headphones className="text-primary text-3xl mb-4 mx-auto" />
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-muted-foreground text-sm">Customer service available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold text-primary mb-4" data-testid="text-footer-brand">Honor Shop Market</h3>
              <p className="text-sm mb-4">Your trusted e-commerce destination for quality products at competitive prices.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-about">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-contact-footer">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-faq">FAQ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-shipping">Shipping Info</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-electronics">Electronics</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-clothing">Clothing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-home-garden">Home & Garden</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-sports">Sports</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-sm mb-4">Subscribe to get updates on new products and offers.</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-3 py-2 text-foreground rounded-l-lg"
                  data-testid="input-newsletter-email"
                />
                <Button className="bg-primary text-primary-foreground rounded-r-lg rounded-l-none hover:bg-primary/90" data-testid="button-newsletter-subscribe">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 Honor Shop Market. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
