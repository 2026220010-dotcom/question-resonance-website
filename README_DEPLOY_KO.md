# 《질문의 잔향》 웹사이트 — GitHub / Vercel 배포 안내

## 중요: 폴더 구조
이 압축파일을 풀면 `index.html`, `style.css`, `script.js`가 바로 보입니다.
GitHub 저장소에도 **이 파일들을 저장소 최상위(root)에 직접 업로드**하세요.
`question-resonance-website` 폴더 자체를 한 겹 더 올리지 마세요.

정상적인 저장소 구조 예시:

- index.html
- style.css
- script.js
- vercel.json
- theme.mp3
- world-illustration.webp
- world-background.webp
- 기타 이미지 및 README 파일

## Vercel 설정
- Framework Preset: `Other`
- Root Directory: 저장소 최상위인 `./` (또는 기본값)
- Build Command: 비워 둠
- Install Command: 비워 둠
- Output Directory: 별도 지정하지 않고 기본값 유지

이 프로젝트는 HTML/CSS/JavaScript 정적 사이트이므로 별도 빌드 명령이 필요하지 않습니다.

## 배포 순서
1. 압축을 풉니다.
2. 압축을 푼 폴더 안의 **모든 파일과 이미지**를 GitHub 저장소 최상위에 업로드합니다.
3. Vercel 프로젝트의 Root Directory가 하위 폴더로 지정되어 있다면 `./` 또는 기본값으로 되돌립니다.
4. 저장한 다음 새 배포를 실행합니다.

## 포함 리소스
- `world-illustration.webp`: 입장 전 메인 일러스트
- `world-background.webp`: 입장 후 월드 배경
- `ferris-wheel-original.png`: 관람차 원본 이미지
- `walker-01.png` ~ `walker-07.png`: 인물 스프라이트
- `white-bird-original.png`: 흰 새 이미지
- `theme.mp3`: 「가장 눈부신 파도」

실제 질문 체험 사이트: https://question-resonance.vercel.app/

주의: 소개 웹사이트는 기존 질문 체험 사이트와 별도 Vercel 프로젝트로 유지하세요.
