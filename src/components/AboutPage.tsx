import { Target, Users, Lightbulb, Award, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutPage() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Đổi mới sáng tạo',
      description: 'Khuyến khích tư duy sáng tạo và tiếp cận các giải pháp đột phá.',
    },
    {
      icon: Users,
      title: 'Hợp tác cộng đồng',
      description: 'Xây dựng cộng đồng startup kết nối và hỗ trợ lẫn nhau.',
    },
    {
      icon: Target,
      title: 'Tập trung kết quả',
      description: 'Hướng đến giải pháp thực tế và giá trị bền vững.',
    },
    {
      icon: Award,
      title: 'Xuất sắc',
      description: 'Cam kết chất lượng cao trong mọi hoạt động và dịch vụ.',
    },
  ];

  const achievements = [
    { number: '500+', label: 'Startup được hỗ trợ' },
    { number: '150+', label: 'Sự kiện tổ chức' },
    { number: '50M+', label: 'Vốn đầu tư kêu gọi' },
    { number: '5000+', label: 'Thành viên cộng đồng' },
  ];

  const team = [
    { name: 'Nguyễn Văn A', role: 'Giám đốc', avatar: 'NA' },
    { name: 'Trần Thị B', role: 'Trưởng phòng Đầu tư', avatar: 'TB' },
    { name: 'Lê Văn C', role: 'Trưởng phòng Sự kiện', avatar: 'LC' },
    { name: 'Phạm Thị D', role: 'Trưởng phòng Marketing', avatar: 'PD' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0066FF] to-[#0052CC] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white mb-4 text-center">Về chúng tôi</h1>
          <p className="text-blue-100 text-center max-w-3xl mx-auto">
            Innovation Center - Nơi kết nối ý tưởng và thực thi giấc mơ khởi nghiệp
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-gray-900 mb-4">Sứ mệnh của chúng tôi</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Innovation Center được thành lập với sứ mệnh thúc đẩy văn hóa khởi nghiệp và đổi mới sáng tạo tại Việt Nam. Chúng tôi tin rằng mỗi ý tưởng đều có tiềm năng tạo ra giá trị và thay đổi xã hội.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Thông qua các chương trình ươm tạo, sự kiện kết nối, và nguồn lực hỗ trợ, chúng tôi giúp các startup biến ý tưởng thành hiện thực và phát triển bền vững.
            </p>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBjb3dvcmtpbmd8ZW58MXx8fHwxNzYyNDMwMTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Our workspace"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-gray-900 mb-3 text-center">Giá trị cốt lõi</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Những giá trị định hướng mọi hoạt động và quyết định của chúng tôi
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0066FF] to-[#0052CC] rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-gradient-to-br from-[#0066FF] to-[#0052CC] rounded-2xl p-12 mb-16">
          <h2 className="text-white mb-12 text-center">Thành tựu của chúng tôi</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement) => (
              <div key={achievement.label} className="text-center">
                <div className="text-white mb-2">{achievement.number}</div>
                <p className="text-blue-100 text-sm">{achievement.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What We Offer */}
        <div className="mb-16">
          <h2 className="text-gray-900 mb-3 text-center">Chúng tôi cung cấp</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Các dịch vụ và chương trình hỗ trợ toàn diện cho startup
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Chương trình ươm tạo startup 6 tháng',
              'Kết nối với nhà đầu tư và mentor',
              'Không gian làm việc chung hiện đại',
              'Workshop và training chuyên sâu',
              'Tư vấn pháp lý và tài chính',
              'Networking events hàng tháng',
            ].map((item, index) => (
              <div key={index} className="flex items-start bg-white rounded-lg p-4 shadow-sm">
                <CheckCircle2 className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-gray-900 mb-3 text-center">Đội ngũ của chúng tôi</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Những người đam mê khởi nghiệp và đổi mới sáng tạo
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl p-6 shadow-sm text-center hover:shadow-md transition-shadow"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#0066FF] to-[#0052CC] rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  <span className="text-xl">{member.avatar}</span>
                </div>
                <h3 className="text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
