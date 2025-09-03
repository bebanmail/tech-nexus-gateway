import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Tag, Share2, BookOpen } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnimatedBackground from '@/components/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { getBlogPostById, getBlogPosts } from '@/utils/storage';
import { useLanguage } from '@/hooks/useLanguage';

interface BlogPost {
  id: number;
  title: string | { en: string; vi: string; zh: string; ko: string };
  category: string | { en: string; vi: string; zh: string; ko: string };
  tags: string[];
  author: string | { en: string; vi: string; zh: string; ko: string };
  content: string | { en: string; vi: string; zh: string; ko: string };
  imageUrl: string;
  videoUrl?: string;
  createdAt: string;
  readTime: string | { en: string; vi: string; zh: string; ko: string };
}

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { t, currentLanguage } = useLanguage();
  const [blogPost, setBlogPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const post = getBlogPostById(Number(id));
    if (post) {
      setBlogPost(post);
      
      // Get related posts (same category or tags)
      const allPosts = getBlogPosts();
      const related = allPosts
        .filter(p => p.id !== Number(id))
        .filter(p => {
          const postCategory = typeof post.category === 'string' ? post.category : post.category[currentLanguage];
          const pCategory = typeof p.category === 'string' ? p.category : p.category[currentLanguage];
          return pCategory === postCategory || 
                 p.tags.some(tag => post.tags.includes(tag));
        })
        .slice(0, 3);
      
      setRelatedPosts(related);
    }
  }, [id, currentLanguage]);

  if (!blogPost) {
    return (
      <div className="min-h-screen bg-background">
        <AnimatedBackground />
        <Header />
        <main className="pt-0">
          <div className="container mx-auto px-4 pt-20 pb-16 text-center">
            <div className="text-6xl mb-4">📝</div>
            <h1 className="text-2xl font-bold text-foreground mb-2">{t('blog.noPosts')}</h1>
            <p className="text-muted-foreground mb-6">Blog post not found</p>
            <Link to="/blog">
              <Button className="btn-nexus">
                <ArrowLeft size={16} className="mr-2" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const title = typeof blogPost.title === 'string' ? blogPost.title : blogPost.title[currentLanguage];
  const category = typeof blogPost.category === 'string' ? blogPost.category : blogPost.category[currentLanguage];
  const author = typeof blogPost.author === 'string' ? blogPost.author : blogPost.author[currentLanguage];
  const content = typeof blogPost.content === 'string' ? blogPost.content : blogPost.content[currentLanguage];
  const readTime = typeof blogPost.readTime === 'string' ? blogPost.readTime : blogPost.readTime[currentLanguage];

  const sharePost = () => {
    if (navigator.share) {
      navigator.share({
        title: title,
        text: `Check out this article: ${title}`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      // You could add a toast notification here
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />
      
      <main className="pt-0">
        {/* Back Button */}
        <section className="pt-20 pb-4 border-b border-white/10">
          <div className="container mx-auto px-4">
            <Link to="/blog">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft size={16} className="mr-2" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </section>

        {/* Blog Post Content */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Badge className="bg-nexus-green/20 text-nexus-green border-nexus-green/30">
                    {category}
                  </Badge>
                  <span className="text-sm text-muted-foreground">•</span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar size={14} className="mr-1" />
                    {new Date(blogPost.createdAt).toLocaleDateString()}
                  </div>
                  <span className="text-sm text-muted-foreground">•</span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock size={14} className="mr-1" />
                    {readTime}
                  </div>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                  {title}
                </h1>

                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-nexus-purple/20 rounded-full flex items-center justify-center">
                      <User size={20} className="text-nexus-purple" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{author}</p>
                      <p className="text-sm text-muted-foreground">Author</p>
                    </div>
                  </div>
                  
                  <Button variant="outline" onClick={sharePost} className="btn-nexus-outline">
                    <Share2 size={16} className="mr-2" />
                    Share
                  </Button>
                </div>

                {/* Tags */}
                {blogPost.tags && blogPost.tags.length > 0 && (
                  <div className="flex items-center gap-2 mb-6">
                    <Tag size={16} className="text-muted-foreground" />
                    <div className="flex flex-wrap gap-2">
                      {blogPost.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="bg-nexus-purple/10 text-nexus-purple border-nexus-purple/20">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Featured Image */}
              {blogPost.imageUrl && (
                <div className="mb-8">
                  <img
                    src={blogPost.imageUrl}
                    alt={title}
                    className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-2xl"
                  />
                </div>
              )}



              {/* Content */}
              <div className="prose prose-lg max-w-none">
                <div 
                  className="text-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              </div>

              {/* Author Bio */}
              <div className="mt-12 p-6 bg-gradient-to-r from-nexus-purple/10 to-nexus-cyan/10 rounded-2xl border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-nexus-purple/20 rounded-full flex items-center justify-center">
                    <User size={24} className="text-nexus-purple" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">About {author}</h3>
                    <p className="text-muted-foreground">
                      Expert in {category.toLowerCase()} with years of experience in the field. 
                      Passionate about sharing knowledge and helping others succeed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="py-16 bg-gradient-to-r from-nexus-purple/5 to-nexus-cyan/5">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
                  Related Articles
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {relatedPosts.map((post) => {
                    const postTitle = typeof post.title === 'string' ? post.title : post.title[currentLanguage];
                    const postCategory = typeof post.category === 'string' ? post.category : post.category[currentLanguage];
                    const postContent = typeof post.content === 'string' ? post.content : post.content[currentLanguage];
                    const plainTextContent = postContent.replace(/<[^>]*>/g, '').substring(0, 120) + '...';
                    
                    return (
                      <Card key={post.id} className="card-nexus group hover:scale-105 transition-all duration-300">
                        <CardContent className="p-6">
                          {post.imageUrl && (
                            <div className="aspect-video overflow-hidden rounded-lg mb-4">
                              <img
                                src={post.imageUrl}
                                alt={postTitle}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                            </div>
                          )}
                          
                          <div className="flex items-center gap-2 mb-3">
                            <Badge className="bg-nexus-green/20 text-nexus-green border-nexus-green/30">
                              {postCategory}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(post.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          
                          <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-nexus-purple transition-colors">
                            {postTitle}
                          </h3>
                          
                          <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                            {plainTextContent}
                          </p>
                          
                          <Link to={`/blog/${post.id}`}>
                            <Button className="w-full btn-nexus-outline group-hover:btn-nexus transition-all">
                              <BookOpen size={16} className="mr-2" />
                              Read More
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-nexus-purple/10 to-nexus-cyan/10">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('blog.stayUpdated')}
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t('blog.stayUpdatedDesc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder={t('blog.subscribePlaceholder')}
                className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-nexus-purple"
              />
              <Button className="btn-nexus">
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

export default BlogDetail;
