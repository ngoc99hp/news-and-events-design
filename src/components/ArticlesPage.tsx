import { Search, Filter } from 'lucide-react';
import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ArticleCard } from './ArticleCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Badge } from './ui/badge';

interface ArticlesPageProps {
  onNavigate: (page: string, id?: string) => void;
}

export function ArticlesPage({ onNavigate }: ArticlesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const articles = [
    {
      id: '1',
      title: 'Khởi nghiệp trong kỷ nguyên số: Cơ hội và thách thức',
      excerpt: 'Những xu hướng công nghệ mới đang tạo ra cơ hội lớn cho các startup Việt Nam.',
      image: 'https://images.unsplash.com/photo-1590098563837-5e7669b27e55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwaW5ub3ZhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYyNDQzMzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Khởi nghiệp',
      date: '05/11/2025',
      author: 'Nguyễn Văn A',
    },
    {
      id: '2',
      title: 'AI và Machine Learning: Công nghệ định hình tương lai',
      excerpt: 'Trí tuệ nhân tạo đang thay đổi cách chúng ta làm việc và sống.',
      image: 'https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGRpZ2l0YWx8ZW58MXx8fHwxNzYyNDYwODgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Công nghệ',
      date: '04/11/2025',
      author: 'Trần Thị B',
    },
    {
      id: '3',
      title: 'Xây dựng văn hóa doanh nghiệp trong startup',
      excerpt: 'Văn hóa doanh nghiệp là nền tảng quan trọng giúp startup thu hút và giữ chân nhân tài.',
      image: 'https://images.unsplash.com/photo-1518107616985-bd48230d3b20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwbWVldGluZyUyMHRlYW18ZW58MXx8fHwxNzYyNTA0MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Kinh doanh',
      date: '03/11/2025',
      author: 'Lê Văn C',
    },
    {
      id: '4',
      title: 'Fundraising 101: Hướng dẫn gọi vốn cho startup',
      excerpt: 'Gọi vốn là một trong những thách thức lớn nhất của mọi startup.',
      image: 'https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBjb3dvcmtpbmd8ZW58MXx8fHwxNzYyNDMwMTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Đầu tư',
      date: '02/11/2025',
      author: 'Phạm Thị D',
    },
    {
      id: '5',
      title: 'Product-Market Fit: Chìa khóa thành công của startup',
      excerpt: 'Tìm được sự phù hợp giữa sản phẩm và thị trường là bước quan trọng nhất.',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbmZlcmVuY2UlMjBldmVudHxlbnwxfHx8fDE3NjI0NDI3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Khởi nghiệp',
      date: '01/11/2025',
      author: 'Hoàng Văn E',
    },
    {
      id: '6',
      title: 'Marketing chiến lược cho startup với ngân sách hạn chế',
      excerpt: 'Các chiến lược marketing hiệu quả không cần phải tốn kém.',
      image: 'https://images.unsplash.com/photo-1588912914049-d2664f76a947?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHN0dWRlbnRzJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzYyNTA0MDcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Marketing',
      date: '31/10/2025',
      author: 'Võ Thị F',
    },
  ];

  const categories = ['all', 'Khởi nghiệp', 'Công nghệ', 'Kinh doanh', 'Đầu tư', 'Marketing'];

  const popularTags = ['AI', 'Blockchain', 'Fintech', 'E-commerce', 'SaaS', 'Mobile App'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0066FF] to-[#0052CC] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white mb-3">Tin tức & Bài viết</h1>
          <p className="text-blue-100">
            Khám phá những bài viết mới nhất về khởi nghiệp, công nghệ và đổi mới sáng tạo
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Tìm kiếm bài viết..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Chọn danh mục" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === 'all' ? 'Tất cả danh mục' : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Popular Tags */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-3">Chủ đề phổ biến:</p>
            <div className="flex flex-wrap gap-2">
              {popularTags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="cursor-pointer hover:bg-[#0066FF] hover:text-white hover:border-[#0066FF] transition-colors"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Hiển thị <span className="text-gray-900">{articles.length}</span> bài viết
          </p>
          <Select defaultValue="latest">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="latest">Mới nhất</SelectItem>
              <SelectItem value="oldest">Cũ nhất</SelectItem>
              <SelectItem value="popular">Phổ biến nhất</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              {...article}
              onClick={() => onNavigate('article-detail', article.id)}
            />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-2">
          <Button variant="outline" disabled>
            Trước
          </Button>
          <Button className="bg-[#0066FF] hover:bg-[#0052CC]">1</Button>
          <Button variant="outline">2</Button>
          <Button variant="outline">3</Button>
          <Button variant="outline">Sau</Button>
        </div>
      </div>
    </div>
  );
}
