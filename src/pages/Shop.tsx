import { useState, useMemo, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import AnimatedBackground from '@/components/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { getProducts } from '@/utils/storage';
import { useLanguage } from '@/hooks/useLanguage';

const Shop = () => {
  const { t, currentLanguage } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0); // 0 = all, 1 = software, 2 = hardware, 3 = accounts
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Create categories with translations
  const categories = useMemo(() => [
    t('categories.all'), 
    t('categories.software'), 
    t('categories.hardware'), 
    t('categories.accounts')
  ], [t]);

  // Get selected category string
  const selectedCategory = categories[selectedCategoryIndex];
  const [products, setProducts] = useState<any[]>([]);

  // Load products from storage
  useEffect(() => {
    setProducts(getProducts());
  }, []);

  // Reset category when language changes
  useEffect(() => {
    setSelectedCategoryIndex(0); // Reset to "All"
  }, [currentLanguage]);

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const productName = typeof product.name === 'string' ? product.name : product.name[currentLanguage];
      const productDescription = typeof product.description === 'string' ? product.description : product.description[currentLanguage];
      
      const matchesSearch = productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           productDescription.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Map selected category to English for comparison
      let categoryMatches = false;
      if (selectedCategory === t('categories.all')) {
        categoryMatches = true;
      } else if (selectedCategory === t('categories.software')) {
        categoryMatches = product.category === 'Software';
      } else if (selectedCategory === t('categories.hardware')) {
        categoryMatches = product.category === 'Hardware';
      } else if (selectedCategory === t('categories.accounts')) {
        categoryMatches = product.category === 'Accounts';
      }
      
      return matchesSearch && categoryMatches;
    });
  }, [products, searchTerm, selectedCategory, currentLanguage, t]);

  const getCategoryCount = (category: string) => {
    if (category === t('categories.all')) return products.length;
    
    // Map translated category back to English for counting
    let englishCategory = '';
    if (category === t('categories.software')) {
      englishCategory = 'Software';
    } else if (category === t('categories.hardware')) {
      englishCategory = 'Hardware';
    } else if (category === t('categories.accounts')) {
      englishCategory = 'Accounts';
    }
    
    return products.filter(p => p.category === englishCategory).length;
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />
      
      <main className="pt-0">
        {/* Filters Section */}
        <section className="pt-16 pb-4 border-b border-white/10">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  placeholder={t('shop.searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-card/50 border-white/10"
                />
              </div>

              {/* Category Filters */}
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="md:hidden"
                >
                  <Filter size={16} className="mr-2" />
                  {t('shop.filter')}
                </Button>
                
                <div className={`flex gap-2 ${isFilterOpen ? 'flex' : 'hidden md:flex'}`}>
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategoryIndex(categories.indexOf(category))}
                      className={`${
                        selectedCategory === category 
                          ? 'btn-nexus' 
                          : 'btn-nexus-outline'
                      }`}
                    >
                      {category}
                      <span className="ml-2 text-xs">({getCategoryCount(category)})</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {(searchTerm || selectedCategory !== t('categories.all')) && (
              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <span>{t('shop.activeFilters')}</span>
                {searchTerm && (
                  <span className="px-2 py-1 bg-nexus-purple/20 text-nexus-purple rounded">
                    Search: "{searchTerm}"
                  </span>
                )}
                {selectedCategory !== t('categories.all') && (
                  <span className="px-2 py-1 bg-nexus-blue/20 text-nexus-blue rounded">
                    Category: {selectedCategory}
                  </span>
                )}

              </div>
            )}
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            {filteredProducts.length > 0 ? (
              <>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-semibold text-foreground">
                    {t('shop.products')} ({filteredProducts.length})
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            ) : (
              <Card className="card-nexus text-center py-12">
                <CardContent>
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{t('shop.noProducts')}</h3>
                  <p className="text-muted-foreground mb-4">
                    {t('shop.noProductsDesc')}
                  </p>
                  <Button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategoryIndex(0);
                    }}
                    className="btn-nexus"
                  >
                    {t('shop.showAll')}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Shop;