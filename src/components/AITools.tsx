import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  Sparkles, 
  Globe, 
  Upload, 
  RefreshCw, 
  Copy, 
  Download,
  Languages,
  Wand2,
  MessageSquare,
  Image as ImageIcon,
  FileText
} from 'lucide-react';

interface AIToolsProps {
  onBack: () => void;
}

export function AITools({ onBack }: AIToolsProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [productName, setProductName] = useState('');
  const [basicDescription, setBasicDescription] = useState('');
  const [craftType, setCraftType] = useState('');
  const [region, setRegion] = useState('');
  const [materials, setMaterials] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('english');
  const [generatedContent, setGeneratedContent] = useState({
    description: '',
    culturalStory: '',
    translated: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const languages = [
    { value: 'english', label: 'English' },
    { value: 'hindi', label: 'हिंदी (Hindi)' },
    { value: 'spanish', label: 'Español (Spanish)' },
    { value: 'french', label: 'Français (French)' },
    { value: 'german', label: 'Deutsch (German)' },
    { value: 'japanese', label: '日本語 (Japanese)' },
    { value: 'arabic', label: 'العربية (Arabic)' },
    { value: 'mandarin', label: '中文 (Mandarin)' },
    { value: 'tamil', label: 'தமிழ் (Tamil)' },
    { value: 'bengali', label: 'বাংলা (Bengali)' },
    { value: 'gujarati', label: 'ગુજરાતી (Gujarati)' },
    { value: 'marathi', label: 'मराठी (Marathi)' }
  ];

  const craftTypes = [
    'Block Printing',
    'Pottery',
    'Weaving',
    'Embroidery',
    'Wood Carving',
    'Metal Craft',
    'Jewelry Making',
    'Painting',
    'Sculpture',
    'Basket Weaving'
  ];

  const regions = [
    'Rajasthan',
    'Kashmir',
    'Bengal',
    'Gujarat',
    'Tamil Nadu',
    'Kerala',
    'Punjab',
    'Odisha',
    'Andhra Pradesh',
    'Karnataka'
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateContent = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation with realistic delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock AI-generated content based on inputs
    const mockDescription = `Exquisite ${productName} crafted using traditional ${craftType} techniques from ${region}. Made with premium ${materials}, this piece showcases the authentic artistry and cultural heritage of Indian craftsmanship. Each item is meticulously handcrafted by skilled artisans who have inherited these time-honored techniques through generations.`;
    
    const mockCulturalStory = `This ${productName} represents centuries of ${region}'s rich cultural heritage. The art of ${craftType} in this region dates back over 500 years, when master craftspeople first developed these intricate techniques. Using traditional ${materials}, artisans would create pieces not just as functional items, but as carriers of cultural stories and community identity. Each pattern and design element has symbolic meaning, often representing elements of nature, spiritual beliefs, or historical events significant to the local community. Today, this craft continues to thrive, connecting modern admirers with ancient traditions while providing sustainable livelihoods for artisan families.`;
    
    setGeneratedContent({
      description: mockDescription,
      culturalStory: mockCulturalStory,
      translated: ''
    });
    
    setIsGenerating(false);
  };

  const translateContent = async () => {
    setIsGenerating(true);
    
    // Simulate translation API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock translated content (showing it would work with different languages)
    const mockTranslated = targetLanguage === 'hindi' 
      ? `यह ${productName} ${region} की पारंपरिक ${craftType} तकनीकों का उपयोग करके तैयार किया गया एक उत्कृष्ट नमूना है।`
      : targetLanguage === 'spanish'
      ? `Exquisito ${productName} elaborado utilizando técnicas tradicionales de ${craftType} de ${region}.`
      : `Translated content for ${productName} in ${targetLanguage} would appear here using Google Translation API.`;
    
    setGeneratedContent(prev => ({
      ...prev,
      translated: mockTranslated
    }));
    
    setIsGenerating(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-primary" />
                <span className="text-xl">AI Content Studio</span>
                <Badge variant="secondary">Powered by Google Vertex AI</Badge>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl mb-4">
            AI-Powered Content Generation
          </h1>
          <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
            Transform your craft images and basic details into compelling stories that capture 
            cultural heritage and connect with global audiences.
          </p>
          
          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <Wand2 className="h-8 w-8 text-purple-600" />
                <div className="text-left">
                  <h3 className="font-medium">Smart Descriptions</h3>
                  <p className="text-sm text-muted-foreground">AI analyzes your craft to create engaging product descriptions</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <MessageSquare className="h-8 w-8 text-blue-600" />
                <div className="text-left">
                  <h3 className="font-medium">Cultural Stories</h3>
                  <p className="text-sm text-muted-foreground">Generate rich narratives about your craft's heritage and techniques</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-4">
              <div className="flex items-center space-x-3">
                <Globe className="h-8 w-8 text-green-600" />
                <div className="text-left">
                  <h3 className="font-medium">Global Translation</h3>
                  <p className="text-sm text-muted-foreground">Reach worldwide markets with multi-language content</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="generate" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="generate">Generate Content</TabsTrigger>
            <TabsTrigger value="translate">Translate & Localize</TabsTrigger>
          </TabsList>

          <TabsContent value="generate">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Input Section */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <ImageIcon className="h-5 w-5 mr-2" />
                      Upload Product Image
                    </CardTitle>
                    <CardDescription>
                      Upload a clear image of your craft for AI analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {selectedImage ? (
                        <div className="relative">
                          <ImageWithFallback 
                            src={selectedImage}
                            alt="Uploaded product"
                            className="w-full h-48 object-cover rounded-lg"
                          />
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="absolute top-2 right-2"
                            onClick={() => setSelectedImage(null)}
                          >
                            Remove
                          </Button>
                        </div>
                      ) : (
                        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                          <Upload className="h-8 w-8 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground mb-4">
                            Drag and drop your image here, or click to browse
                          </p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="image-upload"
                          />
                          <Button variant="outline" onClick={() => document.getElementById('image-upload')?.click()}>
                            Select Image
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <FileText className="h-5 w-5 mr-2" />
                      Product Details
                    </CardTitle>
                    <CardDescription>
                      Provide basic information about your craft
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Product Name</label>
                      <Input
                        placeholder="e.g., Handwoven Pashmina Shawl"
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Craft Type</label>
                      <Select value={craftType} onValueChange={setCraftType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select craft type" />
                        </SelectTrigger>
                        <SelectContent>
                          {craftTypes.map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Region/Origin</label>
                      <Select value={region} onValueChange={setRegion}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select region" />
                        </SelectTrigger>
                        <SelectContent>
                          {regions.map(region => (
                            <SelectItem key={region} value={region}>{region}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Materials Used</label>
                      <Input
                        placeholder="e.g., Pure cashmere, natural dyes, silk"
                        value={materials}
                        onChange={(e) => setMaterials(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Brief Description (Optional)</label>
                      <Textarea
                        placeholder="Any additional details about your craft..."
                        value={basicDescription}
                        onChange={(e) => setBasicDescription(e.target.value)}
                        rows={3}
                      />
                    </div>

                    <Button 
                      onClick={generateContent} 
                      disabled={!productName || !craftType || !region || isGenerating}
                      className="w-full"
                    >
                      {isGenerating ? (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          Generating with AI...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Generate AI Content
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Output Section */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Generated Product Description</CardTitle>
                    <CardDescription>
                      AI-enhanced description optimized for global marketplace
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {generatedContent.description ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <p className="text-sm leading-relaxed">
                            {generatedContent.description}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => copyToClipboard(generatedContent.description)}
                          >
                            <Copy className="h-4 w-4 mr-1" />
                            Copy
                          </Button>
                          <Button variant="outline" size="sm">
                            <RefreshCw className="h-4 w-4 mr-1" />
                            Regenerate
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Sparkles className="h-8 w-8 mx-auto mb-4 opacity-50" />
                        <p>AI-generated product description will appear here</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Cultural Heritage Story</CardTitle>
                    <CardDescription>
                      Rich narrative about your craft's cultural significance
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {generatedContent.culturalStory ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <p className="text-sm leading-relaxed">
                            {generatedContent.culturalStory}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => copyToClipboard(generatedContent.culturalStory)}
                          >
                            <Copy className="h-4 w-4 mr-1" />
                            Copy
                          </Button>
                          <Button variant="outline" size="sm">
                            <RefreshCw className="h-4 w-4 mr-1" />
                            Regenerate
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <MessageSquare className="h-8 w-8 mx-auto mb-4 opacity-50" />
                        <p>Cultural heritage story will appear here</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="translate">
            <div className="max-w-4xl mx-auto space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Languages className="h-5 w-5 mr-2" />
                    Multi-Language Translation
                  </CardTitle>
                  <CardDescription>
                    Translate your content to reach global markets with Google Translation API
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Source Content</label>
                      <Textarea
                        placeholder="Paste your product description or cultural story here..."
                        value={generatedContent.description || basicDescription}
                        onChange={(e) => setBasicDescription(e.target.value)}
                        rows={6}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Target Language</label>
                      <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                        <SelectTrigger className="mb-4">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {languages.map(lang => (
                            <SelectItem key={lang.value} value={lang.value}>
                              {lang.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <Button 
                        onClick={translateContent}
                        disabled={isGenerating || !basicDescription}
                        className="w-full mb-4"
                      >
                        {isGenerating ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            Translating...
                          </>
                        ) : (
                          <>
                            <Globe className="h-4 w-4 mr-2" />
                            Translate Content
                          </>
                        )}
                      </Button>

                      {generatedContent.translated && (
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <p className="text-sm leading-relaxed">
                            {generatedContent.translated}
                          </p>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="mt-3"
                            onClick={() => copyToClipboard(generatedContent.translated)}
                          >
                            <Copy className="h-4 w-4 mr-1" />
                            Copy Translation
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h4 className="font-medium mb-4">Supported Languages</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {languages.slice(0, 8).map(lang => (
                        <div key={lang.value} className="flex items-center space-x-2 p-2 bg-muted/30 rounded">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm">{lang.label}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-3">
                      And 100+ more languages supported by Google Translation API
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Translation History</CardTitle>
                  <CardDescription>
                    Your recently translated content
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="text-sm font-medium">Product Description</p>
                        <p className="text-xs text-muted-foreground">English → Hindi</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="text-sm font-medium">Cultural Story</p>
                        <p className="text-xs text-muted-foreground">English → Spanish</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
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