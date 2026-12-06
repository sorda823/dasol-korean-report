# HARU KOREAN · 학생 성장 리포트 포털

온라인 한국어 과외 학생이 **자기 코드로 들어와** 첫 수업 진단 · 한 달 리포트 · 분기 리포트를 보는 정적 웹사이트입니다.
서버도, 빌드도, 외부 라이브러리도 필요 없습니다. 폴더를 그대로 GitHub Pages에 올리면 끝입니다.

## 배포 주소 (현재 운영 중)

- 사이트: **https://sorda823.github.io/dasol-korean-report/**
- 저장소: https://github.com/sorda823/dasol-korean-report (public, `main` 브랜치 root → GitHub Pages)
- 학생에게는 위 사이트 주소와 자기 코드만 알려 주면 됩니다.

> 학생 데이터를 고친 뒤에는 `data/students.js`를 저장하고 아래 명령으로 올리면 1~2분 안에 사이트에 반영됩니다.
>
> ```bash
> git add -A && git commit -m "학생 데이터 업데이트" && git push
> ```

```
korean-tutoring-portal/
├─ index.html                화면 뼈대 (로그인 + 리포트)
├─ game.html                 학생 코드별 복습 게임 (내 단어 · 플래시카드 · 매칭)
├─ teacher.html              선생님용 수업 단어 편집 (학생용 링크 만들기, 배포하되 로그인 화면엔 링크 없음)
├─ assets/
│  ├─ styles.css             디자인 (반응형 + 인쇄용)
│  ├─ app.js                 화면 그리기 (보통은 건드릴 일 없음)
│  ├─ favicon.svg            탭 아이콘
│  └─ apple-touch-icon.png   아이폰 홈 화면 아이콘
├─ data/
│  └─ students.js            ★ 학생 데이터 (여기만 고치면 됩니다)
├─ README.md
└─ .nojekyll                 GitHub Pages가 파일을 그대로 올리도록
```

---

## 1. 바로 열어 보기

`index.html`을 더블클릭하면 브라우저에서 열립니다. (인터넷 없이도 동작)

체험용 코드 3개가 들어 있습니다.

| 코드 | 학생 | 들어 있는 리포트 |
|---|---|---|
| `DEMO01` | 엠마 윌슨 (영어권 · 일상 회화 & 여행) | 진단 + 한 달 + 분기 |
| `DEMO02` | 사토 유키 (일본어권 · K-드라마) | 진단 + 한 달 (분기는 준비 중 화면) |
| `DEMO03` | 카를루스 멘데스 (포르투갈어권 · 비즈니스) | 진단만 |

> 아이폰에서 보려면 폴더를 아이클라우드 드라이브에 두고 파일 앱 → `index.html` → "Safari로 열기" 하면 됩니다.
> (파일 앱에서 열면 스크립트가 막히는 경우가 있어, 아래 GitHub Pages 주소를 쓰는 편이 가장 확실합니다.)

---

## 2. 학생 추가하기 — `data/students.js`

파일 맨 위 주석에 **학생 추가 템플릿**이 있습니다. 통째로 복사해서 `students` 안에 붙여 넣고 값만 바꾸면 됩니다.

```js
"MINJI01": {
  code: "MINJI01",                     // 학생에게 알려 줄 코드 (대소문자·공백 무관)
  name: { ko: "김민지", en: "Minji Kim" },
  native: { ko: "영어권 · 캐나다", en: "English · Canada" },
  goal: { ko: "일상 회화 & 여행", en: "Everyday Conversation & Travel" },
  level: 5,                            // 1 ~ 9 (1~3 초급, 4~6 중급, 7~9 고급)
  totalLessons: 3,
  lessonFormat: { ko: "주 1회 · 50분", en: "Weekly · 50 min" },
  startedAt: "2026-12-05",
  teacher: { ko: "하루 쌤", en: "Dasol" },
  diagnostic: { ... },                 // 첫 수업 후
  monthly: null,                       // 한 달 후에 채우기
  quarterly: null                      // 세 달 후에 채우기
}
```

**포인트**

- 코드는 `MINJI01`, `EMMA24`처럼 학생만 알아볼 수 있게 정하세요. **이름을 그대로 쓰지 않는 편이 좋습니다.**
- `monthly` / `quarterly`가 없으면 화면에 "아직 준비 중이에요"가 뜹니다. 나중에 채우면 그 자리에 리포트가 열립니다.
- 학생이 늘어도 이 파일 하나만 고치면 되고, 나머지 파일은 건드리지 않아도 됩니다.
- 오타가 나면 화면이 비어 보일 수 있으니, 추가 후 꼭 그 코드로 한 번 들어와 보세요.

