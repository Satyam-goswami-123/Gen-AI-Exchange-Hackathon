import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { ArtisanDashboard } from './components/ArtisanDashboard';
import { Marketplace } from './components/Marketplace';
import { ProductDetails } from './components/ProductDetails';
import { AITools } from './components/AITools';
import { AuthFlow } from './components/AuthFlow';

type Page = 'landing' | 'artisan-dashboard' | 'marketplace' | 'product-details' | 'ai-tools' | 'auth';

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

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAuth = (userData: User) => {
    setUser(userData);
    setCurrentPage(userData.type === 'artisan' ? 'artisan-dashboard' : 'marketplace');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-details');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} user={user} onLogout={handleLogout} />;
      case 'auth':
        return <AuthFlow onAuth={handleAuth} onBack={() => setCurrentPage('landing')} />;
      case 'artisan-dashboard':
        return <ArtisanDashboard user={user} onNavigate={setCurrentPage} onLogout={handleLogout} />;
      case 'marketplace':
        return <Marketplace user={user} onProductSelect={handleProductSelect} onNavigate={setCurrentPage} onLogout={handleLogout} />;
      case 'product-details':
        return <ProductDetails product={selectedProduct} onBack={() => setCurrentPage('marketplace')} user={user} />;
      case 'ai-tools':
        return <AITools onBack={() => setCurrentPage(user?.type === 'artisan' ? 'artisan-dashboard' : 'marketplace')} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} user={user} onLogout={handleLogout} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderPage()}
    </div>
  );
}