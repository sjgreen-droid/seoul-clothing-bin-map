# 서울 의류수거함 지도

서울 자치구별 의류수거함 위치를 지도에서 찾고, 틀린 곳이나 새 수거함을 제보하는 사이트입니다.

- 사이트: https://sjgreen-droid.github.io/seoul-clothing-bin-map/
- 자료: 공공데이터포털 각 구청 의류수거함 파일, 노원구청 홈페이지(2025.7). 좌표가 없는 구는 카카오 주소 검색으로 변환했습니다.
- 동 경계: [vuski/admdongkor](https://github.com/vuski/admdongkor) (2025.4 행정동)
- 품목 안내: 서울시 분리배출 기준(2025.8), 노원구청 안내

## 설정
`config.js`에 카카오 JavaScript 키와 구글 폼 정보를 넣습니다. 카카오 개발자 콘솔에서 이 사이트 도메인을 Web 플랫폼에 등록해야 지도가 뜹니다.

## 구조
- `index.html` 지도 페이지
- `data/seoul.json` 25개 구 경계와 수거함 수
- `data/gu/<구코드>.json` 구별 동 경계와 수거함 목록