### 월간 리포트 채우기

```js
monthly: {
  date: "2027-01-05",
  session: { ko: "5회차", en: "Lesson 5" },
  stats: [
    { value: "4",  label: { ko: "수업", en: "lessons" } },
    { value: "23", label: { ko: "새 표현", en: "new expressions" } }
  ],
  compare: [
    { before: "첫 수업에 한 말", after: "한 달 뒤 말",
      note: { ko: "무엇이 달라졌는지", en: "What changed" } }
  ],
  mastered: [
    { expression: "-더라고요",
      meaning: { ko: "직접 보고 알게 된 일", en: "something you saw yourself" },
      example: "생각보다 맛있더라고요." }
  ],
  missions: [
    { title: { ko: "다음 달 미션", en: "Next mission" },
      body:  { ko: "설명", en: "Explanation" } }
  ]
}
```

### 분기 리포트 채우기

```js
quarterly: {
  date: "2027-03-02",
  session: { ko: "13회차", en: "Lesson 13" },
  scores: { pronunciation: 4, vocabulary: 4, sentences: 4, listening: 4, fluency: 3 },
  totals: [ { value: "13", label: { ko: "수업", en: "lessons" } } ],
  summary: { ko: ["첫 문단", "두 번째 문단"], en: ["First paragraph", "Second paragraph"] },
  roadmap: [
    { period: { ko: "2027년 4월", en: "April 2027" },
      title: { ko: "다음 목표", en: "Next goal" },
      body: { ko: "설명", en: "Explanation" } }
  ]
}
```

분기 그래프의 **"첫 수업" 점수는 `diagnostic.scores`를 그대로 씁니다.** 따로 적지 않아도 됩니다.

### 단계(레벨) 기준 배지 · 승급 배너

다섯 영역 막대 카드와 레이더 카드 위에는 **그 리포트를 잰 단계**가 배지로 붙습니다.
예) `중급 2 기준 숙달도 · Stage Mastery`

- 아무것도 적지 않으면 학생의 현재 `level` 기준으로 표시됩니다.
- 그 리포트를 잰 단계가 현재와 다르면 리포트 안에 `level` 을 적습니다.
  ```js
  diagnostic: { date: "2026-09-07", level: 4, ... }   // 이 진단은 중급 1 기준
  ```
- 그 리포트에서 승급했다면 `levelUp` 을 적습니다. 카드 위에 축하 배너가 뜸니다.
  ```js
  quarterly: { date: "2026-11-30", levelUp: { from: 4, to: 5 }, ... }
  // 🎉 승급 완료! 중급 1 → 중급 2 · 새 단계 기준으로 다시 측정했어요
  ```
  번호 대신 이름을 직접 적어도 됩니다: `{ fromKo: "중급 1", toKo: "중급 2" }`
- `monthly` 에 적으면 한 달 리포트 맨 위에, `diagnostic` / `quarterly` 에 적으면 점수 카드 바로 위에 배너가 뜸니다.

### 첫 수업 진단 강화 — 학습 타입 · 변화 타임라인 · 3분 미션

`01 진단` 탭에는 첫 수업의 임팩트를 높이는 세 가지 카드가 있습니다. 모두 **선택 사항**이라, 적지 않으면 그 카드만 자동으로 숨겨집니다.

```js
diagnostic: {
  ...,
  // 1) 진단 맨 위 — 학습 타입 & 핵심 병목 처방
  diagnosisHeadline: {
    learnerType:  { ko: "아는 건 많은데, 말끝이 끊기는 타입", en: "Knows a lot — but pauses at sentence endings" },
    bottleneck:   { ko: "딱 한 가지 병목 — 연결어미 (-아서 / -는데 / -지만)", en: "One bottleneck: connective endings" },
    prescription: { ko: "처방 한 줄", en: "One-line prescription" }
  },
  // 2) 4주 플랜 아래 — 지금 → 4주 후 → 12주 후 (3단계 권장)
  roadmap: [
    { period: { ko: "지금 · 1회차", en: "Now · Lesson 1" },
      title:  { ko: "지금 모습", en: "Where you are" },
      body:   { ko: "한두 줄", en: "One or two lines" } },
    { period: { ko: "4주 후 · 한 달", en: "In 4 weeks · One month" }, ... },
    { period: { ko: "12주 후 · 분기", en: "In 12 weeks · A quarter" }, ... }
  ],
  // 3) 진단 맨 아래 — 첫 수업 3분 복습 미션 (steps 는 선택)
  firstMission: {
    title: { ko: "오늘의 3분 복습 미션", en: "Today’s three-minute review" },
    body:  { ko: "무엇을 하면 되는지", en: "What to do" },
    steps: [ { ko: "단계 1", en: "Step 1" }, { ko: "단계 2", en: "Step 2" } ]
  }
}
```

