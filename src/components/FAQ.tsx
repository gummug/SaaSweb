import { useEffect, useRef, useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: '무료 체험 기간이 있나요?',
    answer:
      '네, 14일간 Pro 플랜의 모든 기능을 무료로 사용할 수 있습니다. 체험 기간 중에는 신용카드 등록이 필요 없으며, 기간 종료 후 자동으로 Basic 플랜으로 전환됩니다.',
  },
  {
    question: '언제든지 플랜을 변경할 수 있나요?',
    answer:
      '네, 설정 페이지에서 언제든지 업그레이드 또는 다운그레이드할 수 있습니다. 업그레이드 시 즉시 적용되며, 다운그레이드는 현재 결제 주기가 끝난 후 적용됩니다.',
  },
  {
    question: '데이터는 안전한가요?',
    answer:
      '모든 데이터는 AES-256으로 암호화되며, SOC 2 Type II 인증을 획득했습니다. 데이터센터는 한국(서울)과 일본(도쿄)에 위치하며, 매일 자동 백업이 수행됩니다.',
  },
  {
    question: '팀원 수에 제한이 있나요?',
    answer:
      'Basic 플랜은 5명, Pro 플랜은 50명까지 지원하며, Enterprise 플랜은 무제한입니다. 추가 팀원이 필요한 경우 언제든 플랜을 업그레이드하거나 별도 문의해 주세요.',
  },
  {
    question: '기존 도구와 연동이 가능한가요?',
    answer:
      'Slack, Jira, GitHub, Figma, Google Drive 등 50개 이상의 도구와 연동됩니다. REST API와 Webhook도 제공하므로 커스텀 연동도 가능합니다.',
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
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

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className={`faq fade-in-section${isVisible ? ' visible' : ''}`}
      ref={sectionRef}
    >
      <h2 className="section-title">자주 묻는 질문</h2>
      <p className="section-subtitle">
        FlowDesk에 대해 궁금한 점이 있으신가요?
      </p>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div
            className={`faq-item${openIndex === index ? ' open' : ''}`}
            key={index}
          >
            <button
              className="faq-question"
              onClick={() => toggle(index)}
            >
              <span>{faq.question}</span>
              <span
                className={`faq-icon${openIndex === index ? ' open' : ''}`}
              >
                +
              </span>
            </button>
            <div
              className={`faq-answer${openIndex === index ? ' open' : ''}`}
            >
              <div className="faq-answer-inner">{faq.answer}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
