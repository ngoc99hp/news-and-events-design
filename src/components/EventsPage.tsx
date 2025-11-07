import { Search, Filter, Calendar as CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Input } from './ui/input';
import { EventCard } from './EventCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface EventsPageProps {
  onNavigate: (page: string, id?: string) => void;
}

export function EventsPage({ onNavigate }: EventsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const events = [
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
    {
      id: '4',
      title: 'Pitch Competition: Startup Idol Season 3',
      description: 'Cuộc thi pitch dành cho các startup giai đoạn đầu với giải thưởng lên đến 500 triệu đồng.',
      image: 'https://images.unsplash.com/photo-1563807893646-b6598a2b6fdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVzZW50YXRpb24lMjBzcGVha2VyJTIwc3RhZ2V8ZW58MXx8fHwxNzYyNTA0MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '30/11/2025',
      time: '09:00 - 12:00',
      location: 'Văn phòng Innovation Center',
      type: 'hybrid' as const,
      status: 'upcoming' as const,
      attendees: 215,
    },
    {
      id: '5',
      title: 'Webinar: Fundraising Strategies 2025',
      description: 'Chia sẻ kinh nghiệm và chiến lược gọi vốn hiệu quả từ các founder thành công.',
      image: 'https://images.unsplash.com/photo-1590098563837-5e7669b27e55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwaW5ub3ZhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYyNDQzMzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '10/10/2025',
      time: '19:00 - 20:30',
      location: 'Google Meet',
      type: 'online' as const,
      status: 'ended' as const,
      attendees: 543,
    },
    {
      id: '6',
      title: 'Demo Day: Fall 2025',
      description: 'Ngày giới thiệu sản phẩm của các startup tham gia chương trình ươm tạo.',
      image: 'https://images.unsplash.com/photo-1518107616985-bd48230d3b20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwbWVldGluZyUyMHRlYW18ZW58MXx8fHwxNzYyNTA0MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '25/09/2025',
      time: '13:00 - 17:00',
      location: 'Innovation Center HQ',
      type: 'hybrid' as const,
      status: 'ended' as const,
      attendees: 412,
    },
  ];

  const upcomingEvents = events.filter((e) => e.status === 'upcoming');
  const pastEvents = events.filter((e) => e.status === 'ended');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#FF6600] to-[#E55A00] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white mb-3">Sự kiện & Hoạt động</h1>
          <p className="text-orange-100">
            Tham gia các sự kiện để kết nối, học hỏi và phát triển cùng cộng đồng khởi nghiệp
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Tìm kiếm sự kiện..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select defaultValue="all">
              <SelectTrigger>
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Loại sự kiện" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="online">Trực tuyến</SelectItem>
                <SelectItem value="offline">Trực tiếp</SelectItem>
                <SelectItem value="hybrid">Hybrid</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger>
                <CalendarIcon className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Thời gian" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="thisweek">Tuần này</SelectItem>
                <SelectItem value="thismonth">Tháng này</SelectItem>
                <SelectItem value="nextmonth">Tháng sau</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="upcoming" className="mb-8">
          <TabsList className="mb-6">
            <TabsTrigger value="upcoming">
              Sắp diễn ra ({upcomingEvents.length})
            </TabsTrigger>
            <TabsTrigger value="past">
              Đã kết thúc ({pastEvents.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <EventCard
                  key={event.id}
                  {...event}
                  onClick={() => onNavigate('event-detail', event.id)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="past">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map((event) => (
                <EventCard
                  key={event.id}
                  {...event}
                  onClick={() => onNavigate('event-detail', event.id)}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
