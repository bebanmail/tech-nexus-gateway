import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database types
export interface Product {
  id: number
  name: {
    en: string
    vi: string
    zh: string
    ko: string
  }
  description: {
    en: string
    vi: string
    zh: string
    ko: string
  }
  price: number
  category: string
  image_url?: string
  demo_url?: string
  created_at: string
  updated_at: string
}

export interface BlogPost {
  id: number
  title: {
    en: string
    vi: string
    zh: string
    ko: string
  }
  category: {
    en: string
    vi: string
    zh: string
    ko: string
  }
  tags: string[]
  author: {
    en: string
    vi: string
    zh: string
    ko: string
  }
  content: {
    en: string
    vi: string
    zh: string
    ko: string
  }
  image_url?: string
  video_url?: string
  created_at: string
  read_time: {
    en: string
    vi: string
    zh: string
    ko: string
  }
  created_timestamp: string
  updated_at: string
}

export interface Service {
  id: number
  name: {
    en: string
    vi: string
    zh: string
    ko: string
  }
  description: {
    en: string
    vi: string
    zh: string
    ko: string
  }
  price: number
  features: {
    en: string[]
    vi: string[]
    zh: string[]
    ko: string[]
  }
  created_at: string
  updated_at: string
}

export interface WebsiteContent {
  id: number
  section: string
  content: any
  created_at: string
  updated_at: string
}

export interface AdminUser {
  id: number
  username: string
  password_hash: string
  second_password_hash: string
  salt: string
  is_active: boolean
  last_login?: string
  created_at: string
  updated_at: string
}

export interface AuditLog {
  id: number
  action: string
  user_id?: number
  username?: string
  ip_address?: string
  user_agent?: string
  details?: any
  success: boolean
  created_at: string
}

export interface Session {
  id: string
  user_id?: number
  username: string
  ip_address?: string
  user_agent?: string
  expires_at: string
  created_at: string
  last_activity: string
}

// Database functions
export const db = {
  // Products
  async getProducts(): Promise<Product[]> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  async createProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<Product> {
    const { data, error } = await supabase
      .from('products')
      .insert(product)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async updateProduct(id: number, updates: Partial<Product>): Promise<Product> {
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async deleteProduct(id: number): Promise<void> {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Blog Posts
  async getBlogPosts(): Promise<BlogPost[]> {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  async createBlogPost(post: Omit<BlogPost, 'id' | 'created_timestamp' | 'updated_at'>): Promise<BlogPost> {
    const { data, error } = await supabase
      .from('blog_posts')
      .insert(post)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async updateBlogPost(id: number, updates: Partial<BlogPost>): Promise<BlogPost> {
    const { data, error } = await supabase
      .from('blog_posts')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async deleteBlogPost(id: number): Promise<void> {
    const { error } = await supabase
      .from('blog_posts')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Services
  async getServices(): Promise<Service[]> {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  async createService(service: Omit<Service, 'id' | 'created_at' | 'updated_at'>): Promise<Service> {
    const { data, error } = await supabase
      .from('services')
      .insert(service)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async updateService(id: number, updates: Partial<Service>): Promise<Service> {
    const { data, error } = await supabase
      .from('services')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async deleteService(id: number): Promise<void> {
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Website Content
  async getWebsiteContent(): Promise<WebsiteContent[]> {
    const { data, error } = await supabase
      .from('website_content')
      .select('*')
      .order('section')
    
    if (error) throw error
    return data || []
  },

  async getWebsiteContentBySection(section: string): Promise<WebsiteContent | null> {
    const { data, error } = await supabase
      .from('website_content')
      .select('*')
      .eq('section', section)
      .single()
    
    if (error && error.code !== 'PGRST116') throw error
    return data
  },

  async updateWebsiteContent(section: string, content: any): Promise<WebsiteContent> {
    const { data, error } = await supabase
      .from('website_content')
      .upsert({ section, content })
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Admin Authentication
  async authenticateAdmin(username: string, password: string, secondPassword: string): Promise<{ success: boolean; user?: AdminUser; error?: string }> {
    try {
      // This would typically be handled by a serverless function for security
      // For now, we'll use a simple approach
      const { data, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('username', username)
        .eq('is_active', true)
        .single()
      
      if (error || !data) {
        return { success: false, error: 'Invalid credentials' }
      }

      // In production, password verification should be done server-side
      // This is a simplified version
      return { success: true, user: data }
    } catch (error) {
      return { success: false, error: 'Authentication failed' }
    }
  },

  // Audit Logs
  async createAuditLog(log: Omit<AuditLog, 'id' | 'created_at'>): Promise<AuditLog> {
    const { data, error } = await supabase
      .from('audit_logs')
      .insert(log)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async getAuditLogs(limit = 100): Promise<AuditLog[]> {
    const { data, error } = await supabase
      .from('audit_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit)
    
    if (error) throw error
    return data || []
  },

  // Sessions
  async createSession(session: Omit<Session, 'id' | 'created_at'>): Promise<Session> {
    const { data, error } = await supabase
      .from('sessions')
      .insert(session)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async getSession(sessionId: string): Promise<Session | null> {
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('id', sessionId)
      .gt('expires_at', new Date().toISOString())
      .single()
    
    if (error && error.code !== 'PGRST116') throw error
    return data
  },

  async deleteSession(sessionId: string): Promise<void> {
    const { error } = await supabase
      .from('sessions')
      .delete()
      .eq('id', sessionId)
    
    if (error) throw error
  },

  async cleanupExpiredSessions(): Promise<void> {
    const { error } = await supabase
      .from('sessions')
      .delete()
      .lt('expires_at', new Date().toISOString())
    
    if (error) throw error
  }
}

export default supabase
