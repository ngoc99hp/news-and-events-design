import { Calendar, Clock, MapPin, Users, ArrowLeft, Globe, Video, Building2, Share2, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback } from './ui/avatar';

interface EventDetailPageProps {
  onNavigate: (page: string, id?: string) => void;
}

export function EventDetailPage({ onNavigate }: EventDetailPageProps) {
  const event = {
    title: 'Innovation Summit 2025',
    description: 'Hội nghị thường niên về đổi mới sáng tạo và khởi nghiệp với sự tham gia của hàng trăm startup và nhà đầu tư hàng đầu Việt Nam.',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbmZlcmVuY2UlMjBldmVudHxlbnwxfHx8fDE3NjI0NDI3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    date: '15/11/2025',
    time: '08:00 - 17:00',
    location: 'Trung tâm Hội nghị Quốc gia, Hà Nội',
    address: '123 Đường Láng, Đống Đa, Hà Nội',
    type: 'offline' as const,
    status: 'upcoming' as const,
    attendees: 347,
    capacity: 500,
  };

  const speakers = [
    {
      name: 'Nguyễn Văn A',
      title: 'CEO, Tech Startup Inc.',
      topic: 'Future of AI in Business',
      avatar: 'NA',
    },
    {
      name: 'Trần Thị B',
      title: 'Founder, Innovation Lab',
      topic: 'Building Sustainable Startups',
      avatar: 'TB',
    },
    {
      name: 'Lê Văn C',
      title: 'Partner, Venture Capital',
      topic: 'Investment Trends 2025',
      avatar: 'LC',
    },
  ];

  const sponsors = [
    { name: 'Tech Corp', level: 'Diamond' },
    { name: 'Innovation Fund', level: 'Platinum' },
    { name: 'Digital Solutions', level: 'Gold' },
  ];

  const agenda = [
    { time: '08:00 - 08:30', title: 'Đăng ký & Networking', type: 'registration' },
    { time: '08:30 - 09:00', title: 'Lễ khai mạc', type: 'ceremony' },
    { time: '09:00 - 10:30', title: 'Keynote: Future of Innovation', type: 'keynote' },
    { time: '10:30 - 10:45', title: 'Coffee Break', type: 'break' },
    { time: '10:45 - 12:00', title: 'Panel Discussion: Scaling Startups', type: 'panel' },
    { time: '12:00 - 13:30', title: 'Lunch & Networking', type: 'break' },
    { time: '13:30 - 15:00', title: 'Workshop Sessions', type: 'workshop' },
    { time: '15:00 - 16:30', title: 'Startup Pitch Competition', type: 'pitch' },
    { time: '16:30 - 17:00', title: 'Closing & Awards', type: 'ceremony' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            variant="ghost"
            onClick={() => onNavigate('events')}
            className="text-gray-600 hover:text-[#FF6600]"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Quay lại danh sách
          </Button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-96">
        <ImageWithFallback
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex gap-2 mb-4">
              <Badge className="bg-green-500 hover:bg-green-600">
                Sắp diễn ra
              </Badge>
              <Badge className="bg-purple-500 hover:bg-purple-600">
                Trực tiếp
              </Badge>
            </div>
            <h1 className="text-white mb-2">{event.title}</h1>
            <p className="text-gray-200 max-w-3xl">
              {event.description}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Event Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-gray-900 mb-6">Thông tin sự kiện</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Calendar className="h-6 w-6 text-[#0066FF]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Ngày diễn ra</p>
                    <p className="text-gray-900">{event.date}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Clock className="h-6 w-6 text-[#FF6600]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Thời gian</p>
                    <p className="text-gray-900">{event.time}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Địa điểm</p>
                    <p className="text-gray-900">{event.location}</p>
                    <p className="text-sm text-gray-500 mt-1">{event.address}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Users className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Số người tham gia</p>
                    <p className="text-gray-900">{event.attendees} / {event.capacity} người</p>
                  </div>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-gray-900 mb-4">Về sự kiện</h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Innovation Summit 2025 là hội nghị thường niên lớn nhất về đổi mới sáng tạo và khởi nghiệp tại Việt Nam. Sự kiện quy tụ hơn 500 doanh nghiệp, startup, nhà đầu tư, và các chuyên gia hàng đầu trong ngành.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Tại đây, bạn sẽ có cơ hội:
                </p>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Học hỏi từ các diễn giả và chuyên gia hàng đầu</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Kết nối với nhà đầu tư và đối tác tiềm năng</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Tham gia workshop và phiên thảo luận chuyên sâu</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Khám phá xu hướng công nghệ và cơ hội kinh doanh mới</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Agenda */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-gray-900 mb-6">Chương trình</h2>
              <div className="space-y-4">
                {agenda.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-32 flex-shrink-0">
                      <p className="text-sm text-[#0066FF]">{item.time}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Speakers */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-gray-900 mb-6">Diễn giả</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {speakers.map((speaker, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-[#0066FF] text-white">
                        {speaker.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-1">{speaker.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{speaker.title}</p>
                      <p className="text-sm text-gray-500 italic">{speaker.topic}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sponsors */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-gray-900 mb-6">Nhà tài trợ</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {sponsors.map((sponsor, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                      <Building2 className="h-8 w-8 text-gray-400" />
                    </div>
                    <p className="text-gray-900 mb-1">{sponsor.name}</p>
                    <Badge variant="outline" className="text-xs">
                      {sponsor.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Registration Card */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Giá vé</p>
                    <p className="text-gray-900">Miễn phí</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700">
                    Còn chỗ
                  </Badge>
                </div>
                
                <Separator className="my-4" />
                
                <div className="space-y-3">
                  <Button className="w-full bg-[#0066FF] hover:bg-[#0052CC]" size="lg">
                    Đăng ký tham gia
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Share2 className="h-4 w-4 mr-2" />
                    Chia sẻ sự kiện
                  </Button>
                </div>

                <Separator className="my-4" />

                <div className="space-y-3 text-sm">
                  <p className="text-gray-600 flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
                    Xác nhận ngay lập tức
                  </p>
                  <p className="text-gray-600 flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
                    Nhận chứng chỉ tham dự
                  </p>
                  <p className="text-gray-600 flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
                    Tài liệu sự kiện miễn phí
                  </p>
                </div>
              </div>

              {/* Location Map */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-gray-900 mb-4">Bản đồ</h3>
                <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Map placeholder</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-3">
                  {event.location}
                </p>
                <p className="text-sm text-gray-500">
                  {event.address}
                </p>
              </div>

              {/* Contact */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-gray-900 mb-4">Liên hệ</h3>
                <div className="space-y-3 text-sm">
                  <p className="text-gray-600">
                    Có câu hỏi về sự kiện?
                  </p>
                  <Button variant="outline" className="w-full">
                    Gửi câu hỏi
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
