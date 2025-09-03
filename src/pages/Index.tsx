import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Target, Rocket, Play, ShoppingBag } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ServiceModal from '@/components/ServiceModal';
import TechnologyModal from '@/components/TechnologyModal';
import VideoPlayer from '@/components/VideoPlayer';
import AnimatedBackground from '@/components/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import database from '@/data/database.json';
import { useLanguage } from '@/hooks/useLanguage';

const Index = () => {
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isTechnologyModalOpen, setIsTechnologyModalOpen] = useState(false);
  const { t, currentLanguage } = useLanguage();
  
  const { products, content } = database;
  const featuredProducts = products.slice(0, 4);
  const services = content.services;
  const heroVideo = content.hero.video;

  const handleServiceClick = (service: any) => {
    setSelectedService(service);
    setIsServiceModalOpen(true);
  };

  const handleTechnologyClick = () => {
    setIsTechnologyModalOpen(true);
  };

  const getServiceIcon = (id: number) => {
    switch (id) {
      case 1: return Target;
      case 2: return Rocket;
      case 3: return Zap;
      case 4: return Shield;
      default: return Zap;
    }
  };

  const getServiceColor = (id: number) => {
    switch (id) {
      case 1: return 'from-nexus-purple to-nexus-pink';
      case 2: return 'from-nexus-blue to-nexus-cyan';
      case 3: return 'from-nexus-green to-nexus-blue';
      case 4: return 'from-nexus-orange to-nexus-purple';
      default: return 'from-nexus-purple to-nexus-blue';
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />
      
      <main className="pt-0">
        {/* Hero Section */}
        <section className="pt-20 pb-16 relative overflow-hidden geometric-bg">
          <div className="floating-orbs" />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <Badge className="bg-nexus-cyan/20 text-nexus-cyan border-nexus-cyan/30 mb-6 animate-pulse">
                {t('hero.badge')}
              </Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
                {t('hero.title').split(' ').slice(0, -1).join(' ')}
                <br />
                <span className="text-nexus-gradient animate-pulse">{t('hero.title').split(' ').slice(-1)[0]}</span>
              </h1>
              
              {/* Video Section */}
              {heroVideo.enabled && (
                <div className="mb-8">
                  <VideoPlayer
                    youtubeUrl={heroVideo.youtubeUrl}
                    title={typeof heroVideo.title === 'string' ? heroVideo.title : heroVideo.title[currentLanguage]}
                    description={typeof heroVideo.description === 'string' ? heroVideo.description : heroVideo.description[currentLanguage]}
                  />
                </div>
              )}
              
              <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
                {t('hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="btn-nexus group shadow-glow"
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Target size={20} className="mr-2" />
                  {t('hero.exploreServices')}
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="btn-nexus-ghost border-nexus-cyan/30 text-nexus-cyan hover:bg-nexus-cyan/10"
                  onClick={handleTechnologyClick}
                >
                  <Play size={20} className="mr-2" />
                  {t('hero.viewTechnology')}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-card/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="bg-nexus-blue/20 text-nexus-blue border-nexus-blue/30 mb-4">
                {t('services.title').split(' ').slice(0, -1).join(' ')}
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                {t('services.title').split(' ').slice(0, -1).join(' ')} <span className="text-nexus-gradient">{t('services.title').split(' ').slice(-1)[0]}</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {t('services.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {services.map((service) => {
                const Icon = getServiceIcon(service.id);
                const gradientClass = getServiceColor(service.id);
                
                return (
                  <Card key={service.id} className="card-nexus group relative overflow-hidden h-full">
                    <CardContent className="p-6 text-left h-full flex flex-col">
                      {/* Icon with consistent gradient background */}
                      <div className={`w-16 h-16 bg-gradient-to-br ${gradientClass} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon size={28} className="text-white" />
                      </div>
                      
                      {/* Service Title */}
                      <h3 className="text-xl font-bold text-foreground mb-3 leading-tight">
                        {typeof service.name === 'string' ? service.name : service.name[currentLanguage]}
                      </h3>
                      
                      {/* Service Description */}
                      <p className="text-muted-foreground mb-6 text-sm leading-relaxed flex-grow">
                        {typeof service.description === 'string' ? service.description : service.description[currentLanguage]}
                      </p>
                      
                      {/* Features List */}
                      <ul className="space-y-3 mb-8 text-sm">
                        {(typeof service.features === 'object' && !Array.isArray(service.features) 
                          ? service.features[currentLanguage] 
                          : service.features).map((feature: string, index: number) => (
                          <li key={index} className="flex items-start text-muted-foreground">
                            <div className="w-2 h-2 bg-nexus-purple rounded-full mr-3 mt-1.5 flex-shrink-0" />
                            <span className="leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      {/* Price and Button */}
                      <div className="mt-auto">
                        <div className="text-3xl font-bold text-nexus-gradient mb-4">
                          {formatPrice(service.price)}
                        </div>
                        <Button 
                          className="w-full btn-nexus group"
                          onClick={() => handleServiceClick(service)}
                        >
                          {t('services.learnMore')}
                          <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="bg-nexus-green/20 text-nexus-green border-nexus-green/30 mb-4">
                {t('products.featured')}
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                {t('products.title').split(' ').slice(0, -1).join(' ')} <span className="text-nexus-gradient">{t('products.title').split(' ').slice(-1)[0]}</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {t('products.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center">
              <Link to="/shop">
                <Button size="lg" className="btn-nexus group">
                  {t('products.viewAll')}
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-hero relative geometric-bg">
          <div className="floating-orbs" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-4">
                <div className="text-4xl md:text-6xl font-bold text-nexus-cyan">
                  500+
                </div>
                <div className="text-lg text-white/80">{t('stats.projects')}</div>
              </div>
              <div className="space-y-4">
                <div className="text-4xl md:text-6xl font-bold text-nexus-cyan">
                  99%
                </div>
                <div className="text-lg text-white/80">{t('stats.satisfaction')}</div>
              </div>
              <div className="space-y-4">
                <div className="text-4xl md:text-6xl font-bold text-nexus-cyan">
                  24/7
                </div>
                <div className="text-lg text-white/80">{t('stats.support')}</div>
              </div>
              <div className="space-y-4">
                <div className="text-4xl md:text-6xl font-bold text-nexus-cyan">
                  50+
                </div>
                <div className="text-lg text-white/80">{t('stats.technologies')}</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Card className="card-nexus relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-primary opacity-10" />
              <CardContent className="p-12 text-center relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  {t('cta.title')}
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  {t('cta.subtitle')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/shop">
                    <Button size="lg" className="btn-nexus group">
                      {t('cta.startShopping')}
                      <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="btn-nexus-outline">
                    {t('cta.contactUs')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modals */}
      <ServiceModal 
        service={selectedService}
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
      />
      <TechnologyModal
        isOpen={isTechnologyModalOpen}
        onClose={() => setIsTechnologyModalOpen(false)}
      />
    </div>
  );
};

export default Index;
