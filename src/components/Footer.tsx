import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0066FF] to-[#0052CC] rounded-lg flex items-center justify-center mr-3">
                <span className="text-white">IC</span>
              </div>
              <div>
                <div className="text-white">Innovation Center</div>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Trung tâm Khởi nghiệp Đổi mới Sáng tạo - Nơi kết nối ý tưởng và thực thi giấc mơ khởi nghiệp.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#0066FF] transition-colors">Về chúng tôi</a></li>
              <li><a href="#" className="hover:text-[#0066FF] transition-colors">Tin tức</a></li>
              <li><a href="#" className="hover:text-[#0066FF] transition-colors">Sự kiện</a></li>
              <li><a href="#" className="hover:text-[#0066FF] transition-colors">Liên hệ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white mb-4">Liên hệ</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 mt-1 flex-shrink-0 text-[#0066FF]" />
                <span>123 Đường Khởi nghiệp, Q.1, TP.HCM</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2 flex-shrink-0 text-[#0066FF]" />
                <span>(028) 1234 5678</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2 flex-shrink-0 text-[#0066FF]" />
                <span>info@innovationcenter.vn</span>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h3 className="text-white mb-4">Theo dõi chúng tôi</h3>
            <div className="flex space-x-3 mb-6">
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-[#0066FF] rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-[#0066FF] rounded-lg flex items-center justify-center transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-[#0066FF] rounded-lg flex items-center justify-center transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-[#0066FF] rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="text-gray-400">
            © 2025 Innovation Center. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-[#0066FF] transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-[#0066FF] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
