import { X, Code, Database, Globe, Smartphone, Shield, Zap } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/hooks/useLanguage';

interface TechnologyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TechnologyModal = ({ isOpen, onClose }: TechnologyModalProps) => {
  const { t } = useLanguage();
  const technologies = [
    {
      category: 'Frontend Technologies',
      icon: Globe,
      color: 'nexus-purple',
      techs: [
        { name: 'React', proficiency: 95, description: 'Modern UI development' },
        { name: 'Vue.js', proficiency: 88, description: 'Progressive framework' },
        { name: 'Next.js', proficiency: 92, description: 'Full-stack React framework' },
        { name: 'TypeScript', proficiency: 90, description: 'Type-safe development' },
      ]
    },
    {
      category: 'Backend Technologies',
      icon: Database,
      color: 'nexus-blue',
      techs: [
        { name: 'Node.js', proficiency: 93, description: 'Server-side JavaScript' },
        { name: 'Python', proficiency: 87, description: 'AI & data processing' },
        { name: 'Go', proficiency: 85, description: 'High-performance services' },
        { name: 'PostgreSQL', proficiency: 91, description: 'Advanced database' },
      ]
    },
    {
      category: 'Mobile Development',
      icon: Smartphone,
      color: 'nexus-green',
      techs: [
        { name: 'React Native', proficiency: 89, description: 'Cross-platform apps' },
        { name: 'Flutter', proficiency: 82, description: 'Native performance' },
        { name: 'iOS/Swift', proficiency: 78, description: 'Native iOS development' },
        { name: 'Android/Kotlin', proficiency: 80, description: 'Native Android apps' },
      ]
    },
    {
      category: 'Cloud & DevOps',
      icon: Shield,
      color: 'nexus-cyan',
      techs: [
        { name: 'AWS', proficiency: 88, description: 'Cloud infrastructure' },
        { name: 'Docker', proficiency: 85, description: 'Containerization' },
        { name: 'Kubernetes', proficiency: 80, description: 'Container orchestration' },
        { name: 'CI/CD', proficiency: 87, description: 'Automated deployment' },
      ]
    },
    {
      category: 'Web3 & Blockchain',
      icon: Code,
      color: 'nexus-orange',
      techs: [
        { name: 'Solidity', proficiency: 84, description: 'Smart contracts' },
        { name: 'Ethereum', proficiency: 86, description: 'DeFi development' },
        { name: 'Web3.js', proficiency: 82, description: 'Blockchain integration' },
        { name: 'IPFS', proficiency: 75, description: 'Decentralized storage' },
      ]
    },
    {
      category: 'AI & Automation',
      icon: Zap,
      color: 'nexus-pink',
      techs: [
        { name: 'TensorFlow', proficiency: 79, description: 'Machine learning' },
        { name: 'OpenAI API', proficiency: 88, description: 'AI integration' },
        { name: 'Selenium', proficiency: 90, description: 'Web automation' },
        { name: 'Puppeteer', proficiency: 85, description: 'Browser automation' },
      ]
    }
  ];

  const getColorClass = (color: string) => {
    switch (color) {
      case 'nexus-purple': return 'text-nexus-purple';
      case 'nexus-blue': return 'text-nexus-blue';
      case 'nexus-green': return 'text-nexus-green';
      case 'nexus-cyan': return 'text-nexus-cyan';
      case 'nexus-orange': return 'text-nexus-orange';
      case 'nexus-pink': return 'text-nexus-pink';
      default: return 'text-nexus-purple';
    }
  };

  const getBgColorClass = (color: string) => {
    switch (color) {
      case 'nexus-purple': return 'bg-nexus-purple/20';
      case 'nexus-blue': return 'bg-nexus-blue/20';
      case 'nexus-green': return 'bg-nexus-green/20';
      case 'nexus-cyan': return 'bg-nexus-cyan/20';
      case 'nexus-orange': return 'bg-nexus-orange/20';
      case 'nexus-pink': return 'bg-nexus-pink/20';
      default: return 'bg-nexus-purple/20';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-card/95 backdrop-blur-sm border-white/10">
        <DialogHeader>
          <DialogTitle className="text-3xl text-nexus-gradient mb-4 text-center">
            {t('technology.title')}
          </DialogTitle>
          <p className="text-muted-foreground text-center mb-6">
            {t('technology.subtitle')}
          </p>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <Card key={categoryIndex} className="card-nexus">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className={`w-12 h-12 ${getBgColorClass(category.color)} rounded-xl flex items-center justify-center`}>
                      <Icon size={24} className={getColorClass(category.color)} />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg leading-tight">
                      {category.category}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {category.techs.map((tech, techIndex) => (
                      <div key={techIndex} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-foreground text-sm">
                            {tech.name}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {tech.proficiency}%
                          </Badge>
                        </div>
                        <Progress 
                          value={tech.proficiency} 
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground">
                          {tech.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-nexus-purple mb-1">50+</div>
              <div className="text-sm text-muted-foreground">{t('technology.technologies')}</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-nexus-blue mb-1">10ms</div>
              <div className="text-sm text-muted-foreground">{t('technology.avgResponse')}</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-nexus-green mb-1">99.9%</div>
              <div className="text-sm text-muted-foreground">{t('technology.uptime')}</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-nexus-cyan mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">{t('technology.support')}</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <Button className="btn-nexus" onClick={onClose}>
            {t('technology.startProject')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TechnologyModal;