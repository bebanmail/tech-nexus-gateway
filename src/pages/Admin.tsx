import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Eye, Settings, FileText, ShoppingCart, Users, Globe, LogOut } from 'lucide-react';
import BlogEditor from '@/components/BlogEditor';
import ProductEditor from '@/components/ProductEditor';
import ContentEditor from '@/components/ContentEditor';
import { BlogPost, getBlogPosts, deleteBlogPost, getProducts, deleteProduct, Product } from '@/utils/storage';
import { useAuth } from '@/hooks/useAuth';



const Admin = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showBlogEditor, setShowBlogEditor] = useState(false);
  const [showProductEditor, setShowProductEditor] = useState(false);
  const [showContentEditor, setShowContentEditor] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  // Load data from storage
  useEffect(() => {
    setBlogPosts(getBlogPosts());
    setProducts(getProducts());
  }, []);

  const handleSavePost = (post: BlogPost) => {
    if (editingPost) {
      // Update existing post
      setBlogPosts(prev => prev.map(p => p.id === post.id ? post : p));
    } else {
      // Add new post
      setBlogPosts(prev => [...prev, post]);
    }
    setShowBlogEditor(false);
    setEditingPost(null);
  };

  const handleEditPost = (post: BlogPost) => {
    setEditingPost(post);
    setShowBlogEditor(true);
  };

  const handleDeletePost = (postId: number) => {
    if (confirm('Are you sure you want to delete this post?')) {
      deleteBlogPost(postId);
      setBlogPosts(prev => prev.filter(p => p.id !== postId));
    }
  };

  const handleNewPost = () => {
    setEditingPost(null);
    setShowBlogEditor(true);
  };

  const handleSaveProduct = (product: Product) => {
    if (editingProduct) {
      // Update existing product
      setProducts(prev => prev.map(p => p.id === product.id ? product : p));
    } else {
      // Add new product
      setProducts(prev => [...prev, product]);
    }
    setShowProductEditor(false);
    setEditingProduct(null);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setShowProductEditor(true);
  };

  const handleDeleteProduct = (productId: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(productId);
      setProducts(prev => prev.filter(p => p.id !== productId));
    }
  };

  const handleNewProduct = () => {
    setEditingProduct(null);
    setShowProductEditor(true);
  };

  const handleSaveContent = (content: any) => {
    setShowContentEditor(false);
  };

  const handleLogout = () => {
    logout();
    // Redirect to home page after logout
    window.location.href = '/';
  };

  if (showBlogEditor) {
    return (
      <div className="min-h-screen bg-background">
        <div className="pt-16">
          <BlogEditor 
            onSave={handleSavePost}
            initialPost={editingPost || undefined}
          />
          <div className="max-w-6xl mx-auto p-6">
            <Button 
              variant="outline" 
              onClick={() => setShowBlogEditor(false)}
              className="mb-4"
            >
              ← Back to Admin
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (showProductEditor) {
    return (
      <div className="min-h-screen bg-background">
        <div className="pt-16">
          <ProductEditor 
            onSave={handleSaveProduct}
            initialProduct={editingProduct || undefined}
          />
          <div className="max-w-6xl mx-auto p-6">
            <Button
              variant="outline" 
              onClick={() => setShowProductEditor(false)}
              className="mb-4"
            >
              ← Back to Admin
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (showContentEditor) {
    return (
      <div className="min-h-screen bg-background">
        <div className="pt-16">
          <ContentEditor 
            onSave={handleSaveContent}
          />
          <div className="max-w-6xl mx-auto p-6">
                <Button
              variant="outline" 
              onClick={() => setShowContentEditor(false)}
              className="mb-4"
            >
              ← Back to Admin
                </Button>
              </div>
            </div>
      </div>
    );
  }



  return (
    <div className="min-h-screen bg-background">
      <main className="pt-0">
        {/* Header Section */}
        <section className="pt-20 pb-8 border-b border-white/10">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                <p className="text-white/60 mt-2">Manage your website content and settings</p>
              </div>
              <div className="flex gap-2">
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <span>Welcome, {user}</span>
                </div>

                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="flex w-full">
                <TabsTrigger value="dashboard" className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Dashboard
                </TabsTrigger>
                <TabsTrigger value="blog" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Blog Posts
                </TabsTrigger>
                <TabsTrigger value="products" className="flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  Products
                </TabsTrigger>
                <TabsTrigger value="content" className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Website Content
                </TabsTrigger>
                <TabsTrigger value="users" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Users
                </TabsTrigger>
              </TabsList>

              {/* Dashboard Tab */}
              <TabsContent value="dashboard" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{blogPosts.length}</div>
                      <p className="text-xs text-muted-foreground">
                        +2 from last month
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                      <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{products.length}</div>
                      <p className="text-xs text-muted-foreground">
                        +1 from last month
                      </p>
                  </CardContent>
                </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                      <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">1,234</div>
                      <p className="text-xs text-muted-foreground">
                        +12% from last month
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                      <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">$12,345</div>
                      <p className="text-xs text-muted-foreground">
                        +8% from last month
                      </p>
                    </CardContent>
                  </Card>
                          </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Blog Posts</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {blogPosts.slice(0, 5).map(post => (
                          <div key={post.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <h4 className="font-medium">{post.title.en}</h4>
                              <p className="text-sm text-muted-foreground">
                                {post.author.en} • {post.createdAt}
                              </p>
                            </div>
                            <Badge variant="secondary">{post.category.en}</Badge>
                              </div>
                            ))}
                          </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Products</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {products.slice(0, 5).map(product => (
                          <div key={product.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <h4 className="font-medium">{product.name.en}</h4>
                              <p className="text-sm text-muted-foreground">
                                ${product.price} • {product.category}
                              </p>
                            </div>
                            <Badge variant="secondary">{product.category}</Badge>
                              </div>
                            ))}
                          </div>
                    </CardContent>
                  </Card>
                            </div>
              </TabsContent>

              {/* Blog Posts Tab */}
              <TabsContent value="blog" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Blog Posts Management</h2>
                  <Button onClick={handleNewPost} className="btn-nexus">
                    <Plus className="w-4 h-4 mr-2" />
                    New Post
                        </Button>
                </div>

                <div className="grid gap-4">
                  {blogPosts.map(post => (
                    <Card key={post.id}>
                      <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-4 mb-2">
                              <h3 className="text-lg font-semibold">{post.title.en}</h3>
                              <Badge variant="outline">{post.category.en}</Badge>
                          </div>
                            <p className="text-muted-foreground mb-3">
                              By {post.author.en} • {post.createdAt} • {post.readTime.en}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {post.tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                          </div>
                            <div className="flex items-center gap-2">
                              {post.imageUrl && (
                                <Badge variant="outline" className="text-xs">
                                  📷 Image
                                </Badge>
                              )}
                              {post.videoUrl && (
                                <Badge variant="outline" className="text-xs">
                                  🎥 Video
                                </Badge>
                              )}
                        </div>
                          </div>
                          <div className="flex gap-2 ml-4">
                          <Button
                            variant="outline"
                              size="sm"
                              onClick={() => handleEditPost(post)}
                          >
                              <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                              size="sm"
                              onClick={() => handleDeletePost(post.id)}
                              className="text-red-500 hover:text-red-700"
                          >
                              <Trash2 className="w-4 h-4" />
                          </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Products Tab */}
              <TabsContent value="products" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Products Management</h2>
                  <Button onClick={handleNewProduct} className="btn-nexus">
                    <Plus className="w-4 h-4 mr-2" />
                    New Product
                      </Button>
                        </div>

                <div className="grid gap-4">
                  {products.map(product => (
                    <Card key={product.id}>
                      <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-4 mb-2">
                              <h3 className="text-lg font-semibold">{product.name.en}</h3>
                              <Badge variant="outline">{product.category}</Badge>
                              <Badge variant="secondary">${product.price}</Badge>
                          </div>
                            <p className="text-muted-foreground mb-3">
                              {product.description.en}
                            </p>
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
                          <div className="flex gap-2 ml-4">
                          <Button
                            variant="outline"
                              size="sm"
                              onClick={() => handleEditProduct(product)}
                          >
                              <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                              size="sm"
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-red-500 hover:text-red-700"
                          >
                              <Trash2 className="w-4 h-4" />
                          </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Website Content Tab */}
              <TabsContent value="content" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Website Content Management</h2>
                  <Button onClick={() => setShowContentEditor(true)} className="btn-nexus">
                    <Globe className="w-4 h-4 mr-2" />
                    Edit Website Content
                  </Button>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <h3 className="font-semibold">General Settings</h3>
                        <p className="text-sm text-muted-foreground">
                          Site name, description, and basic information
                        </p>
                      </div>
                        <div className="space-y-2">
                        <h3 className="font-semibold">Homepage Content</h3>
                        <p className="text-sm text-muted-foreground">
                          Hero section, about section, and main content
                        </p>
                        </div>
                        <div className="space-y-2">
                        <h3 className="font-semibold">Features & Services</h3>
                        <p className="text-sm text-muted-foreground">
                          Feature highlights and service packages
                        </p>
                        </div>
                        <div className="space-y-2">
                        <h3 className="font-semibold">Contact Information</h3>
                        <p className="text-sm text-muted-foreground">
                          Contact details and social media links
                        </p>
                        </div>
                        <div className="space-y-2">
                        <h3 className="font-semibold">Footer Content</h3>
                        <p className="text-sm text-muted-foreground">
                          Footer text and links
                        </p>
                        </div>
                        <div className="space-y-2">
                        <h3 className="font-semibold">Video & Media</h3>
                        <p className="text-sm text-muted-foreground">
                          YouTube videos and media content
                        </p>
                        </div>
                        </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Users Tab */}
              <TabsContent value="users" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Users Management</h2>
                      </div>

                <Card>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground">
                      User management features will be implemented in future updates.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Admin;