# ONN AI 인생네컷 프로토타입

모바일 웹 기반의 AI 인생네컷 서비스 프로토타입입니다. 기존 템플릿 촬영, AI 프레임 제작, 호스트가 직접 프레임이 되어 게스트를 초대하는 흐름, 결과물 갤러리를 하나의 클릭 가능한 프로토타입으로 구성했습니다.

## 주요 기능

- 홈: 촬영 방식 선택, 인기·신규 템플릿 피드
- 템플릿: 2·4·6컷 탐색, 필터, 상세, 바로 촬영
- AI 프레임: 컷 수 선택, 프롬프트 생성, 토큰 확인
- 내 프레임: 2·3·4컷 형식 선택, 호스트 촬영, 8개 포즈 가이드
- 꾸미기: 프레임 색상, 필터, 스티커·텍스트
- 초대: 24시간 유효 링크, 카카오톡·문자·URL 공유 UI
- 갤러리: 촬영본, 만든 프레임, 초대 링크, 북마크

> 현재 버전은 UX 검증용 프런트엔드 프로토타입입니다. 실제 카메라 촬영, 서버 저장, 사용자 간 초대 데이터, 토큰 결제는 백엔드/API 연동 전까지 시뮬레이션으로 동작합니다.

## 기술 구성

- React 19
- Vite 8
- Lucide React
- CSS 기반 모바일 퍼스트 UI

## 로컬 실행

Node.js 20 이상을 권장합니다.

```bash
npm install
npm run dev
```

터미널에 표시되는 로컬 주소를 브라우저에서 엽니다.

프로덕션 빌드 확인:

```bash
npm run build
npm run preview
```

## 프로젝트 구조

```text
.
├── .github/
│   └── workflows/
│       └── deploy-pages.yml   # GitHub Pages 자동 배포
├── public/
│   ├── .nojekyll
│   └── frames/                # 프레임 이미지 에셋
├── src/
│   ├── main.jsx               # 화면과 인터랙션
│   └── style.css              # 전체 UI 스타일
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## GitHub에 올리기

### 1. 새 저장소 생성

GitHub에서 빈 저장소를 만듭니다. README나 `.gitignore`는 GitHub에서 별도로 만들지 않아도 됩니다.

### 2. 로컬 프로젝트 연결

```bash
git init -b main
git add .
git commit -m "Initial ONN Fourcut prototype"
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

`USERNAME`과 `REPOSITORY`를 본인의 GitHub 계정과 저장소 이름으로 바꿉니다.

### 3. GitHub Pages 활성화

1. 저장소의 **Settings → Pages**로 이동합니다.
2. **Build and deployment → Source**를 **GitHub Actions**로 선택합니다.
3. 저장소의 **Actions** 탭에서 `Deploy prototype to GitHub Pages`가 성공했는지 확인합니다.
4. 배포가 끝나면 아래 형태의 공개 주소가 생성됩니다.

```text
https://USERNAME.github.io/REPOSITORY/
```

이후 `main` 브랜치에 코드를 푸시할 때마다 자동으로 다시 배포됩니다.

## 모바일 카메라 관련 주의

실제 `getUserMedia` 카메라를 연결할 경우 HTTPS 환경이 필요합니다. GitHub Pages는 HTTPS를 제공하지만, iOS Safari와 Android Chrome의 권한 거부·화면 회전·백그라운드 전환 상태를 별도로 테스트해야 합니다.

## 권장 후속 개발

- 실제 카메라 촬영 및 Blob 저장
- 공통 FrameSchema 렌더러
- 고품질 인물 누끼 API
- 초대 링크 발행·만료·삭제 API
- 게스트 세션과 결과물 저장
- 서버 기반 토큰 예약·확정·환불 원장
- 개인정보·초상권 동의 및 콘텐츠 신고 정책

