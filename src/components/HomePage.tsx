import { ArrowRight, TrendingUp, Users, Calendar as CalendarIcon, Bell } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ArticleCard } from './ArticleCard';
import { EventCard } from './EventCard';
import { Badge } from './ui/badge';

interface HomePageProps {
  onNavigate: (page: string, id?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredArticle = {
    id: '1',
    title: 'Khởi nghiệp trong kỷ nguyên số: Cơ hội và thách thức',
    excerpt: 'Những xu hướng công nghệ mới đang tạo ra cơ hội lớn cho các startup Việt Nam. Tìm hiểu cách các doanh nghiệp có thể tận dụng công nghệ để phát triển bền vững.',
    image: 'https://images.unsplash.com/photo-1590098563837-5e7669b27e55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwaW5ub3ZhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYyNDQzMzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Khởi nghiệp',
    date: '05/11/2025',
    author: 'Nguyễn Văn A',
  };

  const recentArticles = [
    {
      id: '2',
      title: 'AI và Machine Learning: Công nghệ định hình tương lai',
      excerpt: 'Trí tuệ nhân tạo đang thay đổi cách chúng ta làm việc và sống. Khám phá những ứng dụng thực tế của AI trong kinh doanh.',
      image: 'https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGRpZ2l0YWx8ZW58MXx8fHwxNzYyNDYwODgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Công nghệ',
      date: '04/11/2025',
      author: 'Trần Thị B',
    },
    {
      id: '3',
      title: 'Xây dựng văn hóa doanh nghiệp trong startup',
      excerpt: 'Văn hóa doanh nghiệp là nền tảng quan trọng giúp startup thu hút và giữ chân nhân tài. Cùng tìm hiểu các bước xây dựng văn hóa hiệu quả.',
      image: 'https://images.unsplash.com/photo-1518107616985-bd48230d3b20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwbWVldGluZyUyMHRlYW18ZW58MXx8fHwxNzYyNTA0MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Kinh doanh',
      date: '03/11/2025',
      author: 'Lê Văn C',
    },
    {
      id: '4',
      title: 'Fundraising 101: Hướng dẫn gọi vốn cho startup',
      excerpt: 'Gọi vốn là một trong những thách thức lớn nhất của mọi startup. Khám phá các chiến lược và mẹo để thuyết phục nhà đầu tư.',
      image: 'https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBjb3dvcmtpbmd8ZW58MXx8fHwxNzYyNDMwMTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Đầu tư',
      date: '02/11/2025',
      author: 'Phạm Thị D',
    },
  ];

  const upcomingEvents = [
    {
      id: '1',
      title: 'Innovation Summit 2025',
      description: 'Hội nghị thường niên về đổi mới sáng tạo và khởi nghiệp với sự tham gia của hàng trăm startup và nhà đầu tư.',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbmZlcmVuY2UlMjBldmVudHxlbnwxfHx8fDE3NjI0NDI3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '15/11/2025',
      time: '08:00 - 17:00',
      location: 'Trung tâm Hội nghị Quốc gia, Hà Nội',
      type: 'offline' as const,
      status: 'upcoming' as const,
      attendees: 347,
    },
    {
      id: '2',
      title: 'Workshop: Design Thinking cho Startup',
      description: 'Học cách áp dụng phương pháp Design Thinking để giải quyết vấn đề và phát triển sản phẩm.',
      image: 'https://images.unsplash.com/photo-1588912914049-d2664f76a947?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHN0dWRlbnRzJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzYyNTA0MDcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '20/11/2025',
      time: '14:00 - 17:00',
      location: 'Zoom Meeting',
      type: 'online' as const,
      status: 'upcoming' as const,
      attendees: 128,
    },
    {
      id: '3',
      title: 'Networking Night: Kết nối Founder',
      description: 'Buổi gặp gỡ networking dành cho các founder và nhà đầu tư trong cộng đồng startup.',
      image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JraW5nJTIwZXZlbnQlMjBwZW9wbGV8ZW58MXx8fHwxNzYyNDU5NDA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '25/11/2025',
      time: '18:00 - 21:00',
      location: 'Innovation Hub, TP.HCM',
      type: 'offline' as const,
      status: 'upcoming' as const,
      attendees: 89,
    },
  ];

  const categories = [
    { icon: TrendingUp, name: 'Khởi nghiệp', count: 45, color: 'bg-blue-100 text-blue-600' },
    { icon: Users, name: 'Đầu tư', count: 32, color: 'bg-green-100 text-green-600' },
    { icon: CalendarIcon, name: 'Sự kiện', count: 28, color: 'bg-purple-100 text-purple-600' },
    { icon: Bell, name: 'Công nghệ', count: 51, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0066FF] to-[#0052CC] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-[#FF6600] hover:bg-[#E55A00] mb-4">
                Bài viết nổi bật
              </Badge>
              <h1 className="text-white mb-4">
                {featuredArticle.title}
              </h1>
              <p className="text-blue-100 mb-6">
                {featuredArticle.excerpt}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => onNavigate('article-detail', featuredArticle.id)}
                  className="bg-white text-[#0066FF] hover:bg-gray-100"
                >
                  Đọc ngay
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  onClick={() => onNavigate('articles')}
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  Xem tất cả tin tức
                </Button>
              </div>
            </div>
            <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.name}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-gray-900 mb-1">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} bài viết</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-gray-900 mb-2">Tin tức mới nhất</h2>
            <p className="text-gray-600">Cập nhật những thông tin mới nhất về khởi nghiệp và đổi mới sáng tạo</p>
          </div>
          <Button
            onClick={() => onNavigate('articles')}
            variant="outline"
            className="hidden md:flex border-[#0066FF] text-[#0066FF] hover:bg-[#0066FF] hover:text-white"
          >
            Xem tất cả
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentArticles.map((article) => (
            <ArticleCard
              key={article.id}
              {...article}
              onClick={() => onNavigate('article-detail', article.id)}
            />
          ))}
        </div>
        <div className="mt-6 md:hidden">
          <Button
            onClick={() => onNavigate('articles')}
            variant="outline"
            className="w-full border-[#0066FF] text-[#0066FF]"
          >
            Xem tất cả tin tức
          </Button>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-gray-900 mb-2">Sự kiện sắp diễn ra</h2>
              <p className="text-gray-600">Tham gia các sự kiện để kết nối và học hỏi từ cộng đồng</p>
            </div>
            <Button
              onClick={() => onNavigate('events')}
              variant="outline"
              className="hidden md:flex border-[#FF6600] text-[#FF6600] hover:bg-[#FF6600] hover:text-white"
            >
              Xem tất cả
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard
                key={event.id}
                {...event}
                onClick={() => onNavigate('event-detail', event.id)}
              />
            ))}
          </div>
          <div className="mt-6 md:hidden">
            <Button
              onClick={() => onNavigate('events')}
              variant="outline"
              className="w-full border-[#FF6600] text-[#FF6600]"
            >
              Xem tất cả sự kiện
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-br from-[#0066FF] to-[#0052CC] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-4">Đăng ký nhận bản tin</h2>
          <p className="text-blue-100 mb-8">
            Nhận tin tức mới nhất về khởi nghiệp, đổi mới sáng tạo và các sự kiện sắp tới
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <Input
              type="email"
              placeholder="Nhập email của bạn"
              className="bg-white text-gray-900 border-0"
            />
            <Button className="bg-[#FF6600] hover:bg-[#E55A00] whitespace-nowrap">
              Đăng ký ngay
            </Button>
          </div>
          <p className="text-sm text-blue-200 mt-4">
            Chúng tôi tôn trọng quyền riêng tư của bạn. Hủy đăng ký bất cứ lúc nào.
          </p>
        </div>
      </section>
    </div>
  );
}
