import { Calendar, User, Tag, Share2, Facebook, Twitter, Linkedin, Mail, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Separator } from './ui/separator';

interface ArticleDetailPageProps {
  onNavigate: (page: string, id?: string) => void;
}

export function ArticleDetailPage({ onNavigate }: ArticleDetailPageProps) {
  const article = {
    title: 'Khởi nghiệp trong kỷ nguyên số: Cơ hội và thách thức',
    image: 'https://images.unsplash.com/photo-1590098563837-5e7669b27e55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwaW5ub3ZhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYyNDQzMzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Khởi nghiệp',
    date: '05/11/2025',
    author: 'Nguyễn Văn A',
    readTime: '8 phút đọc',
    tags: ['Khởi nghiệp', 'Công nghệ', 'Chuyển đổi số', 'Innovation'],
  };

  const relatedArticles = [
    {
      id: '2',
      title: 'AI và Machine Learning: Công nghệ định hình tương lai',
      image: 'https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGRpZ2l0YWx8ZW58MXx8fHwxNzYyNDYwODgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '04/11/2025',
    },
    {
      id: '3',
      title: 'Xây dựng văn hóa doanh nghiệp trong startup',
      image: 'https://images.unsplash.com/photo-1518107616985-bd48230d3b20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwbWVldGluZyUyMHRlYW18ZW58MXx8fHwxNzYyNTA0MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '03/11/2025',
    },
    {
      id: '4',
      title: 'Fundraising 101: Hướng dẫn gọi vốn cho startup',
      image: 'https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBjb3dvcmtpbmd8ZW58MXx8fHwxNzYyNDMwMTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '02/11/2025',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            variant="ghost"
            onClick={() => onNavigate('articles')}
            className="text-gray-600 hover:text-[#0066FF]"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Quay lại danh sách
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <article className="bg-white rounded-xl shadow-sm overflow-hidden">
              {/* Article Header */}
              <div className="p-6 md:p-8">
                <Badge className="bg-[#0066FF] hover:bg-[#0052CC] mb-4">
                  {article.category}
                </Badge>
                <h1 className="text-gray-900 mb-4">
                  {article.title}
                </h1>
                
                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-2 text-[#0066FF]" />
                    {article.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-[#0066FF]" />
                    {article.date}
                  </div>
                  <div className="text-gray-500">
                    {article.readTime}
                  </div>
                </div>

                {/* Featured Image */}
                <div className="relative h-96 rounded-lg overflow-hidden mb-8">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Article Content */}
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Trong bối cảnh công nghệ phát triển nhanh chóng, khởi nghiệp trong kỷ nguyên số đang mở ra nhiều cơ hội chưa từng có cho các doanh nghiệp mới. Tuy nhiên, cùng với đó là những thách thức mà các founder cần phải đối mặt và vượt qua.
                  </p>

                  <h2 className="text-gray-900 mt-8 mb-4">Cơ hội từ chuyển đổi số</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Chuyển đổi số đang tạo ra một làn sóng mới của đổi mới sáng tạo. Các công nghệ như AI, Machine Learning, Blockchain, và IoT đang trở nên dễ tiếp cận hơn bao giờ hết. Điều này cho phép các startup với nguồn lực hạn chế có thể xây dựng những sản phẩm và dịch vụ đột phá.
                  </p>

                  <h2 className="text-gray-900 mt-8 mb-4">Thách thức cần vượt qua</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Bên cạnh cơ hội, các startup cũng phải đối mặt với nhiều thách thức. Cạnh tranh ngày càng gay gắt, tốc độ thay đổi công nghệ nhanh chóng, và nhu cầu về nguồn nhân lực chất lượng cao là những vấn đề mà mọi founder cần cân nhắc kỹ lưỡng.
                  </p>

                  <h2 className="text-gray-900 mt-8 mb-4">Chiến lược thành công</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Để thành công trong kỷ nguyên số, các startup cần tập trung vào việc xây dựng sản phẩm giải quyết vấn đề thực sự của khách hàng, đồng thời không ngừng học hỏi và thích nghi với sự thay đổi. Việc xây dựng một đội ngũ mạnh và văn hóa doanh nghiệp tích cực cũng là yếu tố quan trọng quyết định sự bền vững của startup.
                  </p>

                  <h2 className="text-gray-900 mt-8 mb-4">Kết luận</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Khởi nghiệp trong kỷ nguyên số vừa là thách thức vừa là cơ hội. Với tư duy đúng đắn, chiến lược rõ ràng và sự kiên trì, các founder có thể biến ý tưởng của mình thành hiện thực và tạo ra giá trị thực sự cho xã hội.
                  </p>
                </div>

                <Separator className="my-8" />

                {/* Tags */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Tags:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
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

                {/* Share */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Share2 className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Chia sẻ bài viết:</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600">
                      <Facebook className="h-4 w-4 mr-2" />
                      Facebook
                    </Button>
                    <Button size="sm" variant="outline" className="hover:bg-sky-50 hover:text-sky-600 hover:border-sky-600">
                      <Twitter className="h-4 w-4 mr-2" />
                      Twitter
                    </Button>
                    <Button size="sm" variant="outline" className="hover:bg-blue-50 hover:text-blue-700 hover:border-blue-700">
                      <Linkedin className="h-4 w-4 mr-2" />
                      LinkedIn
                    </Button>
                    <Button size="sm" variant="outline" className="hover:bg-gray-100">
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Newsletter */}
            <div className="bg-gradient-to-br from-[#0066FF] to-[#0052CC] rounded-xl p-6 text-white">
              <h3 className="text-white mb-3">Đăng ký nhận bản tin</h3>
              <p className="text-blue-100 text-sm mb-4">
                Nhận tin tức mới nhất về khởi nghiệp và đổi mới sáng tạo
              </p>
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder="Email của bạn"
                  className="bg-white text-gray-900 border-0"
                />
                <Button className="w-full bg-[#FF6600] hover:bg-[#E55A00]">
                  Đăng ký
                </Button>
              </div>
            </div>

            {/* Related Articles */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-gray-900 mb-4">Bài viết liên quan</h3>
              <div className="space-y-4">
                {relatedArticles.map((related) => (
                  <div
                    key={related.id}
                    onClick={() => onNavigate('article-detail', related.id)}
                    className="group cursor-pointer"
                  >
                    <div className="flex gap-3">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={related.image}
                          alt={related.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm text-gray-900 line-clamp-2 group-hover:text-[#0066FF] transition-colors mb-1">
                          {related.title}
                        </h4>
                        <p className="text-xs text-gray-500">{related.date}</p>
                      </div>
                    </div>
                    {related.id !== relatedArticles[relatedArticles.length - 1].id && (
                      <Separator className="mt-4" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-gray-900 mb-4">Chủ đề phổ biến</h3>
              <div className="flex flex-wrap gap-2">
                {['AI', 'Blockchain', 'Fintech', 'E-commerce', 'SaaS', 'Mobile App', 'Marketing', 'Design'].map((tag) => (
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
        </div>
      </div>
    </div>
  );
}
