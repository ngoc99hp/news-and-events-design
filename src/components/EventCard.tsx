import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  location: string;
  type: 'online' | 'offline' | 'hybrid';
  status: 'upcoming' | 'ongoing' | 'ended';
  attendees: number;
  onClick: () => void;
}

export function EventCard({
  title,
  description,
  image,
  date,
  time,
  location,
  type,
  status,
  attendees,
  onClick,
}: EventCardProps) {
  const statusColors = {
    upcoming: 'bg-green-100 text-green-700 border-green-200',
    ongoing: 'bg-[#FF6600] text-white',
    ended: 'bg-gray-100 text-gray-600 border-gray-200',
  };

  const typeColors = {
    online: 'bg-blue-100 text-blue-700',
    offline: 'bg-purple-100 text-purple-700',
    hybrid: 'bg-orange-100 text-orange-700',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100">
      <div className="relative h-48 overflow-hidden group">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className={statusColors[status]}>
            {status === 'upcoming' ? 'Sắp diễn ra' : status === 'ongoing' ? 'Đang diễn ra' : 'Đã kết thúc'}
          </Badge>
          <Badge className={typeColors[type]}>
            {type === 'online' ? 'Trực tuyến' : type === 'offline' ? 'Trực tiếp' : 'Hybrid'}
          </Badge>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-gray-900 mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2 text-[#0066FF]" />
            <span>{date}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-2 text-[#0066FF]" />
            <span>{time}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-[#0066FF]" />
            <span className="line-clamp-1">{location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Users className="h-4 w-4 mr-2 text-[#0066FF]" />
            <span>{attendees} người đăng ký</span>
          </div>
        </div>

        <Button
          onClick={onClick}
          className="w-full bg-[#0066FF] hover:bg-[#0052CC]"
          disabled={status === 'ended'}
        >
          {status === 'ended' ? 'Đã kết thúc' : 'Xem chi tiết'}
        </Button>
      </div>
    </div>
  );
}
