function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>FlowDesk</h3>
            <p>
              팀 협업을 한 단계 끌어올리는 올인원 프로젝트 관리 플랫폼.
              지금 시작하세요.
            </p>
          </div>
          <div className="footer-column">
            <h4>제품</h4>
            <ul>
              <li><a href="#">기능 소개</a></li>
              <li><a href="#">요금제</a></li>
              <li><a href="#">연동 서비스</a></li>
              <li><a href="#">업데이트 로그</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>고객 지원</h4>
            <ul>
              <li><a href="#">도움말 센터</a></li>
              <li><a href="#">문의하기</a></li>
              <li><a href="#">커뮤니티</a></li>
              <li><a href="#">API 문서</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>회사</h4>
            <ul>
              <li><a href="#">회사 소개</a></li>
              <li><a href="#">채용</a></li>
              <li><a href="#">개인정보처리방침</a></li>
              <li><a href="#">이용약관</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2026 FlowDesk. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
