import { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Calendar, Tag, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnimatedBackground from '@/components/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getBlogPosts } from '@/utils/storage';
import { useLanguage } from '@/hooks/useLanguage';

interface BlogPost {
  id: number;
  title: string | { en: string; vi: string; zh: string; ko: string };
  category: string | { en: string; vi: string; zh: string; ko: string };
  content: string | { en: string; vi: string; zh: string; ko: string };
  imageUrl: string;
  videoUrl?: string;
  createdAt: string;
}

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { t, currentLanguage } = useLanguage();
  
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

  // Load blog posts from storage
  useEffect(() => {
    setBlogPosts(getBlogPosts());
  }, []);

  // Reset category when language changes
  useEffect(() => {
    setSelectedCategory('all');
  }, [currentLanguage]);

  // Get unique categories with counts
  const categories = useMemo(() => {
    const categoryCounts: { [key: string]: number } = {};
    blogPosts.forEach(post => {
      const category = typeof post.category === 'string' ? post.category : post.category[currentLanguage];
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });
    return Object.entries(categoryCounts).map(([category, count]) => ({ category, count }));
  }, [blogPosts, currentLanguage]);

  // Get category count for display
  const getCategoryCount = (category: string) => {
    if (category === 'all') return blogPosts.length;
    const found = categories.find(cat => cat.category === category);
    return found ? found.count : 0;
  };

  // Filter blog posts
  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const title = typeof post.title === 'string' ? post.title : post.title[currentLanguage];
      const category = typeof post.category === 'string' ? post.category : post.category[currentLanguage];
      const content = typeof post.content === 'string' ? post.content : post.content[currentLanguage];
      
      const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [blogPosts, searchTerm, selectedCategory, currentLanguage]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const hasActiveFilters = searchTerm || selectedCategory !== 'all';

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />
      
            <main className="pt-0">
         {/* Search and Filter */}
                 <section className="pt-16 pb-4 border-b border-white/10">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                                     <Input
                     placeholder={t('blog.searchPlaceholder')}
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                     className="pl-10"
                   />
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Category Filter Buttons */}
                <div className="flex items-center gap-2">
                  <Button
                    variant={selectedCategory === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory('all')}
                    className={selectedCategory === 'all' ? 'btn-nexus' : 'btn-nexus-outline'}
                  >
                    {t('categories.all')} ({getCategoryCount('all')})
                  </Button>
                  {categories.map(({ category, count }) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      className={selectedCategory === category ? 'btn-nexus' : 'btn-nexus-outline'}
                    >
                      {category} ({count})
                    </Button>
                  ))}
                </div>
                

              </div>
            </div>
            
                         {hasActiveFilters && (
               <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                 <span>{t('blog.activeFilters')}</span>
                {searchTerm && (
                  <Badge variant="secondary" className="bg-nexus-purple/20 text-nexus-purple">
                    Search: "{searchTerm}"
                  </Badge>
                )}
                {selectedCategory !== 'all' && (
                  <Badge variant="secondary" className="bg-nexus-green/20 text-nexus-green">
                    Category: {selectedCategory}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            {filteredPosts.length === 0 ? (
                             <div className="text-center py-16">
                 <div className="text-6xl mb-4">📝</div>
                 <h3 className="text-2xl font-bold text-foreground mb-2">{t('blog.noPosts')}</h3>
                 <p className="text-muted-foreground mb-6">{t('blog.noPostsDesc')}</p>
                 <Button onClick={clearFilters} className="btn-nexus">
                   {t('blog.showAll')}
                 </Button>
               </div>
            ) : (
                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {filteredPosts.map((post) => {
                  const title = typeof post.title === 'string' ? post.title : post.title[currentLanguage];
                  const category = typeof post.category === 'string' ? post.category : post.category[currentLanguage];
                  const content = typeof post.content === 'string' ? post.content : post.content[currentLanguage];
                  
                  // Extract plain text from HTML content for preview
                  const plainTextContent = content.replace(/<[^>]*>/g, '').substring(0, 150) + '...';
                  
                                     return (
                     <Card key={post.id} className="card-nexus group hover:scale-105 transition-all duration-300 overflow-hidden border border-white/10 hover:border-nexus-purple/30 shadow-lg hover:shadow-2xl hover:shadow-nexus-purple/20 h-full flex flex-col">
                       <CardHeader className="p-0 flex-1">
                         {post.imageUrl && (
                           <div className="aspect-video overflow-hidden">
                             <img
                               src={post.imageUrl}
                               alt={title}
                               className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                             />
                           </div>
                         )}
                         <div className="p-5 flex flex-col h-full">
                           <div className="flex items-center justify-between mb-3">
                             <Badge className="bg-nexus-green/20 text-nexus-green border-nexus-green/30 text-xs px-2 py-1">
                               {category}
                             </Badge>
                             <div className="flex items-center text-xs text-muted-foreground">
                               <Calendar size={12} className="mr-1" />
                               {new Date(post.createdAt).toLocaleDateString()}
                             </div>
                           </div>
                           <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-nexus-purple transition-colors leading-tight">
                             {title}
                           </h3>
                           <p className="text-muted-foreground text-sm line-clamp-2 mb-3 leading-relaxed flex-1">
                             {plainTextContent}
                           </p>
                           
                           <Link to={`/blog/${post.id}`} className="mt-auto">
                             <Button className="w-full btn-nexus-outline group-hover:btn-nexus transition-all text-sm py-2">
                               <span>{t('blog.readMore')}</span>
                               <BookOpen size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                             </Button>
                           </Link>
                         </div>
                       </CardHeader>
                     </Card>
                   );
                })}
              </div>
            )}
          </div>
        </section>

                 {/* CTA Section */}
                   <section className="py-8 bg-gradient-to-r from-nexus-purple/10 to-nexus-cyan/10">
           <div className="container mx-auto px-4 text-center">
             <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
               {t('blog.stayUpdated')}
             </h2>
             <p className="text-lg text-muted-foreground mb-6 max-w-xl mx-auto">
               {t('blog.stayUpdatedDesc')}
             </p>
             <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
               <Input
                 placeholder={t('blog.subscribePlaceholder')}
                 className="flex-1 text-sm"
               />
               <Button className="btn-nexus text-sm">
                 {t('blog.subscribe')}
               </Button>
             </div>
           </div>
         </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
