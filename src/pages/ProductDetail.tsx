import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, ShoppingCart, Star, Shield, Truck, RefreshCw } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnimatedBackground from '@/components/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { getProductById, getProducts } from '@/utils/storage';
import { useLanguage } from '@/hooks/useLanguage';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { t, currentLanguage } = useLanguage();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const foundProduct = getProductById(parseInt(id || ''));
    setProduct(foundProduct);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <AnimatedBackground />
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">{t('products.notFound')}</h1>
          <p className="text-muted-foreground mb-8">{t('products.notFoundDesc')}</p>
          <Link to="/shop">
            <Button className="btn-nexus">
              <ArrowLeft size={16} className="mr-2" />
              {t('products.backToShop')}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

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

  const features = [
    { icon: Shield, title: t('products.securePurchase'), description: t('products.securePurchaseDesc') },
    { icon: Truck, title: t('products.fastDelivery'), description: t('products.fastDeliveryDesc') },
    { icon: RefreshCw, title: t('products.guarantee'), description: t('products.guaranteeDesc') },
  ];

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />
      
      <main className="pt-0">
        {/* Breadcrumb */}
        <section className="pt-20 pb-4 border-b border-white/10">
          <div className="container mx-auto px-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground transition-colors">{t('nav.home')}</Link>
              <span>/</span>
              <Link to="/shop" className="hover:text-foreground transition-colors">{t('nav.shop')}</Link>
              <span>/</span>
              <span className="text-foreground">{typeof product.name === 'string' ? product.name : product.name[currentLanguage]}</span>
            </div>
          </div>
        </section>

        {/* Product Details */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Product Image */}
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={product.imageUrl}
                    alt={typeof product.name === 'string' ? product.name : product.name[currentLanguage]}
                    className="w-full aspect-square object-cover rounded-xl"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-6">
                <div>
                  <Badge className={`mb-3 ${getCategoryColor(product.category)}`}>
                    {product.category}
                  </Badge>
                  <h1 className="text-3xl font-bold text-foreground mb-4">
                    {typeof product.name === 'string' ? product.name : product.name[currentLanguage]}
                  </h1>
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="fill-nexus-purple text-nexus-purple" />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">(4.9 out of 5)</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="text-4xl font-bold text-nexus-gradient">
                    {formatPrice(product.price)}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {typeof product.description === 'string' ? product.description : product.description[currentLanguage]}
                  </p>
                </div>

                <Separator />

                {/* Features */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">{t('products.whatsIncluded')}</h3>
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-nexus-purple/20 rounded-lg flex items-center justify-center">
                          <Icon size={16} className="text-nexus-purple" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{feature.title}</div>
                          <div className="text-sm text-muted-foreground">{feature.description}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Separator />

                {/* Action Buttons */}
                <div className="space-y-4">
                  <Button size="lg" className="w-full btn-nexus">
                    <ShoppingCart size={20} className="mr-2" />
                    {t('products.addToCart')}
                  </Button>
                  <div className="grid grid-cols-2 gap-4">
                    <Link to="/shop">
                      <Button variant="outline" size="lg" className="w-full btn-nexus-outline">
                        <ArrowLeft size={16} className="mr-2" />
                        {t('products.backToShop')}
                      </Button>
                    </Link>
                    <Button variant="outline" size="lg" className="btn-nexus-outline">
                      {t('products.contactSupport')}
                    </Button>
                  </div>
                </div>

                {/* Security Features */}
                <Card className="card-nexus">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Shield size={16} className="text-nexus-green" />
                        <span>{t('products.securePayment')}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Truck size={16} className="text-nexus-blue" />
                        <span>{t('products.instantDelivery')}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RefreshCw size={16} className="text-nexus-orange" />
                        <span>{t('products.guarantee')}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="py-12 bg-card/20">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
              {t('products.relatedProducts')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getProducts()
                .filter(p => p.category === product.category && p.id !== product.id)
                .slice(0, 3)
                .map((relatedProduct) => (
                  <Card key={relatedProduct.id} className="card-nexus group">
                    <CardContent className="p-6">
                      <img
                        src={relatedProduct.imageUrl}
                        alt={typeof relatedProduct.name === 'string' ? relatedProduct.name : relatedProduct.name[currentLanguage]}
                        className="w-full h-32 object-cover rounded-lg mb-4"
                      />
                      <h3 className="font-semibold text-foreground mb-2">
                        {typeof relatedProduct.name === 'string' ? relatedProduct.name : relatedProduct.name[currentLanguage]}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {typeof relatedProduct.description === 'string' ? relatedProduct.description : relatedProduct.description[currentLanguage]}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-nexus-gradient">
                          {formatPrice(relatedProduct.price)}
                        </span>
                        <Link to={`/product/${relatedProduct.id}`}>
                          <Button size="sm" className="btn-nexus">
                            View
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;