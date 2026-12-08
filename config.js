// 사이트 설정. 키와 폼 정보만 여기서 바꾸면 됩니다.
window.SITE_CONFIG = {
  // 카카오 개발자 콘솔 > 앱 키 > JavaScript 키 (웹에 공개되는 키, 도메인 제한으로 보호)
  KAKAO_JS_KEY: "803d0f8d11a6360a2d0c690c20f1f090",
  // 구글 폼 제보. url은 .../viewform 주소, entries는 미리 채우기용 entry 번호
  FORM: {
    url: "https://docs.google.com/forms/d/e/1FAIpQLSeJN0mlP-w49mH1pq568qwjlgc7PB4r6zBuUewKH4gLqkQQkw/viewform",
    entries: { id: "1490260768", type: "929073708", addr: "1379482632", memo: "2102718153" },
    // 폼의 객관식 보기 글자와 정확히 같아야 미리 선택됩니다
    types: { gone: "없어졌어요", moved: "위치가 달라요", full: "넘치거나 파손됐어요", new: "새 수거함이 있어요", etc: "기타" }
  }
};