- `diagnosisHeadline` 이 없으면 기존 `summary` 한 줄이 같은 자리에 들어갑니다(레이더 카드의 요약은 중복되지 않게 숨겨짐). 둘 다 없으면 카드가 나오지 않습니다.
- `roadmap` 은 2~4단계 모두 가능하고, 마지막 단계에 그라데이션 점이 찍힙니다.
- `firstMission` 은 제목만 있어도 되고, `steps` 를 넣으면 체크리스트처럼 번호 없이 나열됩니다.
- 인쇄(PDF)에서는 이 세 카드의 영문 설명과 안내 문구가 빠지고, 진단 리포트가 **앞뒤 2장**에 들어가도록 조판됩니다.

---

## 2-B. 복습 게임 — `game.html`

리포트 화면 위쪽의 **`🎮 내 단어 복습 게임`** 버튼을 누르면 그 학생의 복습 게임이 `game.html?code=학생코드` 로 열립니다.

- `game.html?code=DASOL01` 처럼 코드를 붙이면 **선생님 수업 단어 + 학생이 직접 추가한 복습 단어**가 `내 단어` 하나로 합쳐져 단어 카드 · 플래시카드(내 단어) · 매칭 게임(내 단어)에 함께 나옵니다.
- 코드 없이 `game.html` 만 열면 **공용 모드**로, 예전처럼 칸에 단어를 적어 쓰는 수업용 화면입니다.
- 학생이 `game.html` 에서 직접 추가한 단어는 **그 학생의 브라우저(localStorage `haru_student_words_학생코드`)에만** 저장됩니다. 선생님 화면에는 보이지 않고, 브라우저 기록을 지우면 함께 사라집니다.
- 선생님이 넣어 주는 단어는 `data/students.js` 의 학생 항목에 `gameWords` 로 적습니다. (6~10개 권장)

  ```js
  gameWords: [
    { ko: "홍대", en: "Hongdae" },
    { ko: "숙소", en: "accommodation" }
  ],
  ```

### 코드 없이 단어만 보내기 — `game.html?t=...`

`game.html` 은 `t` 파라미터로도 열립니다. 단어 묶음이 링크 안에 들어 있어서 **학생 코드도, 학생 데이터 수정도 없이** 링크 하나만 보내면 됩니다.

- `t` 는 `{ n: "학생이름", w: [["단어","뜻"], ...] }` 를 UTF-8 base64url 로 인코딩한 값입니다.
- `t` 가 있으면 그 단어가 **선생님 수업 단어**가 되고, 학생이 직접 추가한 복습 단어는 `haru_student_words_t_이름해시` 에 쌓입니다.
- `code` 와 `t` 를 같이 쓰면 `t` 의 단어가 우선이고, 위쪽에는 학생 코드와 `← 리포트로 돌아가기` 가 그대로 남습니다.

---

## 2-C. 선생님용 단어 편집 — `teacher.html`

**https://sorda823.github.io/dasol-korean-report/teacher.html**

학생에게 보내지 않는 선생님 전용 페이지입니다. 로그인 화면(`index.html`)에는 링크를 달지 않았습니다.

1. **학생** — 공개 샘플(`DEMO01`~`DEMO03`)을 누르면 그 학생의 `gameWords` 가 편집기에 올라옵니다. 새 학생은 이름만 적으면 됩니다.
2. **수업 단어** — `단어` / `뜻` 칸으로 한 줄씩 고치고, `＋ 단어 추가`·`×` 로 늘리고 지웁니다. `여러 줄 붙여넣기` 에 `홍대 : Hongdae` 형식으로 붙여 넣고 `목록에 반영` 을 누르면 한 번에 채워집니다.
3. **학생용 게임 링크** — 단어를 고치면 링크가 바로 새로 만들어집니다. `학생용 링크 복사` 로 클립보드에 담아 학생에게 보내고, `학생 화면 미리 열기` 로 먼저 확인합니다.
4. **최근 세트** — 작업한 세트는 이 브라우저(localStorage `haru_teacher_sets_v1`)에 자동 저장되어 다음 수업 때 한 번에 불러옵니다. 다른 기기·브라우저와는 공유되지 않습니다.

