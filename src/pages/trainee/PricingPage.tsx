import React from 'react';
import { motion } from 'framer-motion';
import { Check, Minus, ShieldCheck, Crown, Sparkles } from 'lucide-react';
import { TopNavbar } from '../../components/layout/TopNavbar';
import { AppFooter } from '../../components/layout/AppFooter';
import { PageTransition } from '../../components/ui/PageTransition';
import { PricingSection } from '../../components/pricing/PricingSection';
import { AmbientLight, FloatingParticles } from '../../components/backgrounds';

const COMPARISON_ROWS: {
  feature: string;
  starter: string | boolean;
  pro: string | boolean;
  vip: string | boolean;
}[] = [
  { feature: '3 bài tập cốt lõi (Squat, Plank, Push-up)', starter: true, pro: true, vip: true },
  { feature: 'Tốc độ phân tích khung xương AI', starter: '20 FPS', pro: '30 FPS', vip: '30 FPS (Ưu tiên)' },
  { feature: 'Cảnh báo lỗi tư thế bằng giọng nói tiếng Việt', starter: false, pro: true, vip: true },
  { feature: 'Lưu trữ lịch sử tập luyện', starter: '7 ngày', pro: 'Không giới hạn', vip: 'Không giới hạn' },
  { feature: 'Phân tích chi tiết từng Rep & góc khớp', starter: false, pro: true, vip: true },
  { feature: 'Kho bài tập nâng cao & lộ trình cá nhân hóa AI', starter: false, pro: false, vip: true },
  { feature: 'Xuất báo cáo sinh cơ học (PDF / CSV)', starter: false, pro: false, vip: true },
  { feature: 'Hỗ trợ 1-1 cùng chuyên gia thể hình', starter: false, pro: false, vip: true },
];

export default function PricingPage() {
  const renderCell = (val: string | boolean, isVipCol = false) => {
    if (typeof val === 'boolean') {
      return val ? (
        <span
          className={`inline-flex w-6 h-6 rounded-full items-center justify-center ${
            isVipCol ? 'bg-[#C9A227]/20 text-[#92701B]' : 'bg-emerald-50 text-[#16835D]'
          }`}
        >
          <Check className="w-3.5 h-3.5" />
        </span>
      ) : (
        <Minus className="w-4 h-4 text-gray-300 mx-auto" />
      );
    }
    return (
      <span className={`text-xs font-semibold ${isVipCol ? 'text-[#80601D]' : 'text-[#202124]'}`}>
        {val}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#F2F1ED] text-[#202124] flex flex-col font-body selection:bg-[#B89545]/20 selection:text-[#202124]">
      <TopNavbar />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <PageTransition className="flex flex-col gap-12">
          {/* 1. HERO BANNER */}
          <section className="relative rounded-[24px] overflow-hidden bg-[#101114] border border-[#D5B56A]/30 text-white p-8 sm:p-12 shadow-lg">
            <AmbientLight color="#C9A227" position="top-right" size="lg" intensity={0.22} animate={true} />
            <FloatingParticles count={18} color="#E7CA80" minSize={1} maxSize={2.2} speed={0.18} className="opacity-40 pointer-events-none" />

            <div className="relative z-10 max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#E7CA80]/30 text-[#E7CA80] text-xs font-semibold">
                <Crown className="w-3.5 h-3.5" />
                <span>Gói Hội Viên AIFit Studio</span>
              </span>
              <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-[42px] text-[#F8FAFC] tracking-tight leading-[1.2]">
                Đầu tư cho từng <span className="text-[#E7CA80]">chuyển động chuẩn xác</span>
              </h1>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Lựa chọn linh hoạt từ gói Miễn phí cho người mới bắt đầu, gói Pro cho người đã biết tập đến gói VIP Elite toàn diện với công nghệ AI sinh cơ học thế hệ mới.
              </p>
            </div>
          </section>

          {/* 2. THREE-TIER PRICING GRID */}
          <section>
            <PricingSection theme="light" showHeader={false} />
          </section>

          {/* 3. FEATURE COMPARISON TABLE */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl border border-[#DEDDD7] shadow-xs overflow-hidden"
          >
            <div className="p-6 sm:p-8 border-b border-[#DEDDD7] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#80601D] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>So sánh quyền lợi chi tiết</span>
                </span>
                <h2 className="font-display font-bold text-2xl text-[#202124] mt-1">
                  Đối chiếu tính năng giữa 3 gói tập luyện
                </h2>
              </div>
              <span className="text-xs text-[#626770]">
                Tất cả các gói đều xử lý camera 100% cục bộ trên thiết bị
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F7F4] border-b border-[#DEDDD7] text-xs uppercase tracking-wider text-[#626770]">
                    <th className="py-4 px-6 font-bold">Tính năng</th>
                    <th className="py-4 px-4 text-center font-bold">Người Mới</th>
                    <th className="py-4 px-4 text-center font-bold">Người Biết Tập (Pro)</th>
                    <th className="py-4 px-4 text-center font-bold text-[#80601D] bg-[#FAF6EC]/70">
                      VIP Elite
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDEAE3] text-sm">
                  {COMPARISON_ROWS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FAF9F6] transition-colors">
                      <td className="py-4 px-6 font-medium text-[#202124]">{row.feature}</td>
                      <td className="py-4 px-4 text-center">{renderCell(row.starter)}</td>
                      <td className="py-4 px-4 text-center">{renderCell(row.pro)}</td>
                      <td className="py-4 px-4 text-center bg-[#FAF6EC]/40">
                        {renderCell(row.vip, true)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.section>

          {/* 4. GUARANTEE BANNER */}
          <section className="rounded-2xl bg-[#18191B] text-white p-6 sm:p-8 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#C9A227]/15 text-[#E7CA80] flex items-center justify-center shrink-0 border border-[#C9A227]/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-white">
                  Cam kết hoàn tiền 100% trong 7 ngày đầu tiên
                </h3>
                <p className="text-xs sm:text-sm text-[#CBD5E1] mt-0.5">
                  Trải nghiệm gói Pro hoặc VIP không rủi ro — bạn có thể hủy gia hạn hoặc chuyển đổi gói bất cứ lúc nào ngay trong trang Hồ sơ cá nhân.
                </p>
              </div>
            </div>
          </section>
        </PageTransition>
      </main>

      <AppFooter />
    </div>
  );
}
