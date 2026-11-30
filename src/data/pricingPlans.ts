export type PlanId = 'starter' | 'pro' | 'vip';
export type BillingCycle = 'monthly' | 'yearly';

export interface PricingPlan {
  id: PlanId;
  name: string;
  englishTag: string;
  audience: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  isPaid: boolean;
  isFeatured?: boolean;
  badge?: string;
  ctaLabel: string;
  features: {
    text: string;
    included: boolean;
    highlight?: boolean;
  }[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Gói Người Mới',
    englishTag: 'STARTER • MIỄN PHÍ',
    audience: 'Dành cho người mới bắt đầu',
    tagline: 'Làm quen với huấn luyện viên AI và xây dựng thói quen tập đúng tư thế cơ bản.',
    monthlyPrice: 0,
    yearlyPrice: 0,
    isPaid: false,
    badge: 'Miễn phí',
    ctaLabel: 'Bắt đầu miễn phí',
    features: [
      { text: '3 bài tập nền tảng (Squat, Plank, Push-up)', included: true },
      { text: 'Nhận diện khung xương AI cơ bản (20 FPS)', included: true },
      { text: 'Cảnh báo lỗi tư thế bằng văn bản trên màn hình', included: true },
      { text: 'Lưu lịch sử tập luyện 7 ngày gần nhất', included: true },
      { text: 'Nhắc sửa form bằng giọng nói tiếng Việt trực tiếp', included: false },
      { text: 'Phân tích chi tiết từng Rep & xuất báo cáo chuyên sâu', included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Gói Người Biết Tập',
    englishTag: 'PRO • NÂNG CAO',
    audience: 'Dành cho người đã biết tập',
    tagline: 'Tối ưu góc khớp sinh cơ học, theo dõi tiến độ dài hạn và sửa lỗi theo thời gian thực.',
    monthlyPrice: 149000,
    yearlyPrice: 1190000,
    isPaid: true,
    badge: 'Phổ biến',
    ctaLabel: 'Nâng cấp gói Pro',
    features: [
      { text: 'Toàn bộ quyền lợi của Gói Người Mới', included: true },
      { text: 'AI Pose Tracking mượt mà 30 FPS + đo góc khớp chi tiết', included: true, highlight: true },
      { text: 'Huấn luyện viên nhắc sửa tư thế bằng giọng nói tiếng Việt', included: true, highlight: true },
      { text: 'Phân tích chi tiết từng Rep & thống kê lỗi sai thường gặp', included: true },
      { text: 'Lưu trữ lịch sử tập luyện & biểu đồ tiến độ không giới hạn', included: true },
      { text: 'Lộ trình cá nhân hóa AI & cố vấn thể hình 1-1', included: false },
    ],
  },
  {
    id: 'vip',
    name: 'Gói VIP Elite',
    englishTag: 'VIP • PREMIUM STUDIO',
    audience: 'Trải nghiệm cao cấp toàn diện',
    tagline: 'Đỉnh cao công nghệ Personal Training Studio với lộ trình AI chuyên biệt và hỗ trợ ưu tiên.',
    monthlyPrice: 299000,
    yearlyPrice: 2390000,
    isPaid: true,
    isFeatured: true,
    badge: 'VIP Độc Quyền',
    ctaLabel: 'Mua gói VIP ngay',
    features: [
      { text: 'Toàn bộ quyền lợi của Gói Người Biết Tập (Pro)', included: true },
      { text: 'Mở khóa kho bài tập nâng cao & lộ trình cá nhân hóa AI', included: true, highlight: true },
      { text: 'Báo cáo phân tích sinh cơ học chuyên sâu (xuất PDF/CSV)', included: true, highlight: true },
      { text: 'Chấm điểm form chuẩn thi đấu & so sánh nhiều giai đoạn', included: true },
      { text: 'Hỗ trợ 1-1 từ chuyên gia thể hình & ưu tiên AI Engine mới', included: true, highlight: true },
      { text: 'Đồng bộ đa thiết bị bảo mật & không giới hạn phiên tập', included: true },
    ],
  },
];

export const PLAN_STORAGE_KEY = 'aifit_active_plan';

export function getStoredPlan(): PlanId {
  try {
    const val = localStorage.getItem(PLAN_STORAGE_KEY);
    if (val === 'starter' || val === 'pro' || val === 'vip') return val;
  } catch {
    // ignore
  }
  return 'starter';
}

export function setStoredPlan(planId: PlanId) {
  try {
    localStorage.setItem(PLAN_STORAGE_KEY, planId);
    window.dispatchEvent(new Event('aifit-plan-changed'));
  } catch {
    // ignore
  }
}

export function formatVnd(amount: number): string {
  if (amount === 0) return '0đ';
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}
