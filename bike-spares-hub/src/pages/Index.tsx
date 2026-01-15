import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, Headphones, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import heroBg from "@/assets/hero-bg.jpg";
import brakeSystem from "@/assets/products/brake-system.jpg";
import chainSprocket from "@/assets/products/chain-sprocket.jpg";
import piston from "@/assets/products/piston.jpg";
import airFilter from "@/assets/products/air-filter.jpg";
import engineParts from "@/assets/categories/engine-parts.jpg";
import brakeParts from "@/assets/categories/brake-parts.jpg";
import electrical from "@/assets/categories/electrical.jpg";
import suspension from "@/assets/categories/suspension.jpg";

const featuredProducts = [
  {
    id: 1,
    name: "Premium Brake Disc - Royal Enfield Classic 350",
    price: 2499,
    originalPrice: 3299,
    image: brakeSystem,
    category: "Brake Systems",
    rating: 5,
    inStock: true,
  },
  {
    id: 2,
    name: "Heavy Duty Chain Sprocket Kit - 428H",
    price: 1899,
    originalPrice: 2499,
    image: chainSprocket,
    category: "Transmission",
    rating: 4,
    inStock: true,
  },
  {
    id: 3,
    name: "Forged Piston Assembly - 150cc",
    price: 3299,
    image: piston,
    category: "Engine Parts",
    rating: 5,
    inStock: true,
  },
  {
    id: 4,
    name: "High Flow Air Filter - Universal",
    price: 799,
    originalPrice: 1199,
    image: airFilter,
    category: "Filters",
    rating: 4,
    inStock: false,
  },
];

const categories = [
  { name: "Engine Parts", image: engineParts, productCount: 245 },
  { name: "Brake Systems", image: brakeParts, productCount: 128 },
  { name: "Electrical", image: electrical, productCount: 189 },
  { name: "Suspension", image: suspension, productCount: 97 },
];

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders above ₹2,000",
  },
  {
    icon: Shield,
    title: "Genuine Parts",
    description: "100% authentic products",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Expert assistance anytime",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "7-day return policy",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-16">
          <div className="max-w-2xl animate-slide-up">
            <span className="inline-block px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-primary text-sm font-medium mb-6">
              Premium Motorcycle Parts
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-wider mb-6 leading-none">
              RIDE WITH
              <span className="block text-gradient">CONFIDENCE</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg">
              India's trusted destination for genuine motorcycle spare parts.
              Quality components at unbeatable prices.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <Button variant="hero" size="xl">
                  Shop Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/categories">
                <Button variant="outline" size="xl">
                  Browse Categories
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-8 border-y border-border bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-primary text-sm uppercase tracking-wider font-medium">Browse by</span>
              <h2 className="font-display text-4xl md:text-5xl tracking-wider mt-1">CATEGORIES</h2>
            </div>
            <Link to="/categories">
              <Button variant="outline">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.name} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-primary text-sm uppercase tracking-wider font-medium">Top Picks</span>
              <h2 className="font-display text-4xl md:text-5xl tracking-wider mt-1">FEATURED PARTS</h2>
            </div>
            <Link to="/products">
              <Button variant="outline">
                Shop All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/20">
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20">
              <img src={heroBg} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10 p-8 md:p-12 lg:p-16 max-w-xl">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-wider mb-4">
                GET 15% OFF YOUR FIRST ORDER
              </h2>
              <p className="text-muted-foreground mb-6">
                Sign up today and receive a special discount on your first purchase.
                Plus, get exclusive access to deals and new arrivals.
              </p>
              <Link to="/auth">
                <Button variant="hero" size="lg">
                  Create Account
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "10K+", label: "Products" },
              { value: "50K+", label: "Happy Customers" },
              { value: "500+", label: "Brands" },
              { value: "100%", label: "Genuine Parts" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-4xl md:text-5xl text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
