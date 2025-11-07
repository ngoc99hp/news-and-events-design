import { Save, X, Eye, Upload, Tag, Image as ImageIcon, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';

interface AdminArticleEditPageProps {
  onNavigate: (page: string) => void;
}

export function AdminArticleEditPage({ onNavigate }: AdminArticleEditPageProps) {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [featured, setFeatured] = useState(false);

  const availableTags = ['AI', 'Blockchain', 'Fintech', 'E-commerce', 'SaaS', 'Mobile App', 'Marketing', 'Design'];

  const handleAddTag = (tag: string) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleRemoveTag = (tag: string) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => onNavigate('admin-articles')}
            className="text-gray-600"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Quay lại
          </Button>
          <div>
            <h1 className="text-gray-900 mb-1">Tạo bài viết mới</h1>
            <p className="text-sm text-gray-600">
              Điền thông tin để tạo bài viết mới
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Xem trước
          </Button>
          <Button variant="outline">
            Lưu nháp
          </Button>
          <Button className="bg-[#0066FF] hover:bg-[#0052CC]">
            <Save className="h-4 w-4 mr-2" />
            Xuất bản
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-gray-900 mb-6">Thông tin cơ bản</h2>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Tiêu đề *</Label>
                <Input
                  id="title"
                  placeholder="Nhập tiêu đề bài viết"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'));
                  }}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="slug">Slug (URL)</Label>
                <Input
                  id="slug"
                  placeholder="bai-viet-url-slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="mt-2"
                />
                <p className="text-xs text-gray-500 mt-1">
                  URL: /articles/{slug || 'slug'}
                </p>
              </div>

              <div>
                <Label htmlFor="excerpt">Mô tả ngắn</Label>
                <Textarea
                  id="excerpt"
                  placeholder="Mô tả ngắn gọn về bài viết (hiển thị trong card)"
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  rows={3}
                  className="mt-2"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {excerpt.length} / 200 ký tự
                </p>
              </div>
            </div>
          </div>

          {/* Content Editor */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-gray-900 mb-6">Nội dung</h2>
            
            <div className="space-y-4">
              <div className="flex gap-2 mb-4 pb-4 border-b border-gray-200">
                <Button size="sm" variant="outline">
                  <strong>B</strong>
                </Button>
                <Button size="sm" variant="outline">
                  <em>I</em>
                </Button>
                <Button size="sm" variant="outline">
                  <u>U</u>
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button size="sm" variant="outline">H1</Button>
                <Button size="sm" variant="outline">H2</Button>
                <Button size="sm" variant="outline">H3</Button>
                <Separator orientation="vertical" className="h-6" />
                <Button size="sm" variant="outline">
                  <ImageIcon className="h-4 w-4" />
                </Button>
              </div>

              <Textarea
                placeholder="Viết nội dung bài viết ở đây..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={20}
                className="font-mono text-sm"
              />
              
              <p className="text-xs text-gray-500">
                Hỗ trợ Markdown. {content.length} ký tự
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Featured Image */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-gray-900 mb-4">Ảnh đại diện</h3>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0066FF] transition-colors cursor-pointer">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">
                Kéo thả ảnh hoặc click để chọn
              </p>
              <p className="text-xs text-gray-500">
                PNG, JPG, GIF (max 5MB)
              </p>
            </div>
          </div>

          {/* Category & Status */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-gray-900 mb-4">Danh mục & Trạng thái</h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="category">Danh mục *</Label>
                <Select defaultValue="">
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Chọn danh mục" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="startup">Khởi nghiệp</SelectItem>
                    <SelectItem value="tech">Công nghệ</SelectItem>
                    <SelectItem value="business">Kinh doanh</SelectItem>
                    <SelectItem value="investment">Đầu tư</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="status">Trạng thái</Label>
                <Select defaultValue="draft">
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="author">Tác giả</Label>
                <Input
                  id="author"
                  placeholder="Tên tác giả"
                  className="mt-2"
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <Label htmlFor="featured" className="cursor-pointer">
                  Bài viết nổi bật
                </Label>
                <Switch
                  id="featured"
                  checked={featured}
                  onCheckedChange={setFeatured}
                />
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-gray-900 mb-4">Tags</h3>
            
            {selectedTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedTags.map((tag) => (
                  <Badge
                    key={tag}
                    className="bg-[#0066FF] hover:bg-[#0052CC] cursor-pointer"
                    onClick={() => handleRemoveTag(tag)}
                  >
                    {tag}
                    <X className="h-3 w-3 ml-1" />
                  </Badge>
                ))}
              </div>
            )}

            <div className="space-y-3">
              <Label>Chọn tags</Label>
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="cursor-pointer hover:bg-[#0066FF] hover:text-white hover:border-[#0066FF] transition-colors"
                    onClick={() => handleAddTag(tag)}
                  >
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* SEO */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-gray-900 mb-4">SEO</h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="meta-title">Meta Title</Label>
                <Input
                  id="meta-title"
                  placeholder="SEO title"
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="meta-desc">Meta Description</Label>
                <Textarea
                  id="meta-desc"
                  placeholder="SEO description"
                  rows={3}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="keywords">Keywords</Label>
                <Input
                  id="keywords"
                  placeholder="keyword1, keyword2, keyword3"
                  className="mt-2"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
