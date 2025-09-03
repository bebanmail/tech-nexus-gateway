# 🚀 Deployment Guide - Hướng dẫn deploy lên Netlify

## 📋 **Yêu cầu trước khi deploy**

1. **Tài khoản Netlify**: Đăng ký tại [netlify.com](https://netlify.com)
2. **Tài khoản Supabase**: Dự án đã được setup sẵn
3. **Git repository**: Code đã được push lên GitHub/GitLab

## 🔧 **Các bước deploy**

### **Bước 1: Build dự án locally**
```bash
npm run build
```

### **Bước 2: Deploy lên Netlify**

#### **Cách 1: Deploy qua Netlify Dashboard (Khuyến nghị)**

1. Đăng nhập vào [Netlify](https://app.netlify.com)
2. Click "New site from Git"
3. Chọn repository của bạn
4. Cấu hình build:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click "Deploy site"

#### **Cách 2: Deploy qua Netlify CLI**
```bash
# Cài đặt Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=dist
```

### **Bước 3: Cấu hình biến môi trường**

Trong Netlify Dashboard, vào **Site settings > Environment variables**:

```
VITE_SUPABASE_URL=https://bzicguxyenmvuqgoemzm.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### **Bước 4: Cấu hình domain**

1. Vào **Domain management**
2. Thêm custom domain (nếu có)
3. Cấu hình SSL certificate

## 🌐 **Cấu hình Supabase**

### **CORS Settings**
Trong Supabase Dashboard, vào **Settings > API**:
- Thêm domain Netlify vào **Additional allowed origins**:
  - `https://your-site.netlify.app`
  - `https://your-custom-domain.com`

### **Row Level Security (RLS)**
Đảm bảo RLS policies được cấu hình đúng cho production.

## 📱 **Kiểm tra sau khi deploy**

1. **Authentication**: Test đăng nhập/đăng ký
2. **Database**: Test CRUD operations
3. **File uploads**: Test upload/download (nếu có)
4. **Performance**: Kiểm tra Lighthouse score

## 🔄 **Auto-deploy**

Netlify sẽ tự động deploy khi bạn push code mới lên branch `main`.

## 🚨 **Troubleshooting**

### **Build errors**
- Kiểm tra Node.js version (18+)
- Xóa `node_modules` và `package-lock.json`, chạy `npm install`

### **Runtime errors**
- Kiểm tra biến môi trường
- Kiểm tra CORS settings trong Supabase
- Xem logs trong Netlify Functions (nếu có)

### **Performance issues**
- Kiểm tra bundle size
- Sử dụng code splitting
- Optimize images

## 📞 **Hỗ trợ**

- [Netlify Docs](https://docs.netlify.com)
- [Supabase Docs](https://supabase.com/docs)
- [Vite Build Guide](https://vitejs.dev/guide/build.html)
