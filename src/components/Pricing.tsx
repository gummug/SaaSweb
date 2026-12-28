import { useEffect, useRef, useState } from 'react';

interface Plan {
  name: string;
  price: number;
  originalPrice?: number;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}

const plans: Plan[] = [
  {
    name: 'Basic',
    price: 0,
    period: '무료',
    description: '소규모 팀을 위한 시작 플랜',
    features: [
      '프로젝트 3개',
      '팀원 5명',
      '기본 분석 대시보드',
      '이메일 지원',
      '1GB 저장공간',
    ],
    cta: '무료로 시작',
    popular: false,
  },
  {
    name: 'Pro',
    price: 29000,
    originalPrice: 36000,
    period: '월',
    description: '성장하는 팀을 위한 핵심 플랜',
    features: [
      '무제한 프로젝트',
      '팀원 50명',
      '고급 분석 & 리포트',
      '자동화 워크플로우',
      '우선 지원',
      '10GB 저장공간',
    ],
    cta: 'Pro 시작하기',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: -1,
    period: '별도 문의',
    description: '대규모 조직을 위한 맞춤 플랜',
    features: [
      '무제한 전체 기능',
      '무제한 팀원',
      '전담 매니저 배정',
      'SLA 99.9% 보장',
      'SSO & SAML 인증',
      '무제한 저장공간',
      '맞춤 교육',
    ],
    cta: '문의하기',
    popular: false,
  },
];

function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const getPrice = (plan: Plan) => {
    if (plan.price === 0) return '무료';
    if (plan.price === -1) return '별도 문의';
    const price = isAnnual
      ? Math.round(plan.price * 0.8)
      : plan.price;
    return price.toLocaleString('ko-KR');
  };

  return (
    <section
      className={`pricing fade-in-section${isVisible ? ' visible' : ''}`}
      ref={sectionRef}
    >
      <h2 className="section-title">심플한 요금제</h2>
      <p className="section-subtitle">
        팀 규모에 맞는 요금제를 선택하세요. 언제든 변경할 수 있습니다.
      </p>

      <div className="pricing-toggle">
        <span className={!isAnnual ? 'active' : ''}>월간</span>
        <button
          className={`toggle-switch${isAnnual ? ' on' : ''}`}
          onClick={() => setIsAnnual(!isAnnual)}
          aria-label="연간/월간 토글"
        />
        <span className={isAnnual ? 'active' : ''}>
          연간 <strong style={{ color: '#0046c8' }}>(20% 할인)</strong>
        </span>
      </div>

      <div className="pricing-cards">
        {plans.map((plan, index) => (
          <div
            className={`pricing-card${plan.popular ? ' popular' : ''}`}
            key={index}
          >
            {plan.popular && <span className="popular-badge">추천</span>}
            <h3>{plan.name}</h3>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 16 }}>
              {plan.description}
            </p>
            <div className="pricing-price">
              {plan.price > 0 && isAnnual && plan.originalPrice && (
                <span className="original">
                  {plan.price.toLocaleString('ko-KR')}
                </span>
              )}
              <span className="amount">
                {plan.price > 0 ? '₩' : ''}
                {getPrice(plan)}
              </span>
              {plan.price > 0 && (
                <span className="period">
                  /{isAnnual ? '월 (연간결제)' : plan.period}
                </span>
              )}
            </div>
            <ul className="pricing-features">
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <button
              className={`pricing-btn${plan.popular ? ' primary' : ''}`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;
