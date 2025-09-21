import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { ArrowLeft, Palette } from 'lucide-react';

interface User {
  id: string;
  name: string;
  type: 'artisan' | 'buyer';
  email: string;
  avatar?: string;
}

interface AuthFlowProps {
  onAuth: (user: User) => void;
  onBack: () => void;
}

export function AuthFlow({ onAuth, onBack }: AuthFlowProps) {
  const [isSignUp, setIsSignUp] = useState(true);
  const [userType, setUserType] = useState<'artisan' | 'buyer'>('artisan');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    location: '',
    specialization: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication - in real app this would connect to Firebase Auth
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || (userType === 'artisan' ? 'Artisan User' : 'Buyer User'),
      type: userType,
      email: formData.email || `${userType}@example.com`
    };
    
    onAuth(user);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center mb-8">
          <Button variant="ghost" size="sm" onClick={onBack} className="mr-4">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center space-x-2">
            <Palette className="h-6 w-6 text-primary" />
            <span className="text-lg">ArtisanHub</span>
          </div>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {isSignUp ? 'Join ArtisanHub' : 'Welcome Back'}
            </CardTitle>
            <CardDescription>
              {isSignUp 
                ? 'Start your journey connecting heritage with technology'
                : 'Sign in to continue your artisan journey'
              }
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {isSignUp && (
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm">I want to</Label>
                    <RadioGroup 
                      value={userType} 
                      onValueChange={(value) => setUserType(value as 'artisan' | 'buyer')}
                      className="mt-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="artisan" id="artisan" />
                        <Label htmlFor="artisan" className="text-sm">
                          Sell my crafts (Artisan)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="buyer" id="buyer" />
                        <Label htmlFor="buyer" className="text-sm">
                          Buy authentic crafts (Buyer)
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                  </div>

                  {userType === 'artisan' && (
                    <>
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          placeholder="e.g., Rajasthan, India"
                          value={formData.location}
                          onChange={(e) => handleInputChange('location', e.target.value)}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="specialization">Craft Specialization</Label>
                        <Input
                          id="specialization"
                          placeholder="e.g., Block Printing, Pottery, Weaving"
                          value={formData.specialization}
                          onChange={(e) => handleInputChange('specialization', e.target.value)}
                        />
                      </div>
                    </>
                  )}
                </div>
              )}

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full">
                {isSignUp ? 'Create Account' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-sm text-primary hover:underline"
              >
                {isSignUp 
                  ? 'Already have an account? Sign in'
                  : "Don't have an account? Sign up"
                }
              </button>
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs text-muted-foreground">
                By continuing, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            🔒 Secured by Firebase Authentication
          </p>
        </div>
      </div>
    </div>
  );
}