import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  Star, 
  Heart, 
  Share2, 
  Shield, 
  Truck, 
  RotateCcw,
  MapPin,
  Calendar,
  Camera,
  Globe,
  MessageCircle,
  ChevronRight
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

interface ProductDetailsProps {
  product: Product | null;
  onBack: () => void;
  user: User | null;
}

export function ProductDetails({ product, onBack, user }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [showAR, setShowAR] = useState(false);

  if (!product) {
    return <div>Product not found</div>;
  }

  const reviews = [
    {
      id: '1',
      user: 'Sarah Johnson',
      country: 'United States',
      rating: 5,
      comment: 'Absolutely stunning! The craftsmanship is exceptional and the cultural story makes it even more special.',
      date: '2024-01-15',
      verified: true
    },
    {
      id: '2',
      user: 'Michael Chen',
      country: 'Singapore',
      rating: 5,
      comment: 'Arrived perfectly packaged. The blockchain certificate gives me confidence in its authenticity.',
      date: '2024-01-10',
      verified: true
    },
    {
      id: '3',
      user: 'Emma Wilson',
      country: 'United Kingdom',
      rating: 4,
      comment: 'Beautiful piece with rich history. The AI-generated description really helped me understand the cultural significance.',
      date: '2024-01-08',
      verified: true
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Marketplace
              </Button>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Marketplace</span>
                <ChevronRight className="h-3 w-3" />
                <span>{product.category}</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">{product.name}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Heart className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative">
              <ImageWithFallback 
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover rounded-lg"
              />
              <Badge className="absolute top-4 left-4 bg-green-600">
                <Shield className="h-3 w-3 mr-1" />
                Blockchain Verified
              </Badge>
              
              {/* AR Button */}
              <Button 
                className="absolute bottom-4 right-4"
                onClick={() => setShowAR(true)}
              >
                <Camera className="h-4 w-4 mr-2" />
                Try AR Preview
              </Button>
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex space-x-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-primary' : 'border-border'
                    }`}
                  >
                    <ImageWithFallback 
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* AR Modal */}
            {showAR && (
              <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
                <div className="bg-background rounded-lg p-6 max-w-md mx-4">
                  <h3 className="text-lg font-medium mb-4">AR Try-On Preview</h3>
                  <div className="bg-muted/50 rounded-lg p-8 text-center mb-4">
                    <Camera className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      AR functionality would be integrated here using WebAR or ARCore/ARKit
                    </p>
                  </div>
                  <div className="flex space-x-3">
                    <Button variant="outline" onClick={() => setShowAR(false)} className="flex-1">
                      Close
                    </Button>
                    <Button className="flex-1">
                      Continue Shopping
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-3xl">{product.name}</h1>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                </div>
              </div>
              
              <div className="text-3xl font-medium text-primary mb-4">
                ₹{product.price.toLocaleString()}
              </div>

              <p className="text-muted-foreground mb-4">
                {product.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {product.materials.map((material, index) => (
                  <Badge key={index} variant="secondary">
                    {material}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Artisan Info */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
                    <span className="text-lg">{product.artisan.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="font-medium">{product.artisan.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.artisan.specialization}</p>
                    <p className="text-xs text-muted-foreground flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {product.artisan.location}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Purchase Options */}
            <div className="space-y-4">
              <div className="flex space-x-3">
                <Button size="lg" className="flex-1">
                  Add to Cart
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  Buy Now
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                <div className="flex flex-col items-center space-y-1">
                  <Truck className="h-5 w-5 text-green-600" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex flex-col items-center space-y-1">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span>Authentic</span>
                </div>
                <div className="flex flex-col items-center space-y-1">
                  <RotateCcw className="h-5 w-5 text-purple-600" />
                  <span>30-Day Return</span>
                </div>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-sm">
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="story" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="story">Cultural Story</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              <TabsTrigger value="authenticity">Authenticity</TabsTrigger>
            </TabsList>

            <TabsContent value="story">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="h-5 w-5 mr-2" />
                    Cultural Heritage Story
                  </CardTitle>
                  <CardDescription>
                    AI-generated cultural narrative based on traditional knowledge
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose max-w-none">
                    <p className="text-base leading-relaxed mb-4">
                      {product.culturalStory}
                    </p>
                    
                    <h4 className="font-medium mb-2">Traditional Techniques</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      This {product.name} is created using traditional methods that have been passed down through generations. 
                      Each piece requires approximately 15-20 days of meticulous handwork, from material preparation to final finishing.
                    </p>
                    
                    <h4 className="font-medium mb-2">Cultural Significance</h4>
                    <p className="text-sm text-muted-foreground">
                      In the artisan's community, this craft represents more than just artistic expression—it's a connection to 
                      their ancestors and a way to preserve cultural identity for future generations.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="details">
              <Card>
                <CardHeader>
                  <CardTitle>Product Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Category:</span>
                        <span className="text-sm font-medium">{product.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Materials:</span>
                        <span className="text-sm font-medium">{product.materials.join(', ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Origin:</span>
                        <span className="text-sm font-medium">{product.artisan.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Technique:</span>
                        <span className="text-sm font-medium">{product.artisan.specialization}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Care Instructions:</span>
                        <span className="text-sm font-medium">Hand wash only</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Shipping:</span>
                        <span className="text-sm font-medium">Worldwide</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Delivery:</span>
                        <span className="text-sm font-medium">7-14 business days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Return Policy:</span>
                        <span className="text-sm font-medium">30 days</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Reviews</CardTitle>
                    <CardDescription>
                      {product.reviews} verified reviews • Average rating: {product.rating}/5
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {reviews.map((review) => (
                        <div key={review.id} className="border-b border-border pb-4 last:border-b-0">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="font-medium">{review.user}</span>
                                <Badge variant="outline" className="text-xs">
                                  {review.country}
                                </Badge>
                                {review.verified && (
                                  <Badge variant="default" className="text-xs">
                                    Verified Purchase
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`h-3 w-3 ${
                                        i < review.rating 
                                          ? 'fill-yellow-400 text-yellow-400' 
                                          : 'text-muted-foreground'
                                      }`} 
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-muted-foreground flex items-center">
                                  <Calendar className="h-3 w-3 mr-1" />
                                  {new Date(review.date).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {review.comment}
                          </p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 pt-4 border-t">
                      <Button variant="outline" className="w-full">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Write a Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="authenticity">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    Blockchain Authenticity Certificate
                  </CardTitle>
                  <CardDescription>
                    This product is verified on the blockchain for guaranteed authenticity
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="font-medium">Verified Authentic</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        This craft has been verified by our blockchain authentication system and 
                        certified by traditional craft experts.
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium">Certificate Details</h4>
                        <div className="text-sm space-y-1">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Certificate ID:</span>
                            <span className="font-mono">BLC-{product.id}-2024</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Verified By:</span>
                            <span>Heritage Craft Council</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Date Issued:</span>
                            <span>January 15, 2024</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="font-medium">Artisan Verification</h4>
                        <div className="text-sm space-y-1">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Artisan License:</span>
                            <span>IND-{product.artisan.name.replace(/\s+/g, '')}-2023</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Experience:</span>
                            <span>15+ years</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Guild Member:</span>
                            <span>Yes</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      View Full Certificate on Blockchain
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}