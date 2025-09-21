import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Plus, 
  Palette, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Globe, 
  Sparkles,
  Edit3,
  Eye,
  Package
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  type: 'artisan' | 'buyer';
  email: string;
  avatar?: string;
}

interface ArtisanDashboardProps {
  user: User | null;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function ArtisanDashboard({ user, onNavigate, onLogout }: ArtisanDashboardProps) {
  const [products] = useState([
    {
      id: '1',
      name: 'Handwoven Pashmina Shawl',
      description: 'Exquisite cashmere shawl woven using traditional Kashmiri techniques',
      price: 12500,
      image: 'https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMHRyYWRpdGlvbmFsJTIwY3JhZnRzfGVufDF8fHx8MTc1ODM5OTMwMnww&ixlib=rb-4.1.0&q=80&w=400',
      status: 'active',
      views: 1247,
      sales: 23,
      rating: 4.8
    },
    {
      id: '2',
      name: 'Blue Pottery Vase Set',
      description: 'Traditional Rajasthani blue pottery with intricate floral patterns',
      price: 3200,
      image: 'https://images.unsplash.com/photo-1589051088132-06f36a22012a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwY2VyYW1pYyUyMGFydGlzYW4lMjBoYW5kc3xlbnwxfHx8fDE3NTgzOTkyOTl8MA&ixlib=rb-4.1.0&q=80&w=400',
      status: 'active',
      views: 892,
      sales: 18,
      rating: 4.9
    },
    {
      id: '3',
      name: 'Block Print Table Runner',
      description: 'Hand-block printed cotton table runner with traditional motifs',
      price: 1800,
      image: 'https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhcnRpc2FuJTIwY3JhZnRzJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU4Mzk5Mjk3fDA&ixlib=rb-4.1.0&q=80&w=400',
      status: 'draft',
      views: 0,
      sales: 0,
      rating: 0
    }
  ]);

  const stats = {
    totalRevenue: 145800,
    totalSales: 67,
    totalViews: 5432,
    avgRating: 4.8
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Palette className="h-8 w-8 text-primary" />
            <span className="text-xl">ArtisanHub</span>
            <Badge variant="secondary">Artisan Dashboard</Badge>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Button variant="ghost" onClick={() => onNavigate('marketplace')}>
              Browse Marketplace
            </Button>
            <Button variant="ghost" onClick={() => onNavigate('ai-tools')}>
              AI Tools
            </Button>
          </nav>

          <div className="flex items-center space-x-3">
            <span>Welcome, {user?.name}</span>
            <Button variant="outline" onClick={onLogout}>Logout</Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Manage your craft listings and grow your global business</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl">₹{stats.totalRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Sales</p>
                  <p className="text-2xl">{stats.totalSales}</p>
                </div>
                <Package className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Profile Views</p>
                  <p className="text-2xl">{stats.totalViews.toLocaleString()}</p>
                </div>
                <Eye className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Rating</p>
                  <p className="text-2xl">{stats.avgRating}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">My Products</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl">Your Products</h2>
                  <p className="text-muted-foreground">Manage your craft listings and descriptions</p>
                </div>
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={() => onNavigate('ai-tools')}>
                    <Sparkles className="h-4 w-4 mr-2" />
                    AI Content Generator
                  </Button>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Product
                  </Button>
                </div>
              </div>

              <div className="grid gap-6">
                {products.map((product) => (
                  <Card key={product.id}>
                    <CardContent className="p-6">
                      <div className="flex space-x-6">
                        <ImageWithFallback 
                          src={product.image}
                          alt={product.name}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-lg mb-1">{product.name}</h3>
                              <p className="text-sm text-muted-foreground mb-2">{product.description}</p>
                              <div className="flex items-center space-x-4 text-sm">
                                <span className="font-medium">₹{product.price.toLocaleString()}</span>
                                <Badge variant={product.status === 'active' ? 'default' : 'secondary'}>
                                  {product.status}
                                </Badge>
                                {product.rating > 0 && (
                                  <span className="text-muted-foreground">
                                    ⭐ {product.rating} rating
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Edit3 className="h-4 w-4" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          
                          <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Views:</span>
                              <span className="ml-1 font-medium">{product.views}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Sales:</span>
                              <span className="ml-1 font-medium">{product.sales}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Conversion:</span>
                              <span className="ml-1 font-medium">
                                {product.views > 0 ? ((product.sales / product.views) * 100).toFixed(1) : 0}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl mb-2">Analytics & Insights</h2>
                <p className="text-muted-foreground">Track your performance and growth metrics</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Sales Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>This Month</span>
                        <span className="font-medium">₹24,500</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Last Month</span>
                        <span className="font-medium">₹18,200</span>
                      </div>
                      <div className="flex justify-between items-center text-green-600">
                        <span>Growth</span>
                        <span className="font-medium">+34.6%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Globe className="h-5 w-5 mr-2" />
                      Global Reach
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Countries Reached</span>
                        <span className="font-medium">15</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>International Sales</span>
                        <span className="font-medium">68%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Top Market</span>
                        <span className="font-medium">United States</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>AI-Generated Content Performance</CardTitle>
                  <CardDescription>
                    See how AI-powered descriptions are improving your sales
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-medium text-blue-600">+45%</div>
                      <div className="text-sm text-muted-foreground">Click-through Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-medium text-green-600">+32%</div>
                      <div className="text-sm text-muted-foreground">Conversion Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-medium text-purple-600">12</div>
                      <div className="text-sm text-muted-foreground">Languages Translated</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="profile">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl mb-2">Artisan Profile</h2>
                <p className="text-muted-foreground">Manage your public profile and craft story</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Your Craft Story</CardTitle>
                  <CardDescription>
                    Share your heritage and techniques with the world
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Cultural Heritage</h4>
                      <p className="text-sm text-muted-foreground">
                        Our family has been practicing traditional Kashmiri Pashmina weaving for over 200 years. 
                        Each piece tells a story of our mountains, our traditions, and the skilled hands that 
                        create these masterpieces.
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Techniques & Materials</h4>
                      <p className="text-sm text-muted-foreground">
                        We use only the finest Changthangi goat wool, hand-spun and woven on traditional looms. 
                        Every thread is carefully selected, and each pattern is inspired by the natural beauty 
                        of Kashmir valley.
                      </p>
                    </div>

                    <Button variant="outline">
                      <Edit3 className="h-4 w-4 mr-2" />
                      Edit Story
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Certifications & Authenticity</CardTitle>
                  <CardDescription>
                    Your blockchain-verified credentials
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                        <span className="text-sm">Verified Traditional Artisan</span>
                      </div>
                      <Badge variant="default">Active</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                        <span className="text-sm">Blockchain Authenticity Certificate</span>
                      </div>
                      <Badge variant="default">Verified</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                        <span className="text-sm">Cultural Heritage Specialist</span>
                      </div>
                      <Badge variant="default">Certified</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}