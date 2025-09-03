import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Save, Eye, Globe, Video, Link, FileText, Settings, Home, ShoppingCart, BookOpen, Users } from 'lucide-react';
import { saveSettings, getSettings } from '@/utils/storage';

interface WebsiteContent {
  // Header & Navigation
  siteName: string;
  siteDescription: string;
  
  // Homepage
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroVideoUrl: string;
  heroButtonText: string;
  heroButtonLink: string;
  
  // Features Section
  featuresTitle: string;
  featuresDescription: string;
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  
  // About Section
  aboutTitle: string;
  aboutDescription: string;
  aboutVideoUrl: string;
  
  // Services Section
  servicesTitle: string;
  servicesDescription: string;
  services: {
    title: string;
    description: string;
    price: string;
    features: string[];
  }[];
  
  // Contact Section
  contactTitle: string;
  contactDescription: string;
  contactEmail: string;
  contactPhone: string;
  socialLinks: {
    twitter: string;
    facebook: string;
    instagram: string;
    linkedin: string;
  };
  
  // Footer
  footerText: string;
  footerLinks: {
    title: string;
    url: string;
  }[];
}

interface ContentEditorProps {
  onSave: (content: WebsiteContent) => void;
}

const ContentEditor: React.FC<ContentEditorProps> = ({ onSave }) => {
  const [content, setContent] = useState<WebsiteContent>(() => {
    const saved = getSettings();
    return saved.websiteContent || {
      siteName: 'Nexus Tech',
      siteDescription: 'Advanced Technology Solutions',
      
      // Homepage
      heroTitle: 'Welcome to Nexus Tech',
      heroSubtitle: 'Advanced Technology Solutions',
      heroDescription: 'Discover cutting-edge automation tools, crypto trading solutions, and gaming technology.',
      heroVideoUrl: 'https://www.youtube.com/embed/your-video-id',
      heroButtonText: 'Explore Products',
      heroButtonLink: '/shop',
      
      // Features
      featuresTitle: 'Why Choose Nexus Tech',
      featuresDescription: 'We provide the most advanced solutions in the market',
      features: [
        {
          title: 'Advanced Automation',
          description: 'State-of-the-art automation tools for maximum efficiency',
          icon: '🤖'
        },
        {
          title: 'Crypto Trading',
          description: 'Professional crypto trading signals and tools',
          icon: '📈'
        },
        {
          title: 'Gaming Technology',
          description: 'Cutting-edge gaming hardware and software',
          icon: '🎮'
        }
      ],
      
      // About
      aboutTitle: 'About Nexus Tech',
      aboutDescription: 'We are a leading technology company specializing in automation, crypto trading, and gaming solutions.',
      aboutVideoUrl: 'https://www.youtube.com/embed/about-video-id',
      
      // Services
      servicesTitle: 'Our Services',
      servicesDescription: 'Comprehensive solutions for all your technology needs',
      services: [
        {
          title: 'Basic Package',
          description: 'Essential tools for beginners',
          price: '$99/month',
          features: ['Basic automation', 'Email support', 'Community access']
        },
        {
          title: 'Pro Package',
          description: 'Advanced features for professionals',
          price: '$299/month',
          features: ['Advanced automation', 'Priority support', 'Custom solutions']
        },
        {
          title: 'Enterprise',
          description: 'Complete solution for large organizations',
          price: 'Custom',
          features: ['Full customization', 'Dedicated support', 'White-label options']
        }
      ],
      
      // Contact
      contactTitle: 'Get In Touch',
      contactDescription: 'Ready to get started? Contact us today!',
      contactEmail: 'contact@nexustech.com',
      contactPhone: '+1 (555) 123-4567',
      socialLinks: {
        twitter: 'https://twitter.com/nexustech',
        facebook: 'https://facebook.com/nexustech',
        instagram: 'https://instagram.com/nexustech',
        linkedin: 'https://linkedin.com/company/nexustech'
      },
      
      // Footer
      footerText: '© 2024 Nexus Tech. All rights reserved.',
      footerLinks: [
        { title: 'Privacy Policy', url: '/privacy' },
        { title: 'Terms of Service', url: '/terms' },
        { title: 'Support', url: '/support' }
      ]
    };
  });

  const [showPreview, setShowPreview] = useState(false);

  const updateField = (field: keyof WebsiteContent, value: any) => {
    setContent(prev => ({ ...prev, [field]: value }));
  };

  const updateFeature = (index: number, field: keyof typeof content.features[0], value: string) => {
    setContent(prev => ({
      ...prev,
      features: prev.features.map((feature, i) => 
        i === index ? { ...feature, [field]: value } : feature
      )
    }));
  };

  const updateService = (index: number, field: keyof typeof content.services[0], value: any) => {
    setContent(prev => ({
      ...prev,
      services: prev.services.map((service, i) => 
        i === index ? { ...service, [field]: value } : service
      )
    }));
  };

  const updateSocialLink = (platform: keyof typeof content.socialLinks, value: string) => {
    setContent(prev => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [platform]: value }
    }));
  };

  const updateFooterLink = (index: number, field: 'title' | 'url', value: string) => {
    setContent(prev => ({
      ...prev,
      footerLinks: prev.footerLinks.map((link, i) => 
        i === index ? { ...link, [field]: value } : link
      )
    }));
  };

  const handleSave = () => {
    const settings = getSettings();
    settings.websiteContent = content;
    saveSettings(settings);
    onSave(content);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Website Content Editor</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
            <Eye className="w-4 h-4 mr-2" />
            {showPreview ? 'Edit' : 'Preview'}
          </Button>
          <Button onClick={handleSave} className="btn-nexus">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="homepage" className="flex items-center gap-2">
            <Home className="w-4 h-4" />
            Homepage
          </TabsTrigger>
          <TabsTrigger value="features" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Features
          </TabsTrigger>
          <TabsTrigger value="services" className="flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            Services
          </TabsTrigger>
          <TabsTrigger value="contact" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Contact
          </TabsTrigger>
          <TabsTrigger value="footer" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Footer
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>General Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Site Name</label>
                <Input
                  value={content.siteName}
                  onChange={(e) => updateField('siteName', e.target.value)}
                  placeholder="Enter site name..."
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Site Description</label>
                <Textarea
                  value={content.siteDescription}
                  onChange={(e) => updateField('siteDescription', e.target.value)}
                  placeholder="Enter site description..."
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Homepage Settings */}
        <TabsContent value="homepage" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Hero Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Hero Title</label>
                <Input
                  value={content.heroTitle}
                  onChange={(e) => updateField('heroTitle', e.target.value)}
                  placeholder="Enter hero title..."
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Hero Subtitle</label>
                <Input
                  value={content.heroSubtitle}
                  onChange={(e) => updateField('heroSubtitle', e.target.value)}
                  placeholder="Enter hero subtitle..."
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Hero Description</label>
                <Textarea
                  value={content.heroDescription}
                  onChange={(e) => updateField('heroDescription', e.target.value)}
                  placeholder="Enter hero description..."
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Hero Video URL (YouTube)</label>
                <Input
                  value={content.heroVideoUrl}
                  onChange={(e) => updateField('heroVideoUrl', e.target.value)}
                  placeholder="Enter YouTube video URL..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Button Text</label>
                  <Input
                    value={content.heroButtonText}
                    onChange={(e) => updateField('heroButtonText', e.target.value)}
                    placeholder="Enter button text..."
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Button Link</label>
                  <Input
                    value={content.heroButtonLink}
                    onChange={(e) => updateField('heroButtonLink', e.target.value)}
                    placeholder="Enter button link..."
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>About Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">About Title</label>
                <Input
                  value={content.aboutTitle}
                  onChange={(e) => updateField('aboutTitle', e.target.value)}
                  placeholder="Enter about title..."
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">About Description</label>
                <Textarea
                  value={content.aboutDescription}
                  onChange={(e) => updateField('aboutDescription', e.target.value)}
                  placeholder="Enter about description..."
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">About Video URL (YouTube)</label>
                <Input
                  value={content.aboutVideoUrl}
                  onChange={(e) => updateField('aboutVideoUrl', e.target.value)}
                  placeholder="Enter YouTube video URL..."
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Features Settings */}
        <TabsContent value="features" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Features Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Features Title</label>
                <Input
                  value={content.featuresTitle}
                  onChange={(e) => updateField('featuresTitle', e.target.value)}
                  placeholder="Enter features title..."
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Features Description</label>
                <Textarea
                  value={content.featuresDescription}
                  onChange={(e) => updateField('featuresDescription', e.target.value)}
                  placeholder="Enter features description..."
                />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Individual Features</h3>
            {content.features.map((feature, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-base">Feature {index + 1}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Icon (Emoji)</label>
                      <Input
                        value={feature.icon}
                        onChange={(e) => updateFeature(index, 'icon', e.target.value)}
                        placeholder="🤖"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Title</label>
                      <Input
                        value={feature.title}
                        onChange={(e) => updateFeature(index, 'title', e.target.value)}
                        placeholder="Enter feature title..."
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Description</label>
                      <Input
                        value={feature.description}
                        onChange={(e) => updateFeature(index, 'description', e.target.value)}
                        placeholder="Enter feature description..."
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Services Settings */}
        <TabsContent value="services" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Services Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Services Title</label>
                <Input
                  value={content.servicesTitle}
                  onChange={(e) => updateField('servicesTitle', e.target.value)}
                  placeholder="Enter services title..."
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Services Description</label>
                <Textarea
                  value={content.servicesDescription}
                  onChange={(e) => updateField('servicesDescription', e.target.value)}
                  placeholder="Enter services description..."
                />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Service Packages</h3>
            {content.services.map((service, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-base">Service {index + 1}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Title</label>
                      <Input
                        value={service.title}
                        onChange={(e) => updateService(index, 'title', e.target.value)}
                        placeholder="Enter service title..."
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Price</label>
                      <Input
                        value={service.price}
                        onChange={(e) => updateService(index, 'price', e.target.value)}
                        placeholder="Enter price..."
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Description</label>
                    <Textarea
                      value={service.description}
                      onChange={(e) => updateService(index, 'description', e.target.value)}
                      placeholder="Enter service description..."
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Features (one per line)</label>
                    <Textarea
                      value={service.features.join('\n')}
                      onChange={(e) => updateService(index, 'features', e.target.value.split('\n').filter(f => f.trim()))}
                      placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Contact Settings */}
        <TabsContent value="contact" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Contact Title</label>
                <Input
                  value={content.contactTitle}
                  onChange={(e) => updateField('contactTitle', e.target.value)}
                  placeholder="Enter contact title..."
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Contact Description</label>
                <Textarea
                  value={content.contactDescription}
                  onChange={(e) => updateField('contactDescription', e.target.value)}
                  placeholder="Enter contact description..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Email</label>
                  <Input
                    value={content.contactEmail}
                    onChange={(e) => updateField('contactEmail', e.target.value)}
                    placeholder="Enter email..."
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Phone</label>
                  <Input
                    value={content.contactPhone}
                    onChange={(e) => updateField('contactPhone', e.target.value)}
                    placeholder="Enter phone..."
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Social Media Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Twitter</label>
                  <Input
                    value={content.socialLinks.twitter}
                    onChange={(e) => updateSocialLink('twitter', e.target.value)}
                    placeholder="Enter Twitter URL..."
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Facebook</label>
                  <Input
                    value={content.socialLinks.facebook}
                    onChange={(e) => updateSocialLink('facebook', e.target.value)}
                    placeholder="Enter Facebook URL..."
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Instagram</label>
                  <Input
                    value={content.socialLinks.instagram}
                    onChange={(e) => updateSocialLink('instagram', e.target.value)}
                    placeholder="Enter Instagram URL..."
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">LinkedIn</label>
                  <Input
                    value={content.socialLinks.linkedin}
                    onChange={(e) => updateSocialLink('linkedin', e.target.value)}
                    placeholder="Enter LinkedIn URL..."
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Footer Settings */}
        <TabsContent value="footer" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Footer Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Footer Text</label>
                <Input
                  value={content.footerText}
                  onChange={(e) => updateField('footerText', e.target.value)}
                  placeholder="Enter footer text..."
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Footer Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {content.footerLinks.map((link, index) => (
                <div key={index} className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Link {index + 1} Title</label>
                    <Input
                      value={link.title}
                      onChange={(e) => updateFooterLink(index, 'title', e.target.value)}
                      placeholder="Enter link title..."
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Link {index + 1} URL</label>
                    <Input
                      value={link.url}
                      onChange={(e) => updateFooterLink(index, 'url', e.target.value)}
                      placeholder="Enter link URL..."
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Preview */}
      {showPreview && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Content Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">General</h3>
                <p><strong>Site Name:</strong> {content.siteName}</p>
                <p><strong>Description:</strong> {content.siteDescription}</p>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Hero Section</h3>
                <p><strong>Title:</strong> {content.heroTitle}</p>
                <p><strong>Subtitle:</strong> {content.heroSubtitle}</p>
                <p><strong>Description:</strong> {content.heroDescription}</p>
                <p><strong>Button:</strong> {content.heroButtonText} → {content.heroButtonLink}</p>
                {content.heroVideoUrl && (
                  <p><strong>Video:</strong> {content.heroVideoUrl}</p>
                )}
              </div>
              
              <Separator />
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Features</h3>
                <p><strong>Title:</strong> {content.featuresTitle}</p>
                <p><strong>Description:</strong> {content.featuresDescription}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  {content.features.map((feature, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="text-2xl mb-2">{feature.icon}</div>
                      <h4 className="font-semibold">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Contact</h3>
                <p><strong>Email:</strong> {content.contactEmail}</p>
                <p><strong>Phone:</strong> {content.contactPhone}</p>
                <div className="flex gap-4 mt-2">
                  <Badge variant="outline">Twitter</Badge>
                  <Badge variant="outline">Facebook</Badge>
                  <Badge variant="outline">Instagram</Badge>
                  <Badge variant="outline">LinkedIn</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ContentEditor;
