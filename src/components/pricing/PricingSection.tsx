import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  X,
  Crown,
  Sparkles,
  Zap,
  ShieldCheck,
  CreditCard,
  QrCode,
  Wallet,
  Copy,
  CheckCircle2,
  ArrowRight,
  Lock,
} from 'lucide-react';
import {
  PRICING_PLANS,
  formatVnd,
  getStoredPlan,
  setStoredPlan,
  type BillingCycle,
  type PlanId,
  type PricingPlan,
} from '../../data/pricingPlans';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../ui/Toast';
import { AmbientLight } from '../backgrounds';

interface PricingSectionProps {
  theme?: 'light' | 'dark';
  showHeader?: boolean;
}

type PaymentMethod = 'vietqr' | 'momo' | 'card';

export const PricingSection: React.FC<PricingSectionProps> = ({
  theme = 'light',
  showHeader = true,
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { success } = useToast();

  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const [activePlan, setActivePlan] = useState<PlanId>(() => getStoredPlan());
  const [checkoutPlan, setCheckoutPlan] = useState<PricingPlan | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('vietqr');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const sync = () => setActivePlan(getStoredPlan());
    window.addEventListener('aifit-plan-changed', sync);
    return () => window.removeEventListener('aifit-plan-changed', sync);
  }, []);

  const isDark = theme === 'dark';

  const getPrice = (plan: PricingPlan) =>
    billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;

  const getMonthlyEquivalent = (plan: PricingPlan) => {
    if (!plan.isPaid) return 0;
    return billing === 'monthly'
      ? plan.monthlyPrice
      : Math.round(plan.yearlyPrice / 12);
  };

  const handleSelectPlan = (plan: PricingPlan) => {
    if (!user) {
      navigate('/signup');
      return;
    }

    if (!plan.isPaid) {
      setStoredPlan('starter');
      setActivePlan('starter');
      success('Bạn đang sử dụng Gói Người Mới (Miễn phí).');
      return;
    }

    if (activePlan === plan.id) {
      success(`Bạn đang sử dụng ${plan.name}.`);
      return;
    }

    setCheckoutPlan(plan);
    setPaymentMethod('vietqr');
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setCardName(user.fullName || '');
  };

  const transferNote = checkoutPlan
    ? `AIFIT ${checkoutPlan.id.toUpperCase()} ${(user?.email?.split('@')[0] || 'USER').toUpperCase().slice(0, 10)}`
    : '';

  const handleCopyNote = () => {
    if (!transferNote) return;
    navigator.clipboard?.writeText(transferNote).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutPlan) return;
    setIsProcessing(true);

    setTimeout(() => {
      setStoredPlan(checkoutPlan.id);
      setActivePlan(checkoutPlan.id);
      setIsProcessing(false);
      success(`Thanh toán thành công! Đã kích hoạt ${checkoutPlan.name} cho tài khoản của bạn.`);
      setCheckoutPlan(null);
    }, 1100);
  };

  const getPlanIcon = (id: PlanId) => {
    if (id === 'vip') return <Crown className="w-5 h-5" />;
    if (id === 'pro') return <Zap className="w-5 h-5" />;
    return <Sparkles className="w-5 h-5" />;
  };

  return (
    <div className="w-full">
      {/* Header & Billing Cycle Toggle */}
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 space-y-4">
        {showHeader && (
          <>
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                isDark
                  ? 'bg-[#C9A227]/15 text-[#E7CA80] border-[#C9A227]/35'
                  : 'bg-[#EDEAE3] text-[#80601D] border-[#DEDDD7]'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>Gói Hội Viên AIFit Studio</span>
            </span>

            <h2
              className={`font-display font-black text-3xl sm:text-4xl tracking-tight leading-tight ${
                isDark ? 'text-white' : 'text-[#202124]'
              }`}
            >
              Chọn gói tập luyện phù hợp với{' '}
              <span className={isDark ? 'text-[#E7CA80]' : 'text-[#92701B]'}>
                trình độ của bạn
              </span>
            </h2>

            <p
              className={`text-sm sm:text-base leading-relaxed ${
                isDark ? 'text-gray-300' : 'text-[#626770]'
              }`}
            >
              Bắt đầu miễn phí cho người mới, nâng cấp chuyên sâu cho người đã biết tập, hoặc trải nghiệm đẳng cấp VIP toàn diện.
            </p>
          </>
        )}

        {/* Billing Cycle Toggle */}
        <div
          className={`inline-flex items-center p-1.5 rounded-2xl border ${
            isDark
              ? 'bg-[#18191B] border-white/10'
              : 'bg-white border-[#DEDDD7] shadow-xs'
          }`}
        >
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              billing === 'monthly'
                ? 'bg-[#C9A227] text-[#101114] shadow-sm'
                : isDark
                  ? 'text-gray-300 hover:text-white'
                  : 'text-[#626770] hover:text-[#202124]'
            }`}
          >
            Thanh toán theo tháng
          </button>
          <button
            type="button"
            onClick={() => setBilling('yearly')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              billing === 'yearly'
                ? 'bg-[#C9A227] text-[#101114] shadow-sm'
                : isDark
                  ? 'text-gray-300 hover:text-white'
                  : 'text-[#626770] hover:text-[#202124]'
            }`}
          >
            <span>Thanh toán theo năm</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                billing === 'yearly'
                  ? 'bg-[#101114] text-[#E7CA80]'
                  : 'bg-emerald-500/15 text-emerald-600'
              }`}
            >
              -33%
            </span>
          </button>
        </div>
      </div>

      {/* 3 Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
        {PRICING_PLANS.map((plan, index) => {
          const isVip = Boolean(plan.isFeatured);
          const isCurrent = Boolean(user && activePlan === plan.id);
          const price = getPrice(plan);
          const monthlyEq = getMonthlyEquivalent(plan);

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`relative rounded-[24px] p-7 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                isVip
                  ? 'bg-[#101114] text-white border-2 border-[#D5B56A] shadow-[0_24px_60px_rgba(16,17,20,0.28)]'
                  : isDark
                    ? 'bg-[#18191B] text-white border border-white/10 hover:border-[#D5B56A]/50 shadow-xl'
                    : 'bg-white text-[#202124] border border-[#DEDDD7] hover:border-[#B89545] shadow-sm hover:shadow-xl'
              }`}
            >
              {/* VIP Ambient Glow */}
              {isVip && (
                <AmbientLight
                  color="#C9A227"
                  position="top-right"
                  size="sm"
                  intensity={0.25}
                  animate={true}
                />
              )}

              <div className="relative z-10 space-y-6">
                {/* Top Row: Icon + Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                      isVip
                        ? 'bg-gradient-to-br from-[#E7CA80] to-[#B89545] text-[#101114] shadow-md shadow-[#C9A227]/30'
                        : plan.id === 'pro'
                          ? isDark
                            ? 'bg-white/10 text-[#E7CA80]'
                            : 'bg-[#FAF6EC] text-[#92701B] border border-[#E8E2D6]'
                          : isDark
                            ? 'bg-white/10 text-gray-300'
                            : 'bg-[#F2F1ED] text-[#626770] border border-[#DEDDD7]'
                    }`}
                  >
                    {getPlanIcon(plan.id)}
                  </div>

                  <div className="flex items-center gap-2">
                    {isCurrent && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                        Đang dùng
                      </span>
                    )}
                    {plan.badge && (
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                          isVip
                            ? 'bg-[#C9A227] text-[#101114]'
                            : plan.id === 'pro'
                              ? 'bg-[#FAF6EC] text-[#80601D] border border-[#D5B56A]/40'
                              : isDark
                                ? 'bg-white/10 text-gray-300'
                                : 'bg-[#F2F1ED] text-[#626770]'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title & Audience */}
                <div className="space-y-1.5">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-widest block ${
                      isVip ? 'text-[#E7CA80]' : isDark ? 'text-[#D6BC84]' : 'text-[#80601D]'
                    }`}
                  >
                    {plan.audience}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl tracking-tight">
                    {plan.name}
                  </h3>
                  <p
                    className={`text-xs sm:text-[13px] leading-relaxed ${
                      isVip || isDark ? 'text-gray-300' : 'text-[#626770]'
                    }`}
                  >
                    {plan.tagline}
                  </p>
                </div>

                {/* Price Block */}
                <div
                  className={`py-5 border-y ${
                    isVip || isDark ? 'border-white/10' : 'border-[#EDEAE3]'
                  }`}
                >
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className={`font-display font-black text-4xl tabular-nums tracking-tight ${
                        isVip ? 'text-[#E7CA80]' : ''
                      }`}
                    >
                      {formatVnd(price)}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isVip || isDark ? 'text-gray-400' : 'text-[#626770]'
                      }`}
                    >
                      {!plan.isPaid
                        ? '/ trọn đời'
                        : billing === 'monthly'
                          ? '/ tháng'
                          : '/ năm'}
                    </span>
                  </div>
                  <p
                    className={`text-[11px] mt-1.5 font-medium ${
                      isVip ? 'text-emerald-400' : isDark ? 'text-gray-400' : 'text-[#626770]'
                    }`}
                  >
                    {!plan.isPaid
                      ? 'Không cần thẻ thanh toán • Dùng ngay'
                      : billing === 'yearly'
                        ? `Chỉ tương đương ${formatVnd(monthlyEq)}/tháng (Tiết kiệm 33%)`
                        : 'Hủy hoặc đổi gói linh hoạt bất cứ lúc nào'}
                  </p>
                </div>

                {/* Feature List */}
                <ul className="space-y-3 text-[13px]">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      {feat.included ? (
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            isVip
                              ? 'bg-[#C9A227]/20 text-[#E7CA80]'
                              : 'bg-emerald-500/15 text-[#16835D]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      ) : (
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            isVip || isDark
                              ? 'bg-white/5 text-gray-500'
                              : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          <X className="w-3 h-3" />
                        </span>
                      )}
                      <span
                        className={
                          feat.included
                            ? feat.highlight
                              ? isVip
                                ? 'text-white font-semibold'
                                : isDark
                                  ? 'text-white font-semibold'
                                  : 'text-[#202124] font-semibold'
                              : isVip || isDark
                                ? 'text-gray-200'
                                : 'text-[#3F4246]'
                            : isVip || isDark
                              ? 'text-gray-500 line-through'
                              : 'text-gray-400 line-through'
                        }
                      >
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="relative z-10 pt-7 mt-auto">
                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full h-12 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer ${
                    isCurrent
                      ? isVip
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-emerald-50 text-[#16835D] border border-emerald-200'
                      : isVip
                        ? 'bg-[#C9A227] hover:bg-[#B18B20] text-[#101114] shadow-lg shadow-[#C9A227]/30 animate-light-sweep'
                        : plan.id === 'pro'
                          ? 'bg-[#202124] hover:bg-[#33353A] text-white shadow-sm'
                          : isDark
                            ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                            : 'bg-[#F2F1ED] hover:bg-[#E7E3DA] text-[#202124] border border-[#DEDDD7]'
                  }`}
                >
                  <span>
                    {isCurrent ? 'Gói hiện tại của bạn' : plan.ctaLabel}
                  </span>
                  {!isCurrent && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ============================================================ */}
      {/* MODAL THANH TOÁN GÓI TRẢ PHÍ (PRO / VIP)                     */}
      {/* ============================================================ */}
      <AnimatePresence>
        {checkoutPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => !isProcessing && setCheckoutPlan(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white text-[#202124] border border-[#DEDDD7] shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-[#101114] text-white px-6 py-5 flex items-center justify-between border-b border-[#D5B56A]/25">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E7CA80] to-[#B89545] text-[#101114] flex items-center justify-center">
                    {getPlanIcon(checkoutPlan.id)}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E7CA80] block">
                      Nâng cấp tài khoản AIFit
                    </span>
                    <h3 className="font-display font-bold text-lg text-white leading-tight">
                      Thanh toán {checkoutPlan.name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => !isProcessing && setCheckoutPlan(null)}
                  className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleConfirmPayment} className="p-6 space-y-5">
                {/* Order Summary Box */}
                <div className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#E8E2D6] flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-[#80601D]">
                      {checkoutPlan.name} • {billing === 'monthly' ? 'Gói 1 tháng' : 'Gói 12 tháng (-33%)'}
                    </div>
                    <div className="text-[11px] text-[#626770] mt-0.5">
                      Tài khoản: <strong className="text-[#202124]">{user?.email}</strong>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display font-black text-2xl text-[#202124] tabular-nums">
                      {formatVnd(getPrice(checkoutPlan))}
                    </div>
                    <span className="text-[10px] text-[#16835D] font-semibold">Đã bao gồm VAT</span>
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div className="space-y-2.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#626770] block">
                    Chọn phương thức thanh toán
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: 'vietqr' as const, label: 'VietQR', sub: 'Chuyển khoản', icon: QrCode },
                      { id: 'momo' as const, label: 'MoMo', sub: 'Ví điện tử', icon: Wallet },
                      { id: 'card' as const, label: 'Thẻ Visa', sub: 'Quốc tế', icon: CreditCard },
                    ].map(method => {
                      const Icon = method.icon;
                      const selected = paymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1 ${
                            selected
                              ? 'border-[#C9A227] bg-[#FAF6EC] shadow-xs'
                              : 'border-[#DEDDD7] bg-white hover:border-[#B89545]/50'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 ${selected ? 'text-[#92701B]' : 'text-[#626770]'}`}
                          />
                          <span className="text-xs font-bold text-[#202124]">{method.label}</span>
                          <span className="text-[10px] text-[#626770]">{method.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Payment Method Details */}
                {paymentMethod === 'vietqr' && (
                  <div className="p-4 rounded-2xl bg-[#F8F7F4] border border-[#DEDDD7] flex flex-col sm:flex-row items-center gap-4">
                    {/* Stylized QR Preview */}
                    <div className="w-28 h-28 rounded-xl bg-white p-2 border border-[#DEDDD7] shrink-0 flex items-center justify-center">
                      <svg viewBox="0 0 100 100" className="w-full h-full text-[#101114]">
                        <rect x="6" y="6" width="26" height="26" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
                        <rect x="13" y="13" width="12" height="12" rx="1.5" fill="currentColor" />
                        <rect x="68" y="6" width="26" height="26" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
                        <rect x="75" y="13" width="12" height="12" rx="1.5" fill="currentColor" />
                        <rect x="6" y="68" width="26" height="26" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
                        <rect x="13" y="75" width="12" height="12" rx="1.5" fill="currentColor" />
                        <rect x="42" y="10" width="8" height="8" fill="currentColor" />
                        <rect x="52" y="20" width="8" height="8" fill="currentColor" />
                        <rect x="40" y="40" width="20" height="20" rx="3" fill="#C9A227" />
                        <rect x="10" y="44" width="10" height="8" fill="currentColor" />
                        <rect x="26" y="48" width="8" height="10" fill="currentColor" />
                        <rect x="68" y="44" width="10" height="10" fill="currentColor" />
                        <rect x="82" y="54" width="10" height="8" fill="currentColor" />
                        <rect x="44" y="68" width="10" height="10" fill="currentColor" />
                        <rect x="64" y="70" width="12" height="12" fill="currentColor" />
                        <rect x="80" y="80" width="12" height="12" fill="currentColor" />
                        <rect x="44" y="84" width="14" height="8" fill="currentColor" />
                      </svg>
                    </div>
                    <div className="space-y-1.5 text-xs flex-1 w-full">
                      <div className="flex justify-between">
                        <span className="text-[#626770]">Ngân hàng:</span>
                        <strong className="text-[#202124]">MB Bank (Quân Đội)</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#626770]">Số tài khoản:</span>
                        <strong className="font-mono text-[#202124]">8888 2026 9999</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#626770]">Chủ tài khoản:</span>
                        <strong className="text-[#202124]">AIFIT STUDIO VN</strong>
                      </div>
                      <div className="pt-1.5 flex items-center justify-between gap-2 border-t border-[#DEDDD7]">
                        <span className="text-[#626770]">Nội dung CK:</span>
                        <button
                          type="button"
                          onClick={handleCopyNote}
                          className="inline-flex items-center gap-1 font-mono font-bold text-[#92701B] hover:underline cursor-pointer"
                        >
                          <span>{transferNote}</span>
                          {copiedCode ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'momo' && (
                  <div className="p-4 rounded-2xl bg-[#FDF2F8] border border-pink-200 text-xs space-y-2 text-[#202124]">
                    <div className="font-bold text-pink-700">Thanh toán nhanh qua Ví MoMo / ZaloPay</div>
                    <p className="text-[#626770] leading-relaxed">
                      Nhấn nút xác nhận bên dưới để mở liên kết ví điện tử và hoàn tất thanh toán{' '}
                      <strong>{formatVnd(getPrice(checkoutPlan))}</strong>. Gói {checkoutPlan.name} sẽ được kích hoạt ngay lập tức.
                    </p>
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="space-y-3 text-xs">
                    <input
                      type="text"
                      placeholder="Số thẻ (VD: 4242 4242 4242 4242)"
                      value={cardNumber}
                      onChange={e => setCardNumber(e.target.value)}
                      required
                      className="w-full h-11 px-3.5 rounded-xl border border-[#D8D3C8] focus:border-[#C9A227] outline-none text-sm font-mono"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={e => setCardExpiry(e.target.value)}
                        required
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D3C8] focus:border-[#C9A227] outline-none text-sm font-mono"
                      />
                      <input
                        type="password"
                        placeholder="CVV"
                        maxLength={4}
                        value={cardCvv}
                        onChange={e => setCardCvv(e.target.value)}
                        required
                        className="w-full h-11 px-3.5 rounded-xl border border-[#D8D3C8] focus:border-[#C9A227] outline-none text-sm font-mono"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Tên in trên thẻ (không dấu)"
                      value={cardName}
                      onChange={e => setCardName(e.target.value)}
                      required
                      className="w-full h-11 px-3.5 rounded-xl border border-[#D8D3C8] focus:border-[#C9A227] outline-none text-sm uppercase"
                    />
                  </div>
                )}

                {/* Security note */}
                <div className="flex items-center gap-2 text-[11px] text-[#626770]">
                  <Lock className="w-3.5 h-3.5 text-[#16835D] shrink-0" />
                  <span>Giao dịch được mã hóa SSL 256-bit • Kích hoạt gói tự động sau khi xác nhận.</span>
                </div>

                {/* Confirm Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full h-12 rounded-xl bg-[#C9A227] hover:bg-[#B18B20] text-[#101114] font-display font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#C9A227]/25 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
                >
                  {isProcessing ? (
                    <span>Đang xác nhận thanh toán...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Xác nhận thanh toán {formatVnd(getPrice(checkoutPlan))}</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
