# iPhone 18 Pro Interactive Web Showcase & Spec

iPhone 18 Pro 인터랙티브 웹 쇼케이스 및 기획 설계 명세서 프로젝트입니다.

## GitHub Pages 자동 배포 방법

이 저장소에는 `.github/workflows/deploy.yml`이 포함되어 있어 `main` 브랜치에 푸시하면 자동으로 GitHub Pages에 빌드 및 배포됩니다.

1. GitHub에서 새 저장소를 생성한 뒤 로컬 프로젝트 폴더에서 아래 명령어를 실행합니다.
   ```bash
   git init
   git add .
   git commit -m "Deploy iPhone 18 Pro showcase to GitHub Pages"
   git branch -M main
   git remote add origin https://github.com/<본인아이디>/<저장소이름>.git
   git push -u origin main
   ```
2. GitHub 저장소 페이지에서 **Settings** → **Pages**로 이동합니다.
3. **Build and deployment** → **Source**를 **`GitHub Actions`**로 선택합니다.
4. 상단 **Actions** 탭에서 `Deploy to GitHub Pages` 작업이 완료되면 배포 URL(`https://<본인아이디>.github.io/<저장소이름>/`)이 생성됩니다.

## 로컬 실행 및 빌드

```bash
npm install
npm run dev     # 개발 서버 실행 (http://localhost:3000)
npm run build   # 프로덕션 정적 파일 생성 (dist/)
```
