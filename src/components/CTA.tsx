import { useEffect, useRef, useState } from 'react';

function CTA() {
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
      className={`cta-section fade-in-section${isVisible ? ' visible' : ''}`}
      ref={sectionRef}
    >
      <div className="cta-content">
        <h2>지금 바로 시작하세요</h2>
        <p>
          14일 무료 체험, 신용카드 불필요.
          <br />
          5분이면 팀 전체가 사용할 수 있습니다.
        </p>
        <button className="cta-button">무료 체험 시작하기</button>
      </div>
    </section>
  );
}

export default CTA;
