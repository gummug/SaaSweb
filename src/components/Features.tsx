import { useEffect, useRef, useState } from 'react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: '🚀',
    title: '실시간 협업',
    description:
      '팀원들과 실시간으로 작업 현황을 공유하고, 변경사항을 즉시 반영하세요.',
  },
  {
    icon: '📅',
    title: '스마트 일정 관리',
    description:
      'AI가 팀원의 업무량을 분석하여 최적의 일정을 자동으로 조정합니다.',
  },
  {
    icon: '📊',
    title: '대시보드 분석',
    description:
      '프로젝트 진행률, 병목 구간, 팀 생산성을 한눈에 파악할 수 있습니다.',
  },
  {
    icon: '⚡',
    title: '자동화 워크플로우',
    description:
      '반복적인 작업을 자동화하고, 알림과 승인 프로세스를 간소화하세요.',
  },
  {
    icon: '💬',
    title: '통합 메시징',
    description:
      '프로젝트 내에서 바로 대화하세요. 별도의 메신저가 필요 없습니다.',
  },
  {
    icon: '🔒',
    title: '보안 & 권한',
    description:
      '역할 기반 접근 제어로 민감한 데이터를 안전하게 보호합니다.',
  },
];

function Features() {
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

  return (
    <section
      className={`features fade-in-section${isVisible ? ' visible' : ''}`}
      ref={sectionRef}
    >
      <h2 className="section-title">왜 FlowDesk인가요?</h2>
      <p className="section-subtitle">
        복잡한 프로젝트도 심플하게. FlowDesk가 팀의 생산성을 높여드립니다.
      </p>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <span className="feature-icon">{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
