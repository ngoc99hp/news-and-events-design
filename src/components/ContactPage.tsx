import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

export function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Địa chỉ',
      content: '123 Đường Khởi nghiệp, Quận 1, TP. Hồ Chí Minh',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: Phone,
      title: 'Điện thoại',
      content: '(028) 1234 5678',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@innovationcenter.vn',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      icon: Clock,
      title: 'Giờ làm việc',
      content: 'Thứ 2 - Thứ 6: 8:00 - 18:00',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0066FF] to-[#0052CC] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white mb-4 text-center">Liên hệ với chúng tôi</h1>
          <p className="text-blue-100 text-center max-w-2xl mx-auto">
            Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn. Hãy để lại thông tin hoặc liên hệ trực tiếp với chúng tôi.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info) => {
            const Icon = info.icon;
            return (
              <div
                key={info.title}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 ${info.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`h-6 w-6 ${info.color}`} />
                </div>
                <h3 className="text-gray-900 mb-2">{info.title}</h3>
                <p className="text-sm text-gray-600">{info.content}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-gray-900 mb-2">Gửi tin nhắn</h2>
            <p className="text-gray-600 mb-6">
              Điền thông tin vào form dưới đây, chúng tôi sẽ phản hồi trong vòng 24 giờ.
            </p>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Họ và tên *</Label>
                  <Input
                    id="name"
                    placeholder="Nguyễn Văn A"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@example.com"
                    className="mt-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Số điện thoại</Label>
                  <Input
                    id="phone"
                    placeholder="0901234567"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="subject">Chủ đề</Label>
                  <Input
                    id="subject"
                    placeholder="Tư vấn khởi nghiệp"
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="message">Nội dung *</Label>
                <Textarea
                  id="message"
                  placeholder="Nhập nội dung tin nhắn của bạn..."
                  rows={6}
                  className="mt-2"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#0066FF] hover:bg-[#0052CC]"
                size="lg"
              >
                <Send className="h-4 w-4 mr-2" />
                Gửi tin nhắn
              </Button>

              <p className="text-xs text-gray-500 text-center">
                Bằng cách gửi form này, bạn đồng ý với{' '}
                <a href="#" className="text-[#0066FF] hover:underline">
                  Chính sách bảo mật
                </a>{' '}
                của chúng tôi.
              </p>
            </form>
          </div>

          {/* Map & Additional Info */}
          <div className="space-y-6">
            {/* Map Placeholder */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="aspect-video bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Google Maps Placeholder</p>
                  <p className="text-xs text-gray-400 mt-1">
                    123 Đường Khởi nghiệp, Q.1, TP.HCM
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-gray-900 mb-4">Thông tin thêm</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm text-gray-900 mb-2">Hỗ trợ khẩn cấp</h4>
                  <p className="text-sm text-gray-600">
                    Hotline: <span className="text-[#FF6600]">1900 1234</span>
                  </p>
                </div>
                <div>
                  <h4 className="text-sm text-gray-900 mb-2">Email hỗ trợ</h4>
                  <p className="text-sm text-gray-600">
                    support@innovationcenter.vn
                  </p>
                </div>
                <div>
                  <h4 className="text-sm text-gray-900 mb-2">Đối tác kinh doanh</h4>
                  <p className="text-sm text-gray-600">
                    partnership@innovationcenter.vn
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Link */}
            <div className="bg-gradient-to-br from-[#0066FF] to-[#0052CC] rounded-xl p-6 text-white">
              <h3 className="text-white mb-2">Câu hỏi thường gặp</h3>
              <p className="text-blue-100 text-sm mb-4">
                Tìm câu trả lời nhanh chóng cho các câu hỏi phổ biến
              </p>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Xem FAQ
              </Button>
            </div>
          </div>
        </div>

        {/* Social & Community */}
        <div className="mt-12 bg-white rounded-xl shadow-sm p-8 text-center">
          <h2 className="text-gray-900 mb-3">Tham gia cộng đồng</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Kết nối với chúng tôi trên các nền tảng mạng xã hội để cập nhật tin tức mới nhất
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="outline" size="lg">
              Facebook
            </Button>
            <Button variant="outline" size="lg">
              LinkedIn
            </Button>
            <Button variant="outline" size="lg">
              Twitter
            </Button>
            <Button variant="outline" size="lg">
              Instagram
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
