# VOGUE Magazine Website - 프로젝트 구조

## 주요 파일 위치

### 메인 컴포넌트
- `client/src/components/FlipBook.tsx` - 6페이지 플립북 네비게이션 및 모든 페이지 컴포넌트

### 페이지별 컴포넌트 (FlipBook.tsx 내부)

| 페이지 | 컴포넌트 | 설명 |
|--------|----------|------|
| 1 | `HeroPage` | 메인 히어로 페이지, VOGUE 로고 |
| 2 | `FashionPage` | 패션 페이지, 호버시 비디오 효과 |
| 3 | `CategoriesPage` | 카테고리 선택 페이지 |
| 4 | `BeautyPage` | 뷰티 페이지, 마우스 트레일 스탬프 효과 |
| 5 | `CulturePage` | 컬처 페이지, 스크롤 카드 확장 |
| 6 | `VideoPage` | 비디오 페이지, 핸드폰 프레임 + 썸네일 캐러셀 |

### 기타 주요 파일
- `client/src/components/CustomCursor.tsx` - 커스텀 커서 (스프링 애니메이션)
- `client/src/components/TopNav.tsx` - 상단 네비게이션
- `client/src/components/SubpageLayout.tsx` - 서브페이지 레이아웃
- `client/src/index.css` - 글로벌 스타일
- `client/src/App.tsx` - 라우팅 설정

### 이미지 에셋
- `client/public/beauty-page.png` - 뷰티 페이지 배경
- `client/public/stock_images/` - 스탬프 효과용 가방 이미지

---

## 페이지별 수정 가이드

### 1. HeroPage (약 230-280 라인)
```tsx
// VOGUE 로고 위치/크기
className="absolute left-[75%] bottom-8 ... text-[12vw]"

// 썸네일 이미지 위치
className="absolute left-[75%] top-1/2 ... w-32 h-32"
```

### 2. BeautyPage (약 507-600 라인)
```tsx
// 스탬프 이미지 목록
const stampImages = [
  '/stock_images/luxury_handbag_desig_47e6dfd4.jpg',
  ...
];

// 스탬프 생성 간격 (ms)
if (now - lastStampTime.current < 150) return;
```

### 3. CulturePage (약 610-765 라인)
```tsx
// 카드 데이터
const cards = [
  { title: 'THE MACALLAN 360', ... },
  ...
];

// 카드 위치
position: { top: '8%', left: '5%' }
```

### 4. VideoPage (약 771-883 라인)
```tsx
// 비디오 리스트
const videos = [
  { title: 'Troya', image: '...' },
  ...
];

// 썸네일 캐러셀 간격
const spacing = 80;

// 썸네일 크기
width: '75%',
aspectRatio: '16/9',
```

---

## 자주 수정하는 값

### 색상
- 배경: `bg-white`, `bg-black`
- 텍스트: `text-black`, `text-white`
- 투명도: `opacity-0.6`, `text-white/50`

### 크기
- 텍스트: `text-[4vw]`, `text-6xl`, `text-sm`
- 요소: `w-[75%]`, `h-[70%]`

### 위치
- 절대 위치: `top-[15%]`, `left-[8%]`, `right-[5%]`
- 가운데 정렬: `left-1/2 -translate-x-1/2`

### 애니메이션
- 스프링: `type: "spring", stiffness: 150, damping: 20`
- 트랜지션: `duration: 0.4, ease: 'easeOut'`

---

## VS Code에서 빠른 이동

1. `Ctrl+P` → 파일명 입력
2. `Ctrl+G` → 라인 번호로 이동
3. `Ctrl+Shift+F` → 전체 검색

### 추천 검색어
- `function HeroPage` - 히어로 페이지
- `function BeautyPage` - 뷰티 페이지
- `function VideoPage` - 비디오 페이지
- `stampImages` - 스탬프 이미지 배열
- `videos =` - 비디오 리스트
