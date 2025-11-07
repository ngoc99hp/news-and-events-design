import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface AdminArticlesPageProps {
  onNavigate: (page: string, id?: string) => void;
}

export function AdminArticlesPage({ onNavigate }: AdminArticlesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const articles = [
    {
      id: '1',
      thumbnail: 'https://images.unsplash.com/photo-1590098563837-5e7669b27e55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwaW5ub3ZhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYyNDQzMzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Khởi nghiệp trong kỷ nguyên số: Cơ hội và thách thức',
      author: 'Nguyễn Văn A',
      category: 'Khởi nghiệp',
      status: 'published',
      views: 1234,
      date: '05/11/2025',
    },
    {
      id: '2',
      thumbnail: 'https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGRpZ2l0YWx8ZW58MXx8fHwxNzYyNDYwODgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'AI và Machine Learning: Công nghệ định hình tương lai',
      author: 'Trần Thị B',
      category: 'Công nghệ',
      status: 'published',
      views: 987,
      date: '04/11/2025',
    },
    {
      id: '3',
      thumbnail: 'https://images.unsplash.com/photo-1518107616985-bd48230d3b20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwbWVldGluZyUyMHRlYW18ZW58MXx8fHwxNzYyNTA0MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Xây dựng văn hóa doanh nghiệp trong startup',
      author: 'Lê Văn C',
      category: 'Kinh doanh',
      status: 'draft',
      views: 0,
      date: '03/11/2025',
    },
    {
      id: '4',
      thumbnail: 'https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBjb3dvcmtpbmd8ZW58MXx8fHwxNzYyNDMwMTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Fundraising 101: Hướng dẫn gọi vốn cho startup',
      author: 'Phạm Thị D',
      category: 'Đầu tư',
      status: 'published',
      views: 756,
      date: '02/11/2025',
    },
    {
      id: '5',
      thumbnail: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbmZlcmVuY2UlMjBldmVudHxlbnwxfHx8fDE3NjI0NDI3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Product-Market Fit: Chìa khóa thành công',
      author: 'Hoàng Văn E',
      category: 'Khởi nghiệp',
      status: 'published',
      views: 542,
      date: '01/11/2025',
    },
    {
      id: '6',
      thumbnail: 'https://images.unsplash.com/photo-1588912914049-d2664f76a947?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHN0dWRlbnRzJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzYyNTA0MDcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Marketing chiến lược cho startup',
      author: 'Võ Thị F',
      category: 'Marketing',
      status: 'scheduled',
      views: 0,
      date: '31/10/2025',
    },
  ];

  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div className="mb-4 md:mb-0">
          <h1 className="text-gray-900 mb-2">Quản lý bài viết</h1>
          <p className="text-gray-600">
            Quản lý tất cả bài viết trên website
          </p>
        </div>
        <Button
          onClick={() => onNavigate('admin-article-edit', 'new')}
          className="bg-[#0066FF] hover:bg-[#0052CC]"
        >
          <Plus className="h-4 w-4 mr-2" />
          Tạo bài viết mới
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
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
          <Select defaultValue="all">
            <SelectTrigger>
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger>
              <SelectValue placeholder="Danh mục" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả danh mục</SelectItem>
              <SelectItem value="startup">Khởi nghiệp</SelectItem>
              <SelectItem value="tech">Công nghệ</SelectItem>
              <SelectItem value="business">Kinh doanh</SelectItem>
              <SelectItem value="investment">Đầu tư</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Ảnh</TableHead>
              <TableHead>Tiêu đề</TableHead>
              <TableHead>Tác giả</TableHead>
              <TableHead>Danh mục</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="text-right">Lượt xem</TableHead>
              <TableHead>Ngày tạo</TableHead>
              <TableHead className="text-right">Hành động</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {articles.map((article) => (
              <TableRow key={article.id}>
                <TableCell>
                  <div className="w-16 h-12 rounded overflow-hidden">
                    <ImageWithFallback
                      src={article.thumbnail}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <p className="text-sm text-gray-900 line-clamp-2 max-w-md">
                    {article.title}
                  </p>
                </TableCell>
                <TableCell>
                  <p className="text-sm text-gray-600">{article.author}</p>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{article.category}</Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={article.status === 'published' ? 'default' : 'secondary'}
                    className={
                      article.status === 'published'
                        ? 'bg-green-100 text-green-700 border-green-200'
                        : article.status === 'scheduled'
                        ? 'bg-blue-100 text-blue-700 border-blue-200'
                        : ''
                    }
                  >
                    {article.status === 'published'
                      ? 'Published'
                      : article.status === 'draft'
                      ? 'Draft'
                      : 'Scheduled'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end text-sm text-gray-600">
                    <Eye className="h-4 w-4 mr-1" />
                    {article.views.toLocaleString()}
                  </div>
                </TableCell>
                <TableCell>
                  <p className="text-sm text-gray-600">{article.date}</p>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onNavigate('admin-article-edit', article.id)}
                      className="hover:bg-blue-50 hover:text-[#0066FF]"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-6">
        <Button variant="outline" disabled>
          Trước
        </Button>
        <Button className="bg-[#0066FF] hover:bg-[#0052CC]">1</Button>
        <Button variant="outline">2</Button>
        <Button variant="outline">3</Button>
        <Button variant="outline">Sau</Button>
      </div>
    </div>
  );
}
