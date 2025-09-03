import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Plus, Trash2, Save, Eye, Video, Image, FileText, Hash } from 'lucide-react';
import { BlogPost, saveBlogPost } from '@/utils/storage';



interface BlogEditorProps {
  onSave: (post: BlogPost) => void;
  initialPost?: BlogPost;
}

const BlogEditor: React.FC<BlogEditorProps> = ({ onSave, initialPost }) => {
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'vi' | 'zh' | 'ko'>('en');
  const [post, setPost] = useState<BlogPost>(
    initialPost || {
      id: Date.now(),
      title: { en: '', vi: '', zh: '', ko: '' },
      category: { en: '', vi: '', zh: '', ko: '' },
      tags: [],
      author: { en: '', vi: '', zh: '', ko: '' },
      content: { en: '', vi: '', zh: '', ko: '' },
      imageUrl: '',
      videoUrl: '',
      createdAt: new Date().toISOString().split('T')[0],
      readTime: { en: '', vi: '', zh: '', ko: '' }
    }
  );

  const [newTag, setNewTag] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' }
  ];

  const categories = [
    { en: 'Technology', vi: 'Công nghệ', zh: '技术', ko: '기술' },
    { en: 'Security', vi: 'Bảo mật', zh: '安全', ko: '보안' },
    { en: 'AI & Technology', vi: 'AI & Công nghệ', zh: 'AI与技术', ko: 'AI & 기술' },
    { en: 'Gaming', vi: 'Gaming', zh: '游戏', ko: '게임' },
    { en: 'Tutorial', vi: 'Hướng dẫn', zh: '教程', ko: '튜토리얼' }
  ];

  const updateField = (field: keyof BlogPost, value: any) => {
    setPost(prev => ({ ...prev, [field]: value }));
  };

  const updateLocalizedField = (field: 'title' | 'category' | 'author' | 'content' | 'readTime', value: string) => {
    setPost(prev => ({
      ...prev,
      [field]: { ...prev[field], [currentLanguage]: value }
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !post.tags.includes(newTag.trim())) {
      setPost(prev => ({ ...prev, tags: [...prev.tags, newTag.trim()] }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setPost(prev => ({ ...prev, tags: prev.tags.filter(tag => tag !== tagToRemove) }));
  };

  const insertContent = (type: 'video' | 'image' | 'heading' | 'list') => {
    let content = '';
    switch (type) {
      case 'video':
        content = '\n<iframe width="100%" height="400" src="YOUR_VIDEO_URL" frameborder="0" allowfullscreen></iframe>\n';
        break;
      case 'image':
        content = '\n<img src="YOUR_IMAGE_URL" alt="Description" style="width: 100%; max-width: 600px; height: auto;" />\n';
        break;
      case 'heading':
        content = '\n<h3>Your Heading</h3>\n';
        break;
      case 'list':
        content = '\n<ul>\n  <li>List item 1</li>\n  <li>List item 2</li>\n  <li>List item 3</li>\n</ul>\n';
        break;
    }
    
    const currentContent = post.content[currentLanguage];
    updateLocalizedField('content', currentContent + content);
  };

  const handleSave = () => {
    // Save to localStorage
    saveBlogPost(post);
    // Call the callback
    onSave(post);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Blog Editor</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
            <Eye className="w-4 h-4 mr-2" />
            {showPreview ? 'Edit' : 'Preview'}
          </Button>
          <Button onClick={handleSave} className="btn-nexus">
            <Save className="w-4 h-4 mr-2" />
            Save Post
          </Button>
        </div>
      </div>

      <Tabs value={currentLanguage} onValueChange={(value) => setCurrentLanguage(value as any)}>
        <TabsList className="grid w-full grid-cols-4">
          {languages.map(lang => (
            <TabsTrigger key={lang.code} value={lang.code} className="flex items-center gap-2">
              <span>{lang.flag}</span>
              {lang.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {languages.map(lang => (
          <TabsContent key={lang.code} value={lang.code} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Basic Info */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Basic Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Title</label>
                      <Input
                        value={post.title[lang.code]}
                        onChange={(e) => updateLocalizedField('title', e.target.value)}
                        placeholder="Enter post title..."
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Category</label>
                      <Select
                        value={post.category[lang.code]}
                        onValueChange={(value) => updateLocalizedField('category', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(cat => (
                            <SelectItem key={cat.en} value={cat[lang.code as keyof typeof cat]}>
                              {cat[lang.code as keyof typeof cat]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Author</label>
                      <Input
                        value={post.author[lang.code]}
                        onChange={(e) => updateLocalizedField('author', e.target.value)}
                        placeholder="Enter author name..."
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Read Time</label>
                      <Input
                        value={post.readTime[lang.code]}
                        onChange={(e) => updateLocalizedField('readTime', e.target.value)}
                        placeholder="e.g., 15 min read"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Hash className="w-5 h-5" />
                      Tags
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        placeholder="Add new tag..."
                        onKeyPress={(e) => e.key === 'Enter' && addTag()}
                      />
                      <Button onClick={addTag} size="sm">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                          {tag}
                          <button
                            onClick={() => removeTag(tag)}
                            className="ml-1 hover:text-red-500"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Image className="w-5 h-5" />
                      Media
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Image URL</label>
                      <Input
                        value={post.imageUrl}
                        onChange={(e) => updateField('imageUrl', e.target.value)}
                        placeholder="Enter image URL..."
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Video URL (YouTube)</label>
                      <Input
                        value={post.videoUrl}
                        onChange={(e) => updateField('videoUrl', e.target.value)}
                        placeholder="Enter YouTube video URL..."
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Content */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Content
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2 flex-wrap">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => insertContent('heading')}
                        className="flex items-center gap-1"
                      >
                        <FileText className="w-4 h-4" />
                        Heading
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => insertContent('list')}
                        className="flex items-center gap-1"
                      >
                        <FileText className="w-4 h-4" />
                        List
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => insertContent('image')}
                        className="flex items-center gap-1"
                      >
                        <Image className="w-4 h-4" />
                        Image
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => insertContent('video')}
                        className="flex items-center gap-1"
                      >
                        <Video className="w-4 h-4" />
                        Video
                      </Button>
                    </div>
                    
                    <Textarea
                      value={post.content[lang.code]}
                      onChange={(e) => updateLocalizedField('content', e.target.value)}
                      placeholder="Write your content here... (HTML supported)"
                      className="min-h-[400px] font-mono text-sm"
                    />
                    
                    <div className="text-xs text-muted-foreground">
                      <p>💡 HTML is supported. You can use tags like:</p>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>&lt;h2&gt;, &lt;h3&gt;, &lt;h4&gt; for headings</li>
                        <li>&lt;p&gt; for paragraphs</li>
                        <li>&lt;ul&gt;, &lt;ol&gt;, &lt;li&gt; for lists</li>
                        <li>&lt;img&gt; for images</li>
                        <li>&lt;iframe&gt; for videos</li>
                        <li>&lt;strong&gt;, &lt;em&gt; for formatting</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Preview */}
      {showPreview && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none">
              <h1>{post.title[currentLanguage]}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span>By {post.author[currentLanguage]}</span>
                <span>•</span>
                <span>{post.readTime[currentLanguage]}</span>
                <span>•</span>
                <span>{post.createdAt}</span>
              </div>
              {post.imageUrl && (
                <img src={post.imageUrl} alt="Preview" className="w-full max-w-2xl mb-4 rounded-lg" />
              )}
              <div dangerouslySetInnerHTML={{ __html: post.content[currentLanguage] }} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BlogEditor;
