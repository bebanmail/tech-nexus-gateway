import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Plus, Trash2, Save, Eye, Video, Image, FileText, DollarSign } from 'lucide-react';
import { Product, saveProduct } from '@/utils/storage';

interface ProductEditorProps {
  onSave: (product: Product) => void;
  initialProduct?: Product;
}

const ProductEditor: React.FC<ProductEditorProps> = ({ onSave, initialProduct }) => {
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'vi' | 'zh' | 'ko'>('en');
  const [product, setProduct] = useState<Product>(
    initialProduct || {
      id: Date.now(),
      name: { en: '', vi: '', zh: '', ko: '' },
      description: { en: '', vi: '', zh: '', ko: '' },
      price: 0,
      category: 'Software',
      imageUrl: '',
      demoUrl: ''
    }
  );

  const [showPreview, setShowPreview] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' }
  ];

  const categories = [
    { value: 'Software', label: 'Software' },
    { value: 'Hardware', label: 'Hardware' },
    { value: 'Accounts', label: 'Accounts' }
  ];

  const updateField = (field: keyof Product, value: any) => {
    setProduct(prev => ({ ...prev, [field]: value }));
  };

  const updateLocalizedField = (field: 'name' | 'description', value: string) => {
    setProduct(prev => ({
      ...prev,
      [field]: { ...prev[field], [currentLanguage]: value }
    }));
  };

  const handleSave = () => {
    // Save to localStorage
    saveProduct(product);
    // Call the callback
    onSave(product);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Product Editor</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
            <Eye className="w-4 h-4 mr-2" />
            {showPreview ? 'Edit' : 'Preview'}
          </Button>
          <Button onClick={handleSave} className="btn-nexus">
            <Save className="w-4 h-4 mr-2" />
            Save Product
          </Button>
        </div>
      </div>

      <Tabs value={currentLanguage} onValueChange={(value) => setCurrentLanguage(value as any)}>
        <TabsList className="grid w-full grid-cols-4">
          {languages.map(lang => (
            <TabsTrigger key={lang.code} value={lang.code} className="flex items-center gap-2">
              <span>{lang.flag}</span>
              {lang.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {languages.map(lang => (
          <TabsContent key={lang.code} value={lang.code} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Basic Info */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Basic Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Product Name</label>
                      <Input
                        value={product.name[lang.code]}
                        onChange={(e) => updateLocalizedField('name', e.target.value)}
                        placeholder="Enter product name..."
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Category</label>
                      <Select
                        value={product.category}
                        onValueChange={(value) => updateField('category', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(cat => (
                            <SelectItem key={cat.value} value={cat.value}>
                              {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Price (USD)</label>
                      <Input
                        type="number"
                        value={product.price}
                        onChange={(e) => updateField('price', parseFloat(e.target.value) || 0)}
                        placeholder="0"
                        min="0"
                        step="0.01"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Description</label>
                      <Textarea
                        value={product.description[lang.code]}
                        onChange={(e) => updateLocalizedField('description', e.target.value)}
                        placeholder="Enter product description..."
                        className="min-h-[100px]"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Image className="w-5 h-5" />
                      Media
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Image URL</label>
                      <Input
                        value={product.imageUrl}
                        onChange={(e) => updateField('imageUrl', e.target.value)}
                        placeholder="Enter image URL..."
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Demo Video URL (YouTube)</label>
                      <Input
                        value={product.demoUrl}
                        onChange={(e) => updateField('demoUrl', e.target.value)}
                        placeholder="Enter YouTube video URL..."
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Preview */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      Product Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {product.imageUrl && (
                        <img
                          src={product.imageUrl}
                          alt="Product preview"
                          className="w-full aspect-square object-cover rounded-lg"
                        />
                      )}
                      
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {product.name[lang.code] || 'Product Name'}
                        </h3>
                        <Badge className="mt-2" variant="outline">
                          {product.category}
                        </Badge>
                        <div className="mt-2 text-2xl font-bold text-nexus-gradient">
                          {formatPrice(product.price)}
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {product.description[lang.code] || 'Product description...'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {product.imageUrl && (
                          <Badge variant="outline" className="text-xs">
                            📷 Image
                          </Badge>
                        )}
                        {product.demoUrl && (
                          <Badge variant="outline" className="text-xs">
                            🎥 Demo
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5" />
                      Pricing Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Base Price:</span>
                        <span className="font-semibold">{formatPrice(product.price)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Category:</span>
                        <Badge variant="secondary">{product.category}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Product ID:</span>
                        <span className="font-mono text-sm">{product.id}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Full Preview */}
      {showPreview && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Full Product Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                {product.imageUrl && (
                  <img
                    src={product.imageUrl}
                    alt="Product preview"
                    className="w-full aspect-square object-cover rounded-lg mb-4"
                  />
                )}
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold">{product.name[currentLanguage] || 'Product Name'}</h2>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{product.category}</Badge>
                    <span className="text-2xl font-bold text-nexus-gradient">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    {product.description[currentLanguage] || 'Product description...'}
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Product Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">ID:</span>
                    <span>{product.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span>{product.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price:</span>
                    <span className="font-semibold">{formatPrice(product.price)}</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <h4 className="font-medium">Media</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.imageUrl && (
                      <Badge variant="outline">📷 Image Available</Badge>
                    )}
                    {product.demoUrl && (
                      <Badge variant="outline">🎥 Demo Available</Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ProductEditor;
