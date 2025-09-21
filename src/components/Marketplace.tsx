import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Search, 
  Filter, 
  Palette, 
  MapPin, 
  Star, 
  Heart,
  Sparkles,
  Globe
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  type: 'artisan' | 'buyer';
  email: string;
  avatar?: string;
}

interface Product {
  id: string;
  name: string;
  description: string;
  culturalStory: string;
  price: number;
  images: string[];
  artisan: {
    name: string;
    location: string;
    specialization: string;
  };
  category: string;
  materials: string[];
  inStock: boolean;
  rating: number;
  reviews: number;
}

interface MarketplaceProps {
  user: User | null;
  onProductSelect: (product: Product) => void;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function Marketplace({ user, onProductSelect, onNavigate, onLogout }: MarketplaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const products: Product[] = [
    {
      id: '1',
      name: 'Handwoven Pashmina Shawl',
      description: 'Exquisite cashmere shawl woven using traditional Kashmiri techniques passed down through generations.',
      culturalStory: 'This Pashmina represents 200 years of Kashmiri heritage, where each thread tells a story of mountain shepherds and their precious Changthangi goats.',
      price: 12500,
      images: ['https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMHRyYWRpdGlvbmFsJTIwY3JhZnRzfGVufDF8fHx8MTc1ODM5OTMwMnww&ixlib=rb-4.1.0&q=80&w=600'],
      artisan: {
        name: 'Priya Sharma',
        location: 'Kashmir, India',
        specialization: 'Pashmina Weaving'
      },
      category: 'textiles',
      materials: ['Cashmere', 'Natural dyes'],
      inStock: true,
      rating: 4.8,
      reviews: 127
    },
    {
      id: '2',
      name: 'Blue Pottery Vase Set',
      description: 'Traditional Rajasthani blue pottery with intricate floral patterns, hand-painted by master craftsmen.',
      culturalStory: 'Originating from Persia and perfected in Jaipur, this blue pottery technique has been preserving artistic traditions for over 300 years.',
      price: 3200,
      images: ['https://images.unsplash.com/photo-1589051088132-06f36a22012a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwY2VyYW1pYyUyMGFydGlzYW4lMjBoYW5kc3xlbnwxfHx8fDE3NTgzOTkyOTl8MA&ixlib=rb-4.1.0&q=80&w=600'],
      artisan: {
        name: 'Ravi Kumar',
        location: 'Jaipur, Rajasthan',
        specialization: 'Blue Pottery'
      },
      category: 'pottery',
      materials: ['Clay', 'Natural glazes', 'Cobalt oxide'],
      inStock: true,
      rating: 4.9,
      reviews: 89
    },
    {
      id: '3',
      name: 'Block Print Table Runner',
      description: 'Hand-block printed cotton table runner featuring traditional motifs and natural indigo dyes.',
      culturalStory: 'The art of block printing in Rajasthan dates back to the 12th century, with each wooden block carved by master artisans.',
      price: 1800,
      images: ['https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhcnRpc2FuJTIwY3JhZnRzJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU4Mzk5Mjk3fDA&ixlib=rb-4.1.0&q=80&w=600'],
      artisan: {
        name: 'Meera Devi',
        location: 'Bagru, Rajasthan',
        specialization: 'Block Printing'
      },
      category: 'textiles',
      materials: ['Cotton', 'Natural dyes', 'Wooden blocks'],
      inStock: true,
      rating: 4.7,
      reviews: 156
    },
    {
      id: '4',
      name: 'Madhubani Painting Canvas',
      description: 'Authentic Madhubani artwork depicting traditional folklore and nature themes from Bihar.',
      culturalStory: 'Madhubani art, practiced by women in Bihar for centuries, was originally created on mud walls to bring prosperity and happiness.',
      price: 5500,
      images: ['https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhcnRpc2FuJTIwY3JhZnRzJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU4Mzk5Mjk3fDA&ixlib=rb-4.1.0&q=80&w=600'],
      artisan: {
        name: 'Sunita Jha',
        location: 'Madhubani, Bihar',
        specialization: 'Madhubani Painting'
      },
      category: 'paintings',
      materials: ['Canvas', 'Natural pigments', 'Bamboo brushes'],
      inStock: true,
      rating: 4.6,
      reviews: 78
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'textiles', label: 'Textiles' },
    { value: 'pottery', label: 'Pottery' },
    { value: 'paintings', label: 'Paintings' },
    { value: 'jewelry', label: 'Jewelry' },
    { value: 'woodwork', label: 'Woodwork' }
  ];

  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-2000', label: 'Under ₹2,000' },
    { value: '2000-5000', label: '₹2,000 - ₹5,000' },
    { value: '5000-10000', label: '₹5,000 - ₹10,000' },
    { value: '10000+', label: 'Above ₹10,000' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.artisan.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    const matchesPrice = priceRange === 'all' || (() => {
      const [min, max] = priceRange.split('-').map(p => p === '' ? Infinity : parseInt(p));
      return product.price >= min && (max === undefined ? true : product.price <= max);
    })();
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Palette className="h-8 w-8 text-primary" />
            <span className="text-xl">ArtisanHub</span>
            <Badge variant="secondary">Marketplace</Badge>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            {user?.type === 'artisan' && (
              <Button variant="ghost" onClick={() => onNavigate('artisan-dashboard')}>
                My Dashboard
              </Button>
            )}
            <Button variant="ghost" onClick={() => onNavigate('ai-tools')}>
              AI Tools
            </Button>
          </nav>

          <div className="flex items-center space-x-3">
            {user ? (
              <>
                <span>Welcome, {user.name}</span>
                <Button variant="outline" onClick={onLogout}>Logout</Button>
              </>
            ) : (
              <Button onClick={() => onNavigate('auth')}>Sign In</Button>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl mb-4">
            Discover Authentic Indian Crafts
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Every piece tells a story. Every purchase preserves a tradition. 
            Shop directly from master artisans across India.
          </p>
          
          {user && (
            <Card className="max-w-lg mx-auto p-4 bg-gradient-to-r from-primary/5 to-secondary/5">
              <div className="flex items-center space-x-3">
                <Sparkles className="h-6 w-6 text-primary" />
                <div className="text-left">
                  <h3 className="font-medium">Personalized for You</h3>
                  <p className="text-sm text-muted-foreground">
                    Based on your preferences, we recommend textiles and pottery
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search crafts, artisans, or regions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-3">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {priceRanges.map(range => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredProducts.map((product) => (
            <Card 
              key={product.id} 
              className="group cursor-pointer hover:shadow-lg transition-all duration-300"
              onClick={() => onProductSelect(product)}
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback 
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                >
                  <Heart className="h-4 w-4" />
                </Button>
                <Badge className="absolute top-2 left-2 bg-primary">
                  <Globe className="h-3 w-3 mr-1" />
                  Authentic
                </Badge>
              </div>
              
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium group-hover:text-primary transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center space-x-1 text-sm">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{product.rating}</span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="flex items-center text-xs text-muted-foreground mb-3">
                  <MapPin className="h-3 w-3 mr-1" />
                  <span>{product.artisan.name} • {product.artisan.location}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-lg font-medium">
                    ₹{product.price.toLocaleString()}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {product.artisan.specialization}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl mb-2">No products found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
            <Button variant="outline" onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setPriceRange('all');
            }}>
              Clear Filters
            </Button>
          </div>
        )}

        {/* Featured Artisans */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl mb-4">Featured Artisans</h2>
            <p className="text-muted-foreground">Meet the master craftspeople behind these beautiful creations</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {products.slice(0, 3).map((product) => (
              <Card key={product.artisan.name} className="text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Palette className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-medium mb-1">{product.artisan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{product.artisan.specialization}</p>
                  <p className="text-xs text-muted-foreground flex items-center justify-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {product.artisan.location}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 p-8 text-center">
          <h3 className="text-xl mb-2">Stay Connected with Artisan Stories</h3>
          <p className="text-muted-foreground mb-6">
            Get weekly updates on new crafts, artisan spotlights, and cultural stories
          </p>
          <div className="flex max-w-md mx-auto gap-3">
            <Input placeholder="Enter your email" />
            <Button>Subscribe</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}