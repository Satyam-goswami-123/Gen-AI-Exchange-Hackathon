import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Palette, Globe, Shield, Smartphone, Sparkles, Users } from 'lucide-react';

interface User {
  id: string;
  name: string;
  type: 'artisan' | 'buyer';
  email: string;
  avatar?: string;
}

interface LandingPageProps {
  onNavigate: (page: string) => void;
  user: User | null;
  onLogout: () => void;
}

export function LandingPage({ onNavigate, user, onLogout }: LandingPageProps) {
  const features = [
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "AI-Powered Descriptions",
      description: "Generate engaging product stories with Vertex AI that capture the cultural essence of your crafts."
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Global Translation",
      description: "Reach worldwide audiences with Google Translation API supporting multiple Indian and global languages."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Blockchain Authentication",
      description: "Every craft comes with blockchain-verified authenticity certificates for buyer trust."
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "AR Try-On Preview",
      description: "Let buyers experience your crafts virtually before purchase with augmented reality."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Direct Marketplace",
      description: "Connect directly with buyers worldwide, eliminating middlemen and maximizing your profits."
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "Cultural Heritage",
      description: "Preserve and share the rich stories behind traditional Indian craftsmanship."
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Rajasthan",
      craft: "Block Printing",
      image: "https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhcnRpc2FuJTIwY3JhZnRzJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU4Mzk5Mjk3fDA&ixlib=rb-4.1.0&q=80&w=400",
      quote: "AI descriptions helped me share my family's 200-year-old block printing tradition with customers worldwide."
    },
    {
      name: "Ravi Kumar",
      location: "Kerala",
      craft: "Wood Carving",
      image: "https://images.unsplash.com/photo-1589051088132-06f36a22012a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwY2VyYW1pYyUyMGFydGlzYW4lMjBoYW5kc3xlbnwxfHx8fDE3NTgzOTkyOTl8MA&ixlib=rb-4.1.0&q=80&w=400",
      quote: "From selling locally to reaching art collectors in 15 countries - this platform changed everything."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Palette className="h-8 w-8 text-primary" />
            <span className="text-xl">ArtisanHub</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
            <a href="#testimonials" className="hover:text-primary transition-colors">Stories</a>
          </nav>

          <div className="flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-3">
                <span>Welcome, {user.name}</span>
                <Button 
                  variant="outline" 
                  onClick={() => onNavigate(user.type === 'artisan' ? 'artisan-dashboard' : 'marketplace')}
                >
                  Dashboard
                </Button>
                <Button variant="ghost" onClick={onLogout}>Logout</Button>
              </div>
            ) : (
              <>
                <Button variant="ghost" onClick={() => onNavigate('auth')}>Sign In</Button>
                <Button onClick={() => onNavigate('auth')}>Get Started</Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-6" variant="secondary">
            Powered by Google AI & Cloud Technology
          </Badge>
          
          <h1 className="text-4xl md:text-6xl mb-6 max-w-4xl mx-auto">
            From Village to Global:
            <span className="text-primary block">Empowering Artisans with AI</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect traditional Indian artisans with global buyers through AI-powered stories, 
            blockchain authenticity, and cutting-edge technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" onClick={() => onNavigate('auth')}>
              Start Selling Your Crafts
            </Button>
            <Button size="lg" variant="outline" onClick={() => onNavigate('marketplace')}>
              Discover Authentic Crafts
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1640292343595-889db1c8262e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhcnRpc2FuJTIwY3JhZnRzJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU4Mzk5Mjk3fDA&ixlib=rb-4.1.0&q=80&w=400"
                  alt="Traditional crafts"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3>Handmade Heritage</h3>
                <p className="text-sm text-muted-foreground">Authentic crafts passed down through generations</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1589051088132-06f36a22012a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwY2VyYW1pYyUyMGFydGlzYW4lMjBoYW5kc3xlbnwxfHx8fDE3NTgzOTkyOTl8MA&ixlib=rb-4.1.0&q=80&w=400"
                  alt="Artisan at work"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3>Master Artisans</h3>
                <p className="text-sm text-muted-foreground">Skilled craftspeople with decades of experience</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMHRyYWRpdGlvbmFsJTIwY3JhZnRzfGVufDF8fHx8MTc1ODM5OTMwMnww&ixlib=rb-4.1.0&q=80&w=400"
                  alt="Textile weaving"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3>Global Reach</h3>
                <p className="text-sm text-muted-foreground">Technology bridging local crafts with worldwide markets</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Powered by Cutting-Edge Technology</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Google's AI and Cloud tools integrated seamlessly to empower traditional artisans
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">Simple steps to transform your craft business</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl">1</div>
              <h3 className="text-xl mb-3">Create Your Profile</h3>
              <p className="text-muted-foreground">Sign up as an artisan and showcase your craft specialization and location</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl">2</div>
              <h3 className="text-xl mb-3">AI-Powered Listing</h3>
              <p className="text-muted-foreground">Upload photos and let Vertex AI generate compelling descriptions and cultural stories</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl">3</div>
              <h3 className="text-xl mb-3">Global Sales</h3>
              <p className="text-muted-foreground">Reach worldwide buyers with translated content and blockchain-verified authenticity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Artisan Success Stories</h2>
            <p className="text-xl text-muted-foreground">Real stories from craftspeople who transformed their businesses</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <ImageWithFallback 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <blockquote className="text-lg italic mb-4">"{testimonial.quote}"</blockquote>
                      <div>
                        <div className="font-medium">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.craft} • {testimonial.location}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Ready to Take Your Crafts Global?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of artisans already using AI technology to preserve culture and build sustainable businesses
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => onNavigate('auth')}>
              Start Your Journey
            </Button>
            <Button size="lg" variant="outline" onClick={() => onNavigate('ai-tools')}>
              Explore AI Tools
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Palette className="h-6 w-6 text-primary" />
              <span className="text-lg">ArtisanHub</span>
            </div>
            <div className="text-sm text-muted-foreground">
              Powered by Google AI & Cloud • Preserving Heritage Through Technology
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}