/* 대출레이더 설정 — 값만 채우면 애드센스·쿠팡 파트너스가 활성화됩니다. */
window.LOAN_RADAR_CONFIG = {
  SITE_NAME: "대출레이더",
  SITE_URL: "https://ondj2022-cell.github.io/loan-radar",
  ADSENSE_CLIENT_ID: "",
  ADSENSE_SLOTS: { TOP_BANNER: "", INFEED: "", BOTTOM: "" },
  COUPANG_PARTNERS_ENABLED: true,
  COUPANG_PARTNERS_TAG: "AF9746612",
  COUPANG_DISCLOSURE_TEXT: "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.",
  COUPANG_SEARCH_TEMPLATE: "https://www.coupang.com/np/search?q={query}&channel=user&lptag={tag}",
  AFFILIATE_ITEMS: [
    { id: "book-finance", title: "재테크·부동산 기초 도서", desc: "정책대출과 내 집 마련을 공부할 때 함께 보면 좋은 기초 도서.", emoji: "📘", query: "부동산 재테크 책" },
    { id: "calculator", title: "탁상 계산기·가계부", desc: "월 상환액과 생활비를 직접 계산해 볼 때 필요한 기본 도구.", emoji: "🧮", query: "가계부 노트" },
    { id: "usb-drive", title: "서류 보관 USB·외장메모리", desc: "소득·자산 증빙서류를 PDF로 정리해 제출할 때 챙겨 두면 편한 저장장치.", emoji: "💾", query: "USB 메모리" }
  ],
  CONTACT_EMAIL: "",
  DATA_PATH: "data/loans.json",
  BOOKMARK_STORAGE_KEY: "loanRadar.bookmarks.v1",
  THEME_STORAGE_KEY: "loanRadar.theme"
};
