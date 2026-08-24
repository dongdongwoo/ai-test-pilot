# AI Test Pilot

AI 협업 개발 표준이 실제 NestJS API 개발 과정에서 어떻게 작동하는지 검증하는 프로젝트입니다.

## 기술 스택

- TypeScript
- NestJS
- PostgreSQL
- TypeORM
- Jest

## 시작하기

다음 환경변수를 설정합니다.

- `DATABASE_HOST`
- `DATABASE_PORT`
- `DATABASE_USER`
- `DATABASE_PASSWORD` (인증 방식에 따라 선택)
- `DATABASE_NAME`

```bash
npm ci
npm run migration:run
npm run dev
```

## 검증 명령어

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```

프로젝트 구조와 개발 규칙은 [AGENTS.md](AGENTS.md)를 기준으로 합니다. DB 스키마 변경과 마이그레이션 생성·실행은 사전 승인이 필요합니다.

## 라이선스

비공개 프로젝트이며 별도 라이선스를 부여하지 않습니다.
