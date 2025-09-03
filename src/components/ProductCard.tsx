import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Eye, Play } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

interface Product {
  id: number;
  name: string | { en: string; vi: string; zh: string; ko: string };
  description: string | { en: string; vi: string; zh: string; ko: string };
  price: number;
  category: string;
  imageUrl: string;
  demoUrl?: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { t, currentLanguage } = useLanguage();
  
  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'software':
        return 'bg-nexus-purple/20 text-nexus-purple border-nexus-purple/30';
      case 'hardware':
        return 'bg-nexus-green/20 text-nexus-green border-nexus-green/30';
      case 'accounts':
        return 'bg-nexus-orange/20 text-nexus-orange border-nexus-orange/30';
      default:
        return 'bg-nexus-blue/20 text-nexus-blue border-nexus-blue/30';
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
    <Card className="card-nexus group overflow-hidden">
      <div className="relative">
        <img
          src={product.imageUrl}
          alt={typeof product.name === 'string' ? product.name : product.name[currentLanguage]}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Category Badge */}
        <Badge 
          className={`absolute top-3 left-3 ${getCategoryColor(product.category)} backdrop-blur-sm`}
        >
          {product.category}
        </Badge>

        {/* Demo Button */}
        {product.demoUrl && (
          <Button
            size="sm"
            className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 btn-nexus-ghost"
          >
            <Play size={16} />
          </Button>
        )}
      </div>

      <CardContent className="p-6">
        <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-1">
          {typeof product.name === 'string' ? product.name : product.name[currentLanguage]}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {typeof product.description === 'string' ? product.description : product.description[currentLanguage]}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-nexus-gradient">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-muted-foreground">
            {t('products.startingFrom')}
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <Link to={`/product/${product.id}`} className="w-full">
          <Button className="w-full btn-nexus group">
            <Eye size={16} className="mr-2" />
            {t('products.viewDetails')}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;