> 링크에는 학생 이름과 단어가 그대로 들어 있습니다. 주소를 아는 사람은 열어 볼 수 있으니, 학생의 연락처·상담 메모 같은 것은 링크에 넣지 마세요.

---

## 3. 리포트 인쇄 / PDF로 보내기

리포트 오른쪽 위 **`인쇄 · PDF`** 버튼을 누르면 인쇄 창이 열립니다.

- 위쪽 `인쇄 · PDF`는 **진단 · 한 달 · 분기 세 리포트를 이어서** 인쇄합니다.
- 리포트 맨 아래 **`이 리포트만 인쇄`**를 누르면 지금 보고 있는 탭 하나만 인쇄됩니다. (한 달 리포트만 보내고 싶을 때)
- 프린터 대신 **"PDF로 저장"**을 고르면 학생에게 보낼 PDF 파일이 됩니다.
- 준비 중인 리포트(데이터 없는 것)는 인쇄에서 자동으로 빠집니다.
- A4 기준으로 여백·글자 크기를 따로 잡아 두었습니다.

---

## 4. GitHub Pages에 올리기 (무료, 서버 관리 없음)

1. github.com 로그인 → 오른쪽 위 **`+` → New repository**
2. 이름 예: `dasol-korean` → **Public** → Create
3. **Add file → Upload files** → `korean-tutoring-portal` 폴더 **안의 내용**을 전부 끌어다 놓기
   (`index.html`, `assets`, `data`, `.nojekyll`이 저장소 맨 위에 오도록)
   - `.nojekyll`은 숨김 파일이라 안 보일 수 있습니다. 맥이면 `⌘ + Shift + .`, 윈도우면 폴더 옵션에서 숨김 파일 표시를 켜고 올리세요.
4. **Commit changes**
5. 저장소 **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main / (root)** → Save
6. 1~2분 뒤 `https://<아이디>.github.io/dasol-korean/` 주소가 생깁니다.

학생에게는 **주소 + 자기 코드 한 줄**만 보내면 됩니다.

```
https://아이디.github.io/dasol-korean/
학생 코드: MINJI01
```

> 나중에 학생을 추가하면 `data/students.js`만 고쳐서 다시 업로드하면 됩니다. (Add file → Upload files → 같은 파일 덮어쓰기)

---

## 5. 꼭 알아 두실 점 — 코드는 "잠금"이 아니라 "가림막"입니다

이 사이트는 서버가 없는 정적 사이트라서, **모든 학생 데이터가 `data/students.js` 한 파일에 들어 있습니다.**
주소를 아는 사람이 파일을 열면 코드 없이도 내용을 볼 수 있습니다.

- 실제 학생의 **연락처·주소·상담 메모처럼 민감한 정보는 넣지 마세요.** (이름은 닉네임/영문 이름 권장)
- 코드는 "학생이 자기 리포트를 쉽게 찾는 열쇠" 정도로 생각하시면 됩니다.
- 진짜 잠금이 필요하면(예: 유료 결제·민감 상담), 그때는 서버가 있는 방식(Netlify Functions, Vercel, Google Apps Script 등)으로 바꿔야 합니다. 원하시면 그 버전으로 만들어 드릴게요.

---

## 6. 자주 있는 일

| 증상 | 해결 |
|---|---|
| 코드를 넣어도 "찾지 못했어요" | `data/students.js`의 키와 `code` 값이 같은지 확인 (예: `"DEMO01": { code: "DEMO01" ...`) |
| 화면이 하얗게 나와요 | `students.js` 문법 오류일 가능성이 큽니다. 쉼표·따옴표를 확인하세요. |
| 아이폰에서 글씨가 깨져 보여요 | Pretendard와 시스템 고딕 폰트를 쓰도록 되어 있습니다. iOS 업데이트 후 다시 열어 보세요. |
| 인쇄가 한 장에 다 나와요 | 인쇄 창에서 "배경 그래픽"을 켜고, 용지 크기를 A4로 맞춰 주세요. |
| 학생 코드를 바꾸고 싶어요 | `students`의 키와 `code`를 **둘 다** 바꾸세요. |
