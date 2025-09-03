// Storage utility for managing blog posts and products
import database from '@/data/database.json';

// Types
export interface BlogPost {
  id: number;
  title: {
    en: string;
    vi: string;
    zh: string;
    ko: string;
  };
  category: {
    en: string;
    vi: string;
    zh: string;
    ko: string;
  };
  tags: string[];
  author: {
    en: string;
    vi: string;
    zh: string;
    ko: string;
  };
  content: {
    en: string;
    vi: string;
    zh: string;
    ko: string;
  };
  imageUrl: string;
  videoUrl: string;
  createdAt: string;
  readTime: {
    en: string;
    vi: string;
    zh: string;
    ko: string;
  };
}

export interface Product {
  id: number;
  name: {
    en: string;
    vi: string;
    zh: string;
    ko: string;
  };
  description: {
    en: string;
    vi: string;
    zh: string;
    ko: string;
  };
  price: number;
  category: string;
  imageUrl: string;
  demoUrl: string;
}

// Storage keys
const STORAGE_KEYS = {
  BLOG_POSTS: 'nexus_blog_posts',
  PRODUCTS: 'nexus_products',
  SETTINGS: 'nexus_settings'
};

// Initialize storage with default data if empty
const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.BLOG_POSTS)) {
    localStorage.setItem(STORAGE_KEYS.BLOG_POSTS, JSON.stringify(database.content.blogPosts));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(database.products));
  }
};

// Blog Posts Management
export const getBlogPosts = (): BlogPost[] => {
  initializeStorage();
  const posts = localStorage.getItem(STORAGE_KEYS.BLOG_POSTS);
  return posts ? JSON.parse(posts) : [];
};

export const saveBlogPost = (post: BlogPost): void => {
  const posts = getBlogPosts();
  const existingIndex = posts.findIndex(p => p.id === post.id);
  
  if (existingIndex >= 0) {
    // Update existing post
    posts[existingIndex] = post;
  } else {
    // Add new post
    posts.push(post);
  }
  
  localStorage.setItem(STORAGE_KEYS.BLOG_POSTS, JSON.stringify(posts));
};

export const deleteBlogPost = (postId: number): void => {
  const posts = getBlogPosts();
  const filteredPosts = posts.filter(p => p.id !== postId);
  localStorage.setItem(STORAGE_KEYS.BLOG_POSTS, JSON.stringify(filteredPosts));
};

export const getBlogPostById = (postId: number): BlogPost | null => {
  const posts = getBlogPosts();
  return posts.find(p => p.id === postId) || null;
};

// Products Management
export const getProducts = (): Product[] => {
  initializeStorage();
  const products = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  return products ? JSON.parse(products) : [];
};

export const saveProduct = (product: Product): void => {
  const products = getProducts();
  const existingIndex = products.findIndex(p => p.id === product.id);
  
  if (existingIndex >= 0) {
    // Update existing product
    products[existingIndex] = product;
  } else {
    // Add new product
    products.push(product);
  }
  
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
};

export const deleteProduct = (productId: number): void => {
  const products = getProducts();
  const filteredProducts = products.filter(p => p.id !== productId);
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filteredProducts));
};

export const getProductById = (productId: number): Product | null => {
  const products = getProducts();
  return products.find(p => p.id === productId) || null;
};

// Settings Management
export const getSettings = () => {
  const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return settings ? JSON.parse(settings) : {};
};

export const saveSettings = (settings: any): void => {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
};

// Export database for other components
export const getDatabase = () => {
  return {
    products: getProducts(),
    content: {
      blogPosts: getBlogPosts()
    }
  };
};

// Reset to default data
export const resetToDefault = (): void => {
  localStorage.setItem(STORAGE_KEYS.BLOG_POSTS, JSON.stringify(database.content.blogPosts));
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(database.products));
};

// Export data
export const exportData = () => {
  return {
    blogPosts: getBlogPosts(),
    products: getProducts(),
    settings: getSettings()
  };
};

// Import data
export const importData = (data: any): void => {
  if (data.blogPosts) {
    localStorage.setItem(STORAGE_KEYS.BLOG_POSTS, JSON.stringify(data.blogPosts));
  }
  if (data.products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(data.products));
  }
  if (data.settings) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(data.settings));
  }
};
