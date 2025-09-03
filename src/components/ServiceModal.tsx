import { useState } from 'react';
import { X, Check, ArrowRight, Star, Users, Clock, Shield } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/hooks/useLanguage';

interface Service {
  id: number;
  name: string | { en: string; vi: string; zh: string; ko: string };
  description: string | { en: string; vi: string; zh: string; ko: string };
  price: number;
  features: string[] | { en: string[]; vi: string[]; zh: string[]; ko: string[] };
}

interface ServiceModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
}

const ServiceModal = ({ service, isOpen, onClose }: ServiceModalProps) => {
  const { t, currentLanguage } = useLanguage();
  
  if (!service) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getServiceIcon = (id: number) => {
    switch (id) {
      case 1: return '🎯';
      case 2: return '🚀';
      case 3: return '⚡';
      case 4: return '🛡️';
      default: return '⚡';
    }
  };

  const getServiceDetails = (id: number) => {
    switch (id) {
      case 1:
        return {
          benefits: [
            'Increase brand visibility by 300%',
            'Generate 5x more qualified leads',
            'Boost social engagement rates',
            'Professional campaign management'
          ],
          process: [
            'Strategy Development & Planning',
            'Content Creation & Curation',
            'Campaign Launch & Optimization',
            'Performance Tracking & Reporting'
          ],
          timeline: '2-4 weeks setup, ongoing management',
          support: '24/7 dedicated account manager'
        };
      case 2:
        return {
          benefits: [
            'Custom-built solutions for your needs',
            'Scalable architecture & modern tech',
            'Full source code ownership',
            'Comprehensive testing & documentation'
          ],
          process: [
            'Requirements Analysis & Planning',
            'UI/UX Design & Prototyping',
            'Development & Integration',
            'Testing, Deployment & Maintenance'
          ],
          timeline: '4-12 weeks depending on complexity',
          support: '3 months free maintenance included'
        };
      case 3:
        return {
          benefits: [
            'Automate repetitive gaming tasks',
            'Real-time performance monitoring',
            'Advanced analytics & insights',
            'Custom script development'
          ],
          process: [
            'Game Analysis & Script Planning',
            'Tool Development & Testing',
            'Integration & Optimization',
            'Training & Ongoing Support'
          ],
          timeline: '1-3 weeks development',
          support: 'Lifetime updates & support'
        };
      case 4:
        return {
          benefits: [
            'Smart contract development & audit',
            'DeFi protocol integration',
            'NFT marketplace creation',
            'Blockchain consulting & strategy'
          ],
          process: [
            'Blockchain Strategy & Planning',
            'Smart Contract Development',
            'Security Audit & Testing',
            'Deployment & Launch Support'
          ],
          timeline: '6-16 weeks for full implementation',
          support: 'Ongoing technical support & updates'
        };
      default:
        return {
          benefits: [],
          process: [],
          timeline: '',
          support: ''
        };
    }
  };

  const details = getServiceDetails(service.id);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card/95 backdrop-blur-sm border-white/10">
        <DialogHeader>
          <div className="flex items-center space-x-3 mb-4">
            <div className="text-4xl">{getServiceIcon(service.id)}</div>
            <div>
              <DialogTitle className="text-2xl text-nexus-gradient mb-2">
                {typeof service.name === 'string' ? service.name : service.name[currentLanguage]}
              </DialogTitle>
              <p className="text-muted-foreground">
                {typeof service.description === 'string' ? service.description : service.description[currentLanguage]}
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Key Benefits */}
            <Card className="card-nexus">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                  <Star className="mr-2 text-nexus-purple" size={20} />
                  {t('services.keyBenefits')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {details.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <Check className="text-nexus-green mt-0.5 flex-shrink-0" size={16} />
                      <span className="text-sm text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Process */}
            <Card className="card-nexus">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                  <ArrowRight className="mr-2 text-nexus-blue" size={20} />
                  {t('services.ourProcess')}
                </h3>
                <div className="space-y-4">
                  {details.process.map((step, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-nexus-purple/20 text-nexus-purple rounded-full flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                      <span className="text-muted-foreground">{step}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Included Features */}
            <Card className="card-nexus">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {t('services.whatsIncluded')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(typeof service.features === 'object' && !Array.isArray(service.features) 
                    ? service.features[currentLanguage] 
                    : service.features).map((feature: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-nexus-purple rounded-full" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing */}
            <Card className="card-glow">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-nexus-gradient mb-2">
                  {formatPrice(service.price)}
                </div>
                <p className="text-sm text-muted-foreground mb-4">Starting from</p>
                <Button className="w-full btn-nexus mb-4">
                  {t('services.getStarted')}
                  <ArrowRight size={16} className="ml-2" />
                </Button>
                <p className="text-xs text-muted-foreground">
                  {t('services.freeConsultation')}
                </p>
              </CardContent>
            </Card>

            {/* Details */}
            <Card className="card-nexus">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <Clock className="text-nexus-blue" size={18} />
                  <div>
                    <div className="font-medium text-foreground text-sm">{t('services.timeline')}</div>
                    <div className="text-xs text-muted-foreground">{details.timeline}</div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center space-x-3">
                  <Shield className="text-nexus-green" size={18} />
                  <div>
                    <div className="font-medium text-foreground text-sm">{t('services.support')}</div>
                    <div className="text-xs text-muted-foreground">{details.support}</div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center space-x-3">
                  <Users className="text-nexus-purple" size={18} />
                  <div>
                    <div className="font-medium text-foreground text-sm">{t('services.team')}</div>
                    <div className="text-xs text-muted-foreground">{t('services.dedicatedSpecialists')}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Guarantee */}
            <Card className="card-nexus border-nexus-green/30">
              <CardContent className="p-4 text-center">
                <Shield className="text-nexus-green mx-auto mb-2" size={24} />
                <div className="text-sm font-medium text-foreground mb-1">
                  {t('services.satisfactionGuarantee')}
                </div>
                <div className="text-xs text-muted-foreground">
                  {t('services.moneyBackGuarantee')}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceModal;