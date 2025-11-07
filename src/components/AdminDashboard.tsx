import { FileText, Calendar, Users, Eye, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Badge } from './ui/badge';

export function AdminDashboard() {
  const stats = [
    {
      title: 'Tổng bài viết',
      value: '156',
      change: '+12%',
      trend: 'up',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Sự kiện',
      value: '24',
      change: '+8%',
      trend: 'up',
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Lượt xem',
      value: '45.2K',
      change: '+23%',
      trend: 'up',
      icon: Eye,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Đăng ký newsletter',
      value: '1,234',
      change: '+5%',
      trend: 'up',
      icon: Users,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  const recentArticles = [
    {
      id: 1,
      title: 'Khởi nghiệp trong kỷ nguyên số',
      author: 'Nguyễn Văn A',
      status: 'published',
      views: 1234,
      date: '05/11/2025',
    },
    {
      id: 2,
      title: 'AI và Machine Learning',
      author: 'Trần Thị B',
      status: 'published',
      views: 987,
      date: '04/11/2025',
    },
    {
      id: 3,
      title: 'Xây dựng văn hóa doanh nghiệp',
      author: 'Lê Văn C',
      status: 'draft',
      views: 0,
      date: '03/11/2025',
    },
    {
      id: 4,
      title: 'Fundraising 101',
      author: 'Phạm Thị D',
      status: 'published',
      views: 756,
      date: '02/11/2025',
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Innovation Summit 2025',
      date: '15/11/2025',
      registrations: 347,
      status: 'upcoming',
    },
    {
      id: 2,
      title: 'Workshop: Design Thinking',
      date: '20/11/2025',
      registrations: 128,
      status: 'upcoming',
    },
    {
      id: 3,
      title: 'Networking Night',
      date: '25/11/2025',
      registrations: 89,
      status: 'upcoming',
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">
          Tổng quan hoạt động của Innovation Center
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className={`flex items-center text-sm ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.trend === 'up' ? (
                      <ArrowUp className="h-4 w-4 mr-1" />
                    ) : (
                      <ArrowDown className="h-4 w-4 mr-1" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="text-2xl text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.title}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Articles */}
        <Card>
          <CardHeader>
            <CardTitle>Bài viết gần đây</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tiêu đề</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead className="text-right">Lượt xem</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentArticles.map((article) => (
                  <TableRow key={article.id}>
                    <TableCell>
                      <div>
                        <p className="text-sm text-gray-900 mb-1">
                          {article.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {article.author} • {article.date}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={article.status === 'published' ? 'default' : 'secondary'}
                        className={article.status === 'published' ? 'bg-green-100 text-green-700 border-green-200' : ''}
                      >
                        {article.status === 'published' ? 'Published' : 'Draft'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-sm text-gray-600">
                      {article.views.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle>Sự kiện sắp tới</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-start justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 mb-1">
                      {event.title}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {event.date}
                      </span>
                      <span className="flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        {event.registrations} đăng ký
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#0066FF] hover:bg-[#0052CC]">
                    {event.status === 'upcoming' ? 'Sắp tới' : 'Đang diễn ra'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Xu hướng truy cập</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Chart placeholder - Sử dụng Recharts</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
