/* ============================================================
   DASOL KOREAN · 학생 성장 리포트 포털 — 데이터 파일
   ------------------------------------------------------------
   ★ 새 학생을 추가할 때는 아래 "학생 추가 템플릿"을 복사해서
     students 안에 붙여 넣고 값만 바꾸면 됩니다.
   ★ 파일은 반드시 이 형식(맨 앞의 window.PORTAL_DATA = ...)을
     유지하세요. 그래야 파일을 더블클릭해 열어도(file://),
     GitHub Pages에서도 똑같이 동작합니다.
   ★ monthly / quarterly 는 아직 없으면 통째로 지우거나 null 로
     두세요. 화면에 "다음 수업 후 업데이트 예정"으로 표시됩니다.

   ★ 단계(레벨) 기준 표시 — 다섯 영역·레이더 카드 위의 배지
     · 각 리포트 카드에는 학생의 현재 level 기준 배지가 붙습니다.
       예) 중급 2 기준 숙달도 · Stage Mastery
     · 그 리포트를 잰 단계가 현재 레벨과 다르면 리포트 안에 level 을 적어 주세요.
       diagnostic: { date: "2026-09-07", level: 4, ... }   // 중급 1 기준으로 진단
     · 그 리포트에서 승급했다면 levelUp 을 적어 주세요. 카드 위에 축하 배지가 뜸니다.
       monthly: { ..., levelUp: { from: 4, to: 5 } }
       (번호 대신 이름을 직접 적어도 됩니다: { fromKo: "중급 1", toKo: "중급 2" })
     · 아무것도 적지 않으면 학생의 현재 level 기준으로 표시됩니다.

   ★ 첫 수업 임팩트 3종 (진단 탭 전용, 모두 선택)
     · diagnosisHeadline : 진단 맨 위 ‘학습 타입 & 핵심 병목 처방’ 카드
       없으면 summary 가 그 자리에 대신 들어가고, 둘 다 없으면 카드가 숨겨집니다.
     · roadmap : 지금 → 4주 후 → 12주 후 변화 타임라인 (3단계 권장)
     · firstMission : 진단 맨 아래 3분 복습 미션 박스 (steps 는 선택)

       diagnosisHeadline: {
         learnerType:  { ko: "아는 건 많은데 말끝이 끊기는 타입", en: "Knows a lot, pauses at sentence endings" },
         bottleneck:   { ko: "딱 한 가지 병목 — 연결어미", en: "One bottleneck: connective endings" },
         prescription: { ko: "한 줄 처방", en: "One-line prescription" }
       },
       roadmap: [
         { period: { ko: "지금 · 1회차", en: "Now · Lesson 1" },
           title: { ko: "지금 모습", en: "Where you are" },
           body: { ko: "한두 줄", en: "One or two lines" } },
         { period: { ko: "4주 후 · 한 달", en: "In 4 weeks · One month" }, … },
         { period: { ko: "12주 후 · 분기", en: "In 12 weeks · A quarter" }, … }
       ],
       firstMission: {
         title: { ko: "오늘의 3분 복습 미션", en: "Today's three-minute review" },
         body: { ko: "미션 설명", en: "What to do" },
         steps: [ { ko: "단계 1", en: "Step 1" }, { ko: "단계 2", en: "Step 2" } ]
       },

   [학생 추가 템플릿]
   "STUDENT02": {
     code: "STUDENT02",
     name: { ko: "이름", en: "Name" },
     native: { ko: "영어권", en: "English" },
     goal: { ko: "일상 회화 & 여행", en: "Everyday Conversation & Travel" },
     level: 2,                       // 1~9 (1~3 초급, 4~6 중급, 7~9 고급)
     totalLessons: 1,
     lessonFormat: { ko: "주 1회 · 50분", en: "Weekly · 50 min" },
     startedAt: "2026-12-05",
     teacher: { ko: "다솔 쌤", en: "Dasol" },
     diagnostic: {
       date: "2026-12-05",
       session: { ko: "1회차", en: "Lesson 1" },
       scores: { pronunciation: 3, vocabulary: 3, sentences: 2, listening: 3, fluency: 2 },
       comments: {
         pronunciation: { ko: "한 줄 코멘트", en: "One-line comment" },
         vocabulary:    { ko: "", en: "" },
         sentences:     { ko: "", en: "" },
         listening:     { ko: "", en: "" },
         fluency:       { ko: "", en: "" }
       },
       utterances: [
         { student: "학생이 한 말", studentEn: "English gloss",
           teacher: "교정한 말", teacherEn: "English gloss",
           note: { ko: "왜 고쳤는지", en: "Why" } }
       ],
       strength: { title: { ko: "강점 한 가지", en: "What already works" },
                   body:  { ko: "설명", en: "Explanation" } },
       plan: [ { week: "W1", title: { ko: "", en: "" }, body: { ko: "", en: "" } } ],
       diagnosisHeadline: null,   // 선택 — 위 주석 참고
       roadmap: [],               // 선택 — 지금/4주 후/12주 후
       firstMission: null         // 선택 — 3분 복습 미션
     },
     monthly: null,
     quarterly: null
   }
   ============================================================ */

window.PORTAL_DATA = {
  updatedAt: "2026-12-05",

  brand: {
    ko: "다솔 한국어",
    en: "DASOL KOREAN",
    headline: "말이 트이는\n순간을, 기록합니다.",
    headlineEn: "A record of the moment your Korean starts to flow.",
    intro:
      "첫 수업의 진단부터 한 달, 분기마다 쌓이는 성장까지.\n학생 한 명의 기록을 한 페이지에 담았습니다.",
    introEn:
      "From the first diagnostic to a month and a quarter of growth — one student's record, on one page."
  },

  skills: [
    { key: "pronunciation", ko: "발음·억양", en: "Pronunciation", short: "발음" },
    { key: "vocabulary", ko: "어휘력", en: "Vocabulary", short: "어휘" },
    { key: "sentences", ko: "문장 구성", en: "Sentence Building", short: "문장" },
    { key: "listening", ko: "듣기 이해", en: "Listening", short: "듣기" },
    { key: "fluency", ko: "말하기 유창성", en: "Speaking Fluency", short: "말하기" }
  ],

  levels: [
    { level: 1, ko: "초급 1", en: "Beginner 1" },
    { level: 2, ko: "초급 2", en: "Beginner 2" },
    { level: 3, ko: "초급 3", en: "Beginner 3" },
    { level: 4, ko: "중급 1", en: "Intermediate 1" },
    { level: 5, ko: "중급 2", en: "Intermediate 2" },
    { level: 6, ko: "중급 3", en: "Intermediate 3" },
    { level: 7, ko: "고급 1", en: "Advanced 1" },
    { level: 8, ko: "고급 2", en: "Advanced 2" },
    { level: 9, ko: "고급 3", en: "Advanced 3" }
  ],

  /* 로그인 화면에 안내되는 체험용 코드 */
  samples: ["DEMO01", "DEMO02", "DEMO03", "DEMO04"],

  students: {
    /* ------------------------------------------------------------
       DEMO01 · 3개월 차 학생 (진단 + 한 달 + 분기 모두 있음)
       ------------------------------------------------------------ */
    DEMO01: {
      code: "DEMO01",
      name: { ko: "엠마 윌슨", en: "Emma Wilson" },
      native: { ko: "영어권 · 호주", en: "English · Australia" },
      goal: { ko: "일상 회화 & 여행", en: "Everyday Conversation & Travel" },
      level: 5,
      totalLessons: 13,
      lessonFormat: { ko: "주 1회 · 50분", en: "Weekly · 50 min" },
      startedAt: "2026-09-07",
      teacher: { ko: "다솔 쌤", en: "Dasol" },

      /* 복습 게임 단어 — game.html?code=DEMO01 의 ‘선생님 수업 단어’로 나옵니다.
         이 리포트의 여행·일상 어휘와 수업에서 고친 표현들. */
      gameWords: [
        { ko: "홍대", en: "Hongdae" },
        { ko: "매운 음식", en: "spicy food" },
        { ko: "주말", en: "weekend" },
        { ko: "식당", en: "restaurant" },
        { ko: "숙소", en: "accommodation" },
        { ko: "공항", en: "airport" },
        { ko: "바빠서요", en: "because I'm busy (soft refusal)" },
        { ko: "갈래요?", en: "want to go? (light invitation)" },
        { ko: "맛있더라고요", en: "it was delicious (I found)" }
      ],

      diagnostic: {
        date: "2026-09-07",
        session: { ko: "1회차", en: "Lesson 1" },
        level: 4,                     // 이 진단은 중급 1 기준 (분기 리포트에서 중급 2 로 승급)
        scores: { pronunciation: 2, vocabulary: 3, sentences: 2, listening: 3, fluency: 2 },
        summary: {
          ko: "기초 대화는 충분히 가능해요. 다음 한 달은 ‘문장을 잇는 힘’ 한 가지에 집중합니다.",
          en: "Everyday conversation already works. The next month focuses on one thing: joining sentences together."
        },
        diagnosisHeadline: {
          learnerType: {
            ko: "아는 건 많은데, 말끝이 끊기는 타입",
            en: "Knows a lot — but pauses at every sentence ending"
          },
          bottleneck: {
            ko: "딱 한 가지 병목 — 연결어미 (-아서 / -는데 / -지만)",
            en: "One bottleneck: connective endings (-아서 / -는데 / -지만)"
          },
          prescription: {
            ko: "새 단어를 더 외우지 않습니다. 이미 아는 두 문장을 연결어미 셋으로 붙이는 연습만 하면, 한 달 안에 세 문장이 한 호흡에 나옵니다.",
            en: "No new vocabulary for now. Join two sentences you already know with three endings, and within a month three sentences come out in one breath."
          }
        },
        roadmap: [
          {
            period: { ko: "지금 · 1회차", en: "Now · Lesson 1" },
            title: { ko: "문장 하나씩, 정확하게", en: "One accurate sentence at a time" },
            body: {
              ko: "여행·일상 어휘는 충분해요. 다만 한 문장을 끝내고 다음 문장을 생각하느라, 문장 사이가 끊깁니다.",
              en: "Travel and daily vocabulary are enough. The pause comes between sentences, not inside them."
            }
          },
          {
            period: { ko: "4주 후 · 한 달", en: "In 4 weeks · One month" },
            title: { ko: "두 문장이 한 호흡에", en: "Two sentences in one breath" },
            body: {
              ko: "연결어미 셋으로 문장을 잇고, 30초 동안 멈추지 않고 말해요. 한 달 리포트에서 같은 문장의 전후를 나란히 비교합니다.",
              en: "Link sentences with three endings and speak for thirty seconds without stopping — then compare the same sentence side by side."
            }
          },
          {
            period: { ko: "12주 후 · 분기", en: "In 12 weeks · A quarter" },
            title: { ko: "여행지에서 혼자 3분 대화", en: "Three minutes on your own abroad" },
            body: {
              ko: "식당 주문부터 숙소 문의까지, 대본 없이 대화해요. 듣기는 자연 속도에서도 숫자와 시간을 놓치지 않습니다.",
              en: "From ordering to asking at the hotel, without a script — and numbers and times stop slipping past at natural speed."
            }
          }
        ],
        firstMission: {
          title: { ko: "오늘의 3분 복습 미션", en: "Today’s three-minute review" },
          body: {
            ko: "오늘 고친 세 문장을 소리 내어 한 번씩 읽고, 음성 메시지로 보내 주세요. 문법보다 ‘끊기지 않기’만 봅니다.",
            en: "Read today’s three corrected sentences aloud once each, then send them as a voice message. We look at not stopping, not grammar."
          },
          steps: [
            { ko: "‘갔는데 … 많더라고요’ 한 번 읽기", en: "Read “갔는데 … 많더라고요” once" },
            { ko: "‘못 먹어서요’로 부탁해 보기", en: "Make the request with “못 먹어서요”" },
            { ko: "세 문장을 이어 30초 말하기", en: "Say the three in a row for thirty seconds" }
          ]
        },
        comments: {
          pronunciation: {
            ko: "받침과 ‘ㅡ/ㅜ’에서 잠깐 멈추지만, 문장 전체의 억양은 이미 자연스러워요.",
            en: "Pauses on final consonants and the ㅡ/ㅜ pair, but the melody of a whole sentence is already natural."
          },
          vocabulary: {
            ko: "여행·일상 어휘는 풍부해요. 다만 감정과 의견을 말하는 형용사가 아직 몇 개로 한정돼 있어요.",
            en: "Rich travel and daily vocabulary; the adjectives for opinions and feelings are still a small set."
          },
          sentences: {
            ko: "문장을 ‘그리고/그런데’로 이어 붙이는 습관이 있어요. 연결어미(-아서, -는데, -지만)로 바꾸는 연습이 필요해요.",
            en: "Tends to chain clauses with 그리고 / 그런데. Practice with connective endings (-아서, -는데, -지만) will open this up."
          },
          listening: {
            ko: "또박또박 말하면 거의 다 알아들어요. 자연 속도에서는 숫자와 시간 표현을 놓쳐요.",
            en: "Understands almost everything said clearly; at natural speed, numbers and times slip past."
          },
          fluency: {
            ko: "좋은 문장을 만들어도 말끝마다 멈춰서 생각해요. 세 문장을 이어 말하는 것이 첫 목표예요.",
            en: "Builds good sentences but stops to think at the end of each one. Three sentences in a row is the first goal."
          }
        },
        utterances: [
          {
            student: "어제 친구랑 홍대에 갔어요. 근데 사람이 너무 많아요.",
            studentEn: "I went to Hongdae with a friend yesterday. But there are too many people.",
            teacher: "어제 친구랑 홍대에 갔는데, 사람이 너무 많더라고요.",
            teacherEn: "I went to Hongdae with a friend yesterday, and there were so many people.",
            note: {
              ko: "과거 이야기 중간에 현재형이 나오면 듣는 사람이 헷갈려요. 직접 보고 알게 된 일은 ‘-더라고요’로 전하면 훨씬 자연스워요.",
              en: "A present-tense verb inside a past story confuses the listener. For something you saw yourself, ‘-더라고요’ sounds far more natural."
            }
          },
          {
            student: "이 식당은 맛있어요? 저는 매운 음식을 잘 못 먹어요.",
            studentEn: "Is this restaurant good? I can't eat spicy food well.",
            teacher: "이 식당 맛있어요? 저는 매운 음식을 잘 못 먹어서요.",
            teacherEn: "Is this restaurant good? I'm not very good with spicy food, you see.",
            note: {
              ko: "‘-어서요’를 붙이면 거절이 훨씬 부드러워져요. 주문할 때 바로 써먹을 수 있는 표현이에요.",
              en: "Adding ‘-어서요’ softens a refusal — the phrase to have ready when you order."
            }
          },
          {
            student: "내일 시간이 있으면 우리 같이 갈까요? 저는 좋아요.",
            studentEn: "If you have time tomorrow, shall we go together? I'm fine with it.",
            teacher: "내일 시간 있으면 같이 갈래요? 저는 좋아요.",
            teacherEn: "If you have time tomorrow, want to go together? I'm in.",
            note: {
              ko: "‘-을까요?’는 제안, ‘-을래요?’는 가볍게 권하는 말이에요. 친구 사이에서는 ‘-을래요?’가 더 편안하게 들려요.",
              en: "‘-을까요?’ proposes; ‘-을래요?’ invites more lightly and sounds easier between friends."
            }
          }
        ],
        strength: {
          title: { ko: "들은 표현을 바로 따라 쓰는 힘", en: "You reuse what you hear, immediately" },
          body: {
            ko: "수업 중에 새로 나온 표현을 다음 문장에서 바로 써 봤어요. 이건 혼자서는 만들기 어려운 습관이라, 이번 3개월의 가장 단단한 바탕이 됐어요.",
            en: "You tried each new expression in your very next sentence. That habit is hard to build alone, and it became the firmest ground for these three months."
          }
        },
        plan: [
          {
            week: "W1",
            title: { ko: "연결어미 셋으로 말 잇기", en: "Link sentences with three endings" },
            body: { ko: "짧은 두 문장을 ‘-아서 / -는데 / -지만’으로 붙이기. 수업마다 다섯 문장씩.", en: "Join two short sentences with -아서 / -는데 / -지만; five a lesson." }
          },
          {
            week: "W2",
            title: { ko: "과거 이야기 시제 고정", en: "Keep a past story in the past" },
            body: { ko: "주말에 한 일을 세 문장으로, 전부 과거형으로 말하기.", en: "Tell your weekend in three sentences, all in the past tense." }
          },
          {
            week: "W3",
            title: { ko: "여행 상황 역할극", en: "Travel role-play" },
            body: { ko: "공항·식당·택시. 대본 없이 상황만 주고 대화하기.", en: "Airport, restaurant, taxi — no script, just the situation." }
          },
          {
            week: "W4",
            title: { ko: "60초 멈추지 않고 말하기", en: "Sixty seconds without stopping" },
            body: { ko: "녹음해서 함께 듣고, 멈춘 지점만 다시 말해 보기.", en: "Record it, listen together, and retry only where you stopped." }
          }
        ]
      },

      monthly: {
        date: "2026-10-05",
        session: { ko: "5회차", en: "Lesson 5" },
        stats: [
          { value: "4", label: { ko: "수업", en: "lessons" } },
          { value: "23", label: { ko: "새 표현", en: "new expressions" } },
          { value: "18", label: { ko: "교정 포인트", en: "corrections" } }
        ],
        compare: [
          {
            before: "어제 친구랑 홍대에 갔어요. 근데 사람이 너무 많아요.",
            after: "어제 친구랑 홍대에 갔는데, 사람이 진짜 많더라고요.",
            note: {
              ko: "과거 이야기 안에서 시제가 더 이상 흔들리지 않아요.",
              en: "Your tense no longer slips inside a past story."
            }
          },
          {
            before: "이거 얼마예요? 좀 비싸요.",
            after: "이거 얼마예요? 조금 비싼데, 다른 색도 있어요?",
            note: {
              ko: "‘-는데’로 한마디 덧붙이고 질문까지 이어 가는 게 자연스러워졌어요.",
              en: "You now add a comment and a question in one breath with -는데."
            }
          },
          {
            before: "저는 매운 음식 잘 못 먹어요. 그래서 안 매운 걸로 주세요.",
            after: "저는 매운 걸 잘 못 먹어서요, 안 매운 걸로 주시겠어요?",
            note: {
              ko: "부탁할 때 ‘-어서요’와 ‘-시겠어요?’를 함께 쓸 수 있게 됐어요.",
              en: "Requests now use -어서요 together with -시겠어요?."
            }
          }
        ],
        mastered: [
          {
            expression: "-(으)ㄴ/는데",
            meaning: { ko: "배경을 깔고 화제를 트는 말", en: "sets the scene, then turns the topic" },
            example: "어제 갔는데, 문이 닫혔더라고요."
          },
          {
            expression: "-더라고요",
            meaning: { ko: "내가 직접 보고 알게 된 일", en: "something you saw and learned yourself" },
            example: "생각보다 훨씬 맛있더라고요."
          },
          {
            expression: "-아/어서요",
            meaning: { ko: "부드러운 이유, 부드러운 거절", en: "a soft reason or refusal" },
            example: "지금은 좀 바빠서요."
          },
          {
            expression: "-(으)ㄹ래요?",
            meaning: { ko: "가볍게 권하는 제안", en: "a light invitation" },
            example: "같이 갈래요?"
          },
          {
            expression: "-시겠어요?",
            meaning: { ko: "정중하게 부탁하기", en: "a polite request" },
            example: "물 좀 주시겠어요?"
          }
        ],
        missions: [
          {
            title: { ko: "여행에서 쓸 30문장 만들기", en: "Write 30 travel sentences" },
            body: {
              ko: "공항·호텔·식당에서 쓸 문장을 한국어로 30개 적어 오기. 다음 수업에서 실제 대화로 확인해요.",
              en: "Write 30 sentences for the airport, hotel and restaurant. Next lesson we act them out."
            }
          },
          {
            title: { ko: "하루 1분 한국어 일기", en: "One minute of Korean a day" },
            body: {
              ko: "매일 1분씩 오늘 있었던 일을 말로 녹음하기. 문법보다 ‘멈추지 않기’가 목표예요.",
              en: "Record one minute a day about your day. The goal is not stopping, not perfect grammar."
            }
          }
        ]
      },

      quarterly: {
        date: "2026-11-30",
        session: { ko: "13회차", en: "Lesson 13" },
        levelUp: { from: 4, to: 5 },   // 중급 1 → 중급 2, 이 분기부터 새 단계 기준
        scores: { pronunciation: 4, vocabulary: 4, sentences: 4, listening: 4, fluency: 3 },
        summary: {
          ko: [
            "9월에 “어제 친구랑 홍대에 갔어요. 근데 사람이 너무 많아요.”라고 말하던 학생이, 11월에는 “어제 친구랑 홍대에 갔는데, 사람이 진짜 많더라고요.”라고 말합니다. 문장이 길어진 게 아니라, 문장 사이가 이어졌어요.",
            "13번의 수업 동안 여행·일상·직장 세 가지 상황을 다뤘고, 학생이 스스로 만든 문장 78개를 함께 고쳤습니다. 듣기는 이제 자연 속도에서도 숫자와 시간을 놓치지 않고, 말하기는 60초를 멈추지 않고 이어 갑니다."
          ],
          en: [
            "In September Emma said, “어제 친구랑 홍대에 갔어요. 근데 사람이 너무 많아요.” By November: “어제 친구랑 홍대에 갔는데, 사람이 진짜 많더라고요.” The sentences did not simply get longer — they began to connect.",
            "Across 13 lessons we worked through travel, daily life and work, and rewrote 78 sentences she built herself. She now catches numbers and times at natural speed, and can speak for sixty seconds without stopping."
          ]
        },
        totals: [
          { value: "13", label: { ko: "수업", en: "lessons" } },
          { value: "78", label: { ko: "함께 고친 문장", en: "sentences rewritten" } },
          { value: "41", label: { ko: "익힌 표현", en: "expressions learned" } }
        ],
        roadmap: [
          {
            period: { ko: "2027년 1월", en: "January 2027" },
            title: { ko: "듣기 속도 올리기", en: "Lift the listening speed" },
            body: {
              ko: "뉴스·드라마 30초 클립으로 숫자·시간·이름 받아쓰기. 주 2회, 10분 숙제.",
              en: "Dictate numbers, times and names from 30-second news and drama clips; 10 minutes, twice a week."
            }
          },
          {
            period: { ko: "2027년 2월", en: "February 2027" },
            title: { ko: "이유 있는 의견 말하기", en: "Opinions with reasons" },
            body: {
              ko: "‘왜냐하면’ 없이도 이유를 말하는 연습. 3분 스피치 한 번.",
              en: "Give a reason without saying 왜냐하면; one three-minute talk."
            }
          },
          {
            period: { ko: "2027년 3월", en: "March 2027" },
            title: { ko: "여행 실전 프로젝트", en: "A real trip, planned in Korean" },
            body: {
              ko: "3박 4일 일정을 한국어로 짜고, 숙소·식당 예약 전화를 연습해요.",
              en: "Plan a four-day trip in Korean, then practise the booking calls for the hotel and the restaurant."
            }
          }
        ]
      }
    },

    /* ------------------------------------------------------------
       DEMO02 · 2개월 차 학생 (진단 + 한 달만 있음 / 분기 준비 중)
       ------------------------------------------------------------ */
    DEMO02: {
      code: "DEMO02",
      name: { ko: "사토 유키", en: "Yuki Sato" },
      native: { ko: "일본어권 · 일본", en: "Japanese · Japan" },
      goal: { ko: "K-드라마 & 일상 회화", en: "K-Drama & Daily Conversation" },
      level: 8,
      totalLessons: 6,
      lessonFormat: { ko: "주 1회 · 50분", en: "Weekly · 50 min" },
      startedAt: "2026-10-26",
      teacher: { ko: "다솔 쌤", en: "Dasol" },

      /* 복습 게임 단어 — game.html?code=DEMO02 의 ‘선생님 수업 단어’로 나옵니다.
         K-드라마·일상 회화 수업의 장소 조사와 ‘-는 걸 좋아해요’ 표현. */
      gameWords: [
        { ko: "도쿄", en: "Tokyo" },
        { ko: "드라마", en: "drama" },
        { ko: "조용한 카페", en: "quiet cafe" },
        { ko: "친구를 만나다", en: "to meet a friend" },
        { ko: "공부하는 걸 좋아해요", en: "I like studying" },
        { ko: "따뜻했어요", en: "it was warm" },
        { ko: "하루에 한 편", en: "one episode a day" },
        { ko: "자막 없이", en: "without subtitles" }
      ],

      diagnostic: {
        date: "2026-10-26",
        session: { ko: "1회차", en: "Lesson 1" },
        scores: { pronunciation: 3, vocabulary: 3, sentences: 2, listening: 3, fluency: 2 },
        summary: {
          ko: "듣고 이해하는 힘은 이미 좋아요. 조사와 문장 틀만 잡으면 말이 빨라집니다.",
          en: "Comprehension is already strong; particles and sentence frames are what will speed up your speech."
        },
        diagnosisHeadline: {
          learnerType: {
            ko: "들은 건 기억나는데, 문장이 바로 안 나오는 타입",
            en: "Remembers what she hears, but the sentence won’t start"
          },
          bottleneck: {
            ko: "딱 한 가지 병목 — 조사 ‘에 / 에서’와 문장 틀 (-는 걸 좋아해요)",
            en: "One bottleneck: the particles 에 / 에서 and the frame -는 걸 좋아해요"
          },
          prescription: {
            ko: "드라마에서 주운 표현을 그대로 쌓아 두지 않습니다. 조사 하나와 문장 틀 하나로 정리하면, 말을 시작하기까지의 망설임이 확 줄어요.",
            en: "We stop stacking drama lines and set them into one particle and one frame — and the hesitation before speaking shrinks fast."
          }
        },
        roadmap: [
          {
            period: { ko: "지금 · 1회차", en: "Now · Lesson 1" },
            title: { ko: "단어는 많은데, 문장 전에 멈춤", en: "Plenty of words, a pause before each sentence" },
            body: {
              ko: "드라마에서 들은 표현을 많이 알고 있어요. 다만 문장을 시작하기 전에 오래 생각합니다.",
              en: "A wide store of drama expressions — but a long pause before each sentence begins."
            }
          },
          {
            period: { ko: "4주 후 · 한 달", en: "In 4 weeks · One month" },
            title: { ko: "조사 하나, 틀 하나로 바로 말하기", en: "One particle, one frame, straight into speech" },
            body: {
              ko: "‘에 / 에서’를 구분하고 ‘-는 걸 좋아해요’로 취향을 말해요. 질문을 받고 3초 안에 대답하는 연습까지.",
              en: "Tell 에 from 에서 and give your taste with -는 걸 좋아해요 — then answer within three seconds."
            }
          },
          {
            period: { ko: "12주 후 · 분기", en: "In 12 weeks · A quarter" },
            title: { ko: "드라마 한 장면, 자막 없이", en: "A drama scene, no subtitles" },
            body: {
              ko: "좋아하는 30초 장면을 자막 없이 따라 말하고, 일상 대화를 2분간 끊기지 않고 이어 갑니다.",
              en: "Shadow a thirty-second scene without subtitles, and keep a daily conversation going for two minutes."
            }
          }
        ],
        firstMission: {
          title: { ko: "오늘의 3분 복습 미션", en: "Today’s three-minute review" },
          body: {
            ko: "오늘 고친 두 문장을 소리 내어 읽고, 좋아하는 것 한 가지를 ‘-는 걸 좋아해요’로 새로 만들어 음성 메시지로 보내 주세요.",
            en: "Read today’s two corrected sentences aloud, then make one new sentence about something you like with -는 걸 좋아해요 and send it as a voice message."
          },
          steps: [
            { ko: "‘도쿄에서 만났어요’로 한 문장 읽기", en: "Read the sentence with “도쿄에서 만났어요”" },
            { ko: "‘-는 걸 좋아해요’로 내 취향 한 문장", en: "One sentence about your taste with -는 걸 좋아해요" },
            { ko: "두 문장을 이어 30초 말하기", en: "Say both in a row for thirty seconds" }
          ]
        },
        comments: {
          pronunciation: {
            ko: "박자와 억양이 한국어와 잘 맞아요. ‘ㅓ/ㅗ’와 된소리만 잡으면 훨씬 또렷해져요.",
            en: "Rhythm and intonation sit close to Korean already; ㅓ/ㅗ and tense consonants are the last edges."
          },
          vocabulary: {
            ko: "드라마에서 들은 표현을 많이 알고 있어요. 대신 뜻을 정확히 모르고 쓰는 말이 몇 개 있어요.",
            en: "A wide store of expressions picked up from dramas — a few are used without quite the right meaning."
          },
          sentences: {
            ko: "조사 ‘에/에서’가 자주 바뀌어요. 장소에 머무는지, 움직이는지로 구분하면 정리돼요.",
            en: "에 and 에서 swap places often; the difference between staying and moving sorts it out."
          },
          listening: {
            ko: "천천히 말하면 정확해요. 두 사람이 겹쳐 말할 때 놓치는 부분이 있어요.",
            en: "Accurate at a slower pace; loses a little when two people speak over each other."
          },
          fluency: {
            ko: "하고 싶은 말은 분명한데, 문장을 시작하기 전에 오래 생각해요.",
            en: "The intention is clear, but there is a long pause before each sentence starts."
          }
        },
        utterances: [
          {
            student: "주말에 도쿄에 친구를 만났어요.",
            studentEn: "I met a friend to Tokyo on the weekend.",
            teacher: "주말에 도쿄에서 친구를 만났어요.",
            teacherEn: "I met a friend in Tokyo on the weekend.",
            note: {
              ko: "만나다·공부하다처럼 그 장소에서 하는 일에는 ‘에서’를 써요. ‘에’는 가는 곳에 써요.",
              en: "For something you do at a place — meet, study — use 에서. 에 marks where you go."
            }
          },
          {
            student: "한국 드라마를 보는 것이 좋아요. 그래서 한국어를 공부해요.",
            studentEn: "I like watching Korean dramas. So I study Korean.",
            teacher: "한국 드라마 보는 걸 좋아해서 한국어를 공부해요.",
            teacherEn: "I study Korean because I like watching K-dramas.",
            note: {
              ko: "‘-는 걸 좋아하다’가 훨씬 자연스럽고, 이유는 ‘-아서’로 한 문장에 담을 수 있어요.",
              en: "‘-는 걸 좋아하다’ is the natural form, and -아서 folds the reason into one sentence."
            }
          }
        ],
        strength: {
          title: { ko: "들은 것을 오래 기억하는 힘", en: "You remember what you hear" },
          body: {
            ko: "드라마에서 들은 대사를 수업에서 그대로 인용했어요. 이 기억력이 있으면 새 표현이 금방 내 말이 됩니다.",
            en: "You quoted drama lines in class from memory. With that recall, new expressions become yours quickly."
          }
        },
        plan: [
          {
            week: "W1",
            title: { ko: "장소 조사 정리", en: "Sort out place particles" },
            body: { ko: "에 / 에서 / 에게를 상황 카드로 구분하기.", en: "Sort 에 / 에서 / 에게 with situation cards." }
          },
          {
            week: "W2",
            title: { ko: "좋아하는 것 말하기", en: "Talk about what you like" },
            body: { ko: "‘-는 걸 좋아해요’로 취향 5문장 만들기.", en: "Five sentences about your taste with -는 걸 좋아해요." }
          },
          {
            week: "W3",
            title: { ko: "드라마 한 장면 따라 말하기", en: "Shadow one drama scene" },
            body: { ko: "30초 장면을 대사 없이 따라 말하기.", en: "Shadow a 30-second scene without the subtitle." }
          },
          {
            week: "W4",
            title: { ko: "질문에 바로 답하기", en: "Answer without the pause" },
            body: { ko: "생각할 시간 없이 3초 안에 대답하는 연습.", en: "Answer within three seconds, no thinking time." }
          }
        ]
      },

      monthly: {
        date: "2026-11-23",
        session: { ko: "5회차", en: "Lesson 5" },
        stats: [
          { value: "4", label: { ko: "수업", en: "lessons" } },
          { value: "19", label: { ko: "새 표현", en: "new expressions" } },
          { value: "12", label: { ko: "교정 포인트", en: "corrections" } }
        ],
        compare: [
          {
            before: "주말에 도쿄에 친구를 만났어요.",
            after: "주말에 도쿄에서 친구를 만났는데, 생각보다 따뜻했어요.",
            note: {
              ko: "장소 조사가 잡혔고, ‘-는데’로 한 문장이 더 붙었어요.",
              en: "The particle is right, and one more clause arrives with -는데."
            }
          },
          {
            before: "한국 드라마를 보는 것이 좋아요.",
            after: "한국 드라마 보는 걸 좋아해서, 요즘 하루에 한 편씩 봐요.",
            note: {
              ko: "취향과 습관을 한 문장에 담을 수 있게 됐어요.",
              en: "Taste and habit now fit into a single sentence."
            }
          }
        ],
        mastered: [
          {
            expression: "-에서",
            meaning: { ko: "그 장소에서 하는 일", en: "things done at a place" },
            example: "도쿄에서 친구를 만났어요."
          },
          {
            expression: "-는 걸 좋아해요",
            meaning: { ko: "취향 말하기", en: "saying what you like" },
            example: "조용한 카페에서 공부하는 걸 좋아해요."
          },
          {
            expression: "-아/어서",
            meaning: { ko: "이유와 순서", en: "reason and sequence" },
            example: "바빠서 못 갔어요."
          }
        ],
        missions: [
          {
            title: { ko: "드라마 대사 10개 받아쓰기", en: "Write down ten drama lines" },
            body: {
              ko: "좋아하는 장면에서 대사 10줄을 듣고 받아쓰기. 모르는 단어는 뜻 대신 상황으로 메모해요.",
              en: "Listen and write ten lines from a scene you love; note unknown words by situation, not translation."
            }
          }
        ]
      },

      quarterly: null
    },

    /* ------------------------------------------------------------
       DEMO03 · 첫 수업만 끝난 학생 (진단만 있음)
       ------------------------------------------------------------ */
    DEMO03: {
      code: "DEMO03",
      name: { ko: "카를루스 멘데스", en: "Carlos Mendes" },
      native: { ko: "포르투갈어권 · 브라질", en: "Portuguese · Brazil" },
      goal: { ko: "비즈니스 한국어", en: "Business Korean" },
      level: 1,
      totalLessons: 2,
      lessonFormat: { ko: "주 2회 · 40분", en: "Twice a week · 40 min" },
      startedAt: "2026-12-01",
      teacher: { ko: "다솔 쌤", en: "Dasol" },

      /* 복습 게임 단어 — game.html?code=DEMO03 의 ‘선생님 수업 단어’로 나옵니다.
         비즈니스 한국어 첫 4주의 회의·보고서 단어와 ‘-입니다 / -해요’ 틀. */
      gameWords: [
        { ko: "회의", en: "meeting" },
        { ko: "보고서", en: "report" },
        { ko: "일정", en: "schedule" },
        { ko: "회사", en: "company" },
        { ko: "몇 시예요?", en: "what time is it?" },
        { ko: "세 시", en: "three o'clock" },
        { ko: "괜찮습니다", en: "that's fine (polite)" },
        { ko: "보고서를 쓰다", en: "to write a report" }
      ],

      diagnostic: {
        date: "2026-12-01",
        session: { ko: "1회차", en: "Lesson 1" },
        scores: { pronunciation: 2, vocabulary: 2, sentences: 1, listening: 2, fluency: 1 },
        summary: {
          ko: "업무 어휘는 이미 준비되어 있어요. 두 가지 문장 틀로 말문을 여는 4주입니다.",
          en: "The work vocabulary is already there. Four weeks of two sentence frames opens the speaking."
        },
        diagnosisHeadline: {
          learnerType: {
            ko: "단어는 준비됐는데, 문장으로 묶는 데서 멈추는 타입",
            en: "The words are ready; joining them into a sentence is where it stops"
          },
          bottleneck: {
            ko: "딱 한 가지 병목 — 두 문장 틀 (-입니다 / -해요)",
            en: "One bottleneck: two sentence frames (-입니다 / -해요)"
          },
          prescription: {
            ko: "업무 단어는 이미 충분합니다. 새 단어 대신 ‘-입니다 / -해요’ 두 틀에 단어를 끼워 넣는 연습부터 — 4주면 회의에서 세 문장이 나옵니다.",
            en: "The work vocabulary is already there. We slot words into two frames, -입니다 and -해요; in four weeks, three sentences in a meeting."
          }
        },
        roadmap: [
          {
            period: { ko: "지금 · 1회차", en: "Now · Lesson 1" },
            title: { ko: "단어는 많은데, 문장이 안 됨", en: "Words yes, sentences not yet" },
            body: {
              ko: "회의·보고서 단어는 알고 있어요. 다만 단어를 나열할 뿐, 문장으로 묶지 못합니다.",
              en: "Meeting and report words are there — but they come out as a list, not a sentence."
            }
          },
          {
            period: { ko: "4주 후 · 한 달", en: "In 4 weeks · One month" },
            title: { ko: "두 틀로 열 문장", en: "Ten sentences from two frames" },
            body: {
              ko: "‘-입니다 / -해요’로 자기소개와 업무를 10문장. 받침 소리도 또렷해집니다.",
              en: "Ten sentences about yourself and your work with -입니다 and -해요 — and clearer final consonants."
            }
          },
          {
            period: { ko: "12주 후 · 분기", en: "In 12 weeks · A quarter" },
            title: { ko: "회의에서 3문장 보고", en: "A three-sentence update in a meeting" },
            body: {
              ko: "오늘 한 일·진행 상황·다음 할 일을 3문장으로 말하고, 회의 표현 30개를 씁니다.",
              en: "What you did, where it stands, what comes next — three sentences, with thirty meeting phrases in hand."
            }
          }
        ],
        firstMission: {
          title: { ko: "오늘의 3분 복습 미션", en: "Today’s three-minute review" },
          body: {
            ko: "오늘 고친 두 문장을 소리 내어 읽고, 내 일을 ‘-해요’로 세 문장 만들어 음성 메시지로 보내 주세요.",
            en: "Read today’s two corrected sentences aloud, then say three sentences about your work with -해요 and send them as a voice message."
          },
          steps: [
            { ko: "‘보고서 쓰는 일을 좋아해요’ 읽기", en: "Read “보고서 쓰는 일을 좋아해요”" },
            { ko: "‘저는 회사에서 일해요’ 읽기", en: "Read “저는 회사에서 일해요”" },
            { ko: "내 일을 세 문장으로 말하기", en: "Say three sentences about your work" }
          ]
        },
        comments: {
          pronunciation: {
            ko: "비모음과 받침이 겹치면 소리가 뭉개져요. 낱말 단위로 끊어 읽는 연습부터 시작해요.",
            en: "Nasal vowels plus final consonants blur together; start by reading word by word."
          },
          vocabulary: {
            ko: "업무 단어(회의, 보고서, 일정)는 이미 알아요. 일상 동사가 비어 있어요.",
            en: "Work words — 회의, 보고서, 일정 — are already there; everyday verbs are the gap."
          },
          sentences: {
            ko: "문장을 만들기보다 단어를 나열하는 단계예요. ‘-입니다 / -해요’ 두 가지로 문장 틀을 잡아요.",
            en: "At the stage of listing words rather than building sentences; two frames, -입니다 and -해요, will carry a lot."
          },
          listening: {
            ko: "또박또박한 안내 방송은 알아들어요. 회의 속도에서는 첫 단어만 잡혀요.",
            en: "Clear announcements come through; in a meeting only the first word lands."
          },
          fluency: {
            ko: "아직 한 문장을 끝까지 말하기 어려워해요. 짧게라도 끝맺는 연습이 먼저예요.",
            en: "Finishing one sentence is still hard; finishing short ones comes first."
          }
        },
        utterances: [
          {
            student: "저는 회사에서 일해요. 보고서 좋아요.",
            studentEn: "I work at a company. Report good.",
            teacher: "저는 회사에서 일해요. 보고서 쓰는 일을 좋아해요.",
            teacherEn: "I work at a company. I like writing reports.",
            note: {
              ko: "좋아하는 대상에는 ‘-는 일을/것을’을 붙여요. 단어 두 개를 문장으로 묶는 연습부터.",
              en: "Liking takes an object like ‘-는 일을’; the first step is joining two words into one sentence."
            }
          },
          {
            student: "내일 회의는 몇 시예요? 저는 3시 괜찮아요.",
            studentEn: "What time is tomorrow's meeting? Three o'clock is okay for me.",
            teacher: "내일 회의는 몇 시예요? 저는 세 시면 괜찮습니다.",
            teacherEn: "What time is tomorrow's meeting? Three o'clock works for me.",
            note: {
              ko: "시간 뒤에 ‘-면’을 붙이면 조건이 돼요. 업무 상황에서는 ‘괜찮습니다’로 끝을 조금 더 정중하게.",
              en: "‘-면’ after a time makes it a condition; in a work setting close with 괜찮습니다."
            }
          }
        ],
        strength: {
          title: { ko: "필요한 말을 골라 쓰는 감각", en: "You pick the words that matter" },
          body: {
            ko: "문장은 아직 짧지만, 회의에서 실제로 쓸 단어를 정확히 골라 왔어요. 목표가 분명한 학생은 빠르게 늡니다.",
            en: "The sentences are short, but you bring exactly the words a meeting needs. A clear goal makes for fast progress."
          }
        },
        plan: [
          {
            week: "W1",
            title: { ko: "두 문장 틀", en: "Two sentence frames" },
            body: { ko: "‘-입니다 / -해요’로 자기소개와 업무 10문장.", en: "Ten sentences about yourself and your work with -입니다 / -해요." }
          },
          {
            week: "W2",
            title: { ko: "받침 소리 잡기", en: "Final consonants" },
            body: { ko: "받침 7소리로 끝나는 단어 30개 읽기.", en: "Read 30 words ending in the seven final sounds." }
          },
          {
            week: "W3",
            title: { ko: "회의 표현 10개", en: "Ten meeting phrases" },
            body: { ko: "시작·확인·정리 세 상황의 표현 익히기.", en: "Phrases for opening, checking and wrapping up." }
          },
          {
            week: "W4",
            title: { ko: "3문장 업무 보고", en: "A three-sentence update" },
            body: { ko: "오늘 한 일·진행 상황·다음 할 일을 3문장으로.", en: "What you did, where it stands, what is next — three sentences." }
          }
        ]
      },

      monthly: null,
      quarterly: null
    },

    /* ------------------------------------------------------------
       DEMO04 · 중국어 스피킹 1~4회차 누적 예시 (진단 + 4회차 누적 리포트)
       2026-12-04 1회(6분 17초) + 2026-12-05 3회(9분 32초 · 8분 40초 · 8분 42초)
       = 4회 · 33분 11초 실제 통화 기록 기반.
       초급 2(Lv.2) · 다섯 영역 · 실제 발화 3문장 · 4주 플랜 ·
       학습 타입·병목 처방 · 지금→4주→12주 타임라인 · 3분 복습 미션 ·
       1~4회차 문장 전후 비교 · 익힌 표현 6개 · 5회차 미션 2개.
       ------------------------------------------------------------ */
    DEMO04: {
      code: "DEMO04",
      name: { ko: "김다솔 (多帅) · 예시 04", en: "Dasol Kim (Duoshuai) · Demo 04" },
      native: { ko: "한국어권 · 한국", en: "Korean · Korea" },
      goal: { ko: "중국어 스피킹 (4회 누적)", en: "Chinese Speaking (4 Sessions)" },
      level: 2,
      totalLessons: 4,
      lessonFormat: { ko: "음성 통화 · 6~9분", en: "Voice call · 6–9 min" },
      startedAt: "2026-12-04",
      teacher: { ko: "하모 쌤 (哈莫)", en: "Hamo" },

      /* 복습 게임 단어 — game.html?code=DEMO04 의 ‘선생님 수업 단어’로 나옵니다.
         중국어 스피킹 1~4회차에서 막혔던 결혼·직업·음식·장소 단어. */
      gameWords: [
        { ko: "婚纱", en: "wedding dress (hūnshā)" },
        { ko: "军装", en: "army uniform (jūnzhuāng)" },
        { ko: "工作", en: "work, job (gōngzuò)" },
        { ko: "铁原", en: "Cheorwon (Tiěyuán)" },
        { ko: "生鱼片", en: "sashimi (shēngyúpiàn)" },
        { ko: "麻辣烫", en: "malatang (málàtàng)" },
        { ko: "稳定", en: "steady (wěndìng)" },
        { ko: "烦恼", en: "worries (fánnǎo)" },
        { ko: "我请客", en: "it's on me (wǒ qǐngkè)" },
        { ko: "退伍", en: "discharge (tuìwǔ)" }
      ],
      period: { value: "2", label: { ko: "일", en: "days" } },

      diagnostic: {
        date: "2026-12-04",
        session: { ko: "1회차 · 첫 진단", en: "Lesson 1 · First Diagnostic" },
        level: 2,
        scores: { pronunciation: 3.3, vocabulary: 2.8, sentences: 3.5, listening: 3.2, fluency: 3.6 },
        summary: {
          ko: "6분 17초 동안 결혼식 이야기를 끝까지 이어 갔어요. 비어 있는 건 문법이 아니라 결혼·직업·음식 단어입니다.",
          en: "Six minutes and seventeen seconds about your wedding day, carried to the end. What is missing is not grammar — it is the words for weddings, jobs and food."
        },
        diagnosisHeadline: {
          learnerType: {
            ko: "막혀도 우회해서 끝까지 말하는 ‘직진 소통형’",
            en: "The straight-through talker — blocked, she finds another way and finishes"
          },
          bottleneck: {
            ko: "딱 한 가지 병목 — 구체 명사·직업 단어(婚纱, 军装, 工作)가 비어 ‘那个’와 한국어가 섞이는 것",
            en: "One bottleneck: concrete nouns and job words (婚纱, 军装, 工作) are missing, so 那个 and Korean slip into the middle"
          },
          prescription: {
            ko: "문장 틀은 이미 잡혀 있어요. 자주 쓰는 일상·결혼·이동 단어만 채우면 한국어 없이 5분 이상 대화가 이어집니다.",
            en: "The frames are already there. Fill in the everyday, wedding and travel words you actually use, and the conversation runs five minutes without Korean."
          }
        },
        roadmap: [
          {
            period: { ko: "지금 · 1회차", en: "Now · Lesson 1" },
            title: { ko: "결혼식 이야기를 6분 동안 중국어로", en: "Six minutes of wedding day, in Chinese" },
            body: {
              ko: "하고 싶은 이야기는 분명해요. 다만 婚纱·军装 같은 단어가 비어 중간에 ‘那个’와 한국어가 들어갑니다. 문장을 잇는 틀(因为~所以~)은 이미 가지고 있어요.",
              en: "What you want to say is clear; 婚纱 and 军装 are missing, so 那个 and Korean fill the gaps. The linking frame 因为~所以~ is already yours."
            }
          },
          {
            period: { ko: "4주 후 · 한 달", en: "In 4 weeks · One month" },
            title: { ko: "생활 단어 30개로 5분 수다", en: "Five minutes of talk from thirty words" },
            body: {
              ko: "결혼·직업·음식·장소 단어 30개를 채우면, 한국어를 섞지 않고 일상 대화를 5분 이상 끌고 갑니다. 한 달 리포트에서 같은 세 문장의 전후를 나란히 비교해요.",
              en: "Thirty words for weddings, jobs, food and places keep a daily conversation going for five minutes without Korean — and the monthly report sets the same three sentences side by side."
            }
          },
          {
            period: { ko: "12주 후 · 분기", en: "In 12 weeks · A quarter" },
            title: { ko: "중급 1 — 了/过로 하루 통째로", en: "Intermediate 1 — a whole day with 了/过" },
            body: {
              ko: "과거 경험(了/过)과 이유를 자연스럽게 붙여, 결혼식·전역·이사 이야기를 통째로 중국어로 말합니다. 듣기는 소리가 겹치는 통화에서도 핵심을 잡습니다.",
              en: "Past experience with 了/过 joined to reasons, so a wedding, a discharge and fifteen moves come out whole in Chinese — with the key word caught even on a noisy line."
            }
          }
        ],
        firstMission: {
          title: { ko: "오늘의 3분 복습 미션", en: "Today’s three-minute review" },
          body: {
            ko: "통화에서 막혔던 세 단어를 소리 내어 세 번씩 읽어 주세요. 뜻보다 성조를 먼저 봅니다.",
            en: "Read the three words you stalled on aloud, three times each. Watch the tones before the meaning."
          },
          steps: [
            { ko: "婚纱 (hūnshā) — 웨딩드레스", en: "婚纱 (hūnshā) — wedding dress" },
            { ko: "军装 (jūnzhuāng) — 군복", en: "军装 (jūnzhuāng) — army uniform" },
            { ko: "工作 (gōngzuò) — 일·직업, 作业(숙제)와 구분", en: "工作 (gōngzuò) — work, not 作业 (homework)" }
          ]
        },
        comments: {
          pronunciation: {
            ko: "성조의 방향은 잡혀 있어요. 婚纱(hūnshā)·军装(jūnzhuāng)처럼 1성이 두 번 이어지는 단어에서 높낮이가 평평해집니다. 1성은 끝까지 높게 유지하면 훨씬 또렷해져요.",
            en: "The direction of your tones is right; where a first tone follows a first, as in 婚纱 and 军装, the pitch flattens. Holding that first tone high to the end clears it up."
          },
          vocabulary: {
            ko: "동사(是, 吃, 去)는 바로 나오는데, 결혼·직업·음식 명사가 비어 ‘那个’로 버팁니다. 6분 통화에서 ‘那个’가 여러 번 나온 이유예요.",
            en: "Verbs (是, 吃, 去) come at once; wedding, job and food nouns are the gap that 那个 covers for — several times in six minutes."
          },
          sentences: {
            ko: "因为~所以~로 이유를 붙이는 틀은 이미 있어요. 다만 한 문장이 짧고, 중간에 단어를 고르느라 끊깁니다.",
            en: "You already attach reasons with 因为~所以~; the sentences are short, and they pause while you choose a word."
          },
          listening: {
            ko: "짧은 질문은 거의 다 잡아요. 통화가 길어지고 소리가 겹치면 핵심 단어를 놓칩니다.",
            en: "Short questions land almost every time; on a long call, when sound layers over sound, the key word slips."
          },
          fluency: {
            ko: "6분 17초를 끝까지 이어 갔어요. 다만 문장 중간에 단어를 고르는 멈춤이 잦습니다.",
            en: "You kept going for six minutes and seventeen seconds — with frequent stops mid-sentence to pick a word."
          }
        },
        utterances: [
          {
            student: "他的作业就是军人。",
            studentEn: "Tā de zuòyè jiùshì jūnrén · 그의 숙제는 군인이다",
            teacher: "他的工作是军人。",
            teacherEn: "Tā de gōngzuò shì jūnrén · 그의 일은 군인이다",
            note: {
              ko: "‘作业’은 숙제·과제예요. 직업은 ‘工作(gōngzuò)’ 또는 ‘职业(zhíyè)’. 한 글자 차이로 뜻이 완전히 달라집니다.",
              en: "作业 means homework. A job is 工作 (gōngzuò) or 职业 (zhíyè) — one character changes everything."
            }
          },
          {
            student: "我们没有吃，一点。",
            studentEn: "Wǒmen méiyǒu chī, yīdiǎn · 우리는 안 먹었어, 조금",
            teacher: "我们太忙了，几乎没吃。",
            teacherEn: "Wǒmen tài máng le, jīhū méi chī · 너무 바빠서 거의 못 먹었어요",
            note: {
              ko: "결혼식 날 바빠서 거의 못 먹은 상황이에요. ‘거의 ~하지 않다’는 ‘几乎(jīhū)’ + 부정으로 말해요. ‘一点’은 ‘조금’이라 이 자리에 맞지 않습니다.",
              en: "A wedding day too busy to eat: ‘almost not’ is 几乎 (jīhū) plus a negative. 一点 means ‘a little’ and does not fit here."
            }
          },
          {
            student: "不知道在别的城市是那个中文说怎么呢。",
            studentEn: "Bù zhīdào zài bié de chéngshì shì nàge zhōngwén shuō zěnme ne · 다른 도시에서는 그게 중국어로 뭐라고 하는지 몰라요",
            teacher: "我想知道‘婚纱’用中文怎么说。",
            teacherEn: "Wǒ xiǎng zhīdào ‘hūnshā’ yòng zhōngwén zěnme shuō · ‘웨딩드레스’가 중국어로 뭐라고 하는지 알고 싶어요",
            note: {
              ko: "모르는 단어는 문장을 길게 돌리지 않고 ‘我想知道 A 用中文怎么说’ 한 틀로 바로 물어요. 웨딩드레스는 ‘婚纱(hūnshā)’입니다.",
              en: "For a word you do not know, skip the long detour and ask with one frame: 我想知道 A 用中文怎么说. Wedding dress is 婚纱 (hūnshā)."
            }
          }
        ],
        strength: {
          title: { ko: "이야기를 스스로 이어 가는 힘", en: "You carry the story yourself" },
          body: {
            ko: "결혼식 날 이야기를, 물어보지 않아도 다음 장면까지 이어 갔어요. 6분 17초 동안 대화가 끊기지 않은 건 틀린 문장을 고치는 힘보다 오래 쓰는 힘이에요. 이번 4주는 그 힘에 단어만 얹습니다.",
            en: "You took the wedding day story to the next scene without being asked. Six minutes and seventeen seconds without a break is a longer-lasting skill than correcting a sentence — these four weeks only add words to it."
          }
        },
        plan: [
          {
            week: "W1",
            title: { ko: "결혼·직업·음식 단어 20개", en: "Twenty wedding, job and food words" },
            body: { ko: "婚纱, 军装, 工作, 生鱼片, 麻辣烫처럼 내 이야기에 실제로 나오는 단어 20개를 문장 틀에 끼워 말하기.", en: "Twenty words from your own stories — 婚纱, 军装, 工作, 生鱼片, 麻辣烫 — slotted into frames you already use." }
          },
          {
            week: "W2",
            title: { ko: "1성 두 번, 높게 유지", en: "Two first tones, held high" },
            body: { ko: "婚纱(hūnshā), 军装(jūnzhuāng)처럼 1성이 두 번 오는 단어를 낱말 단위로 20번씩, 끝음절까지 높게 읽기.", en: "Read words with two first tones (婚纱, 军装) twenty times each, word by word, keeping the pitch high to the last syllable." }
          },
          {
            week: "W3",
            title: { ko: "了로 작년 결혼식 이야기", en: "Last year’s wedding, with 了" },
            body: { ko: "작년 8월 23일 결혼식 이야기를 세 문장으로, 전부 了로 과거를 표시해 말하기.", en: "Tell the wedding of 23 August last year in three sentences, each marked past with 了." }
          },
          {
            week: "W4",
            title: { ko: "한국어 없이 5분", en: "Five minutes without Korean" },
            body: { ko: "통화 5분을 한국어 없이. 막히면 ‘那个’ 대신 ‘就是说…’, ‘怎么说呢…’로 이어 가기.", en: "Five minutes on the phone with no Korean — 那个 replaced by 就是说… or 怎么说呢… when you stall." }
          }
        ]
      },

      monthly: {
        date: "2026-12-05",
        session: { ko: "4회차 · 1~4회 누적", en: "Lessons 1–4 · Cumulative" },
        scores: { pronunciation: 3.6, vocabulary: 3.4, sentences: 4.0, listening: 3.6, fluency: 4.2 },
        beforeLabel: "1회차 · 12.04",
        afterLabel: "4회차 · 12.05",
        compareNote: "1회차의 문장이 4회차에 어떻게 달라졌는지",
        compareHeadEn: "Lessons 1 → 4",
        missionsHead: { ko: "다음 5회차 미션", en: "Next lesson’s missions" },
        stats: [
          { value: "4", label: { ko: "통화 수업 (33분)", en: "calls (33 min)" } },
          { value: "18", label: { ko: "새 표현", en: "new expressions" } },
          { value: "100%", label: { ko: "4회차 중국어 몰입", en: "full Chinese in L4" } }
        ],
        compare: [
          {
            before: "我要去田园。",
            after: "我要回铁原。",
            note: {
              ko: "‘田园’은 전원·밭이라는 일반 명사예요. 지명은 ‘铁原(Tiěyuán)’, 내가 돌아가는 곳에는 去 대신 ‘回’를 씁니다.",
              en: "田园 means countryside. The place name is 铁原 (Tiěyuán), and for a place you return to, 回 replaces 去."
            }
          },
          {
            before: "晚上我吃那个鲤鱼 / 鱼。",
            after: "晚上我吃生鱼片和麻辣烫。",
            note: {
              ko: "‘鲤鱼’는 잉어 한 종류라 회가 안 돼요. 회는 ‘生鱼片’, 마라탕은 ‘麻辣烫’. 那个 대신 메뉴 이름을 통째로 말했어요.",
              en: "鲤鱼 is carp, not sashimi. Sashimi is 生鱼片, malatang is 麻辣烫 — the dish names came out whole instead of 那个."
            }
          },
          {
            before: "听不清楚的原因是外界的道理。",
            after: "外面太吵了，我听不清楚。",
            note: {
              ko: "‘道理’는 도리·이치라 이유가 안 돼요. 원인(外面太吵了)을 앞에, 결과(我听不清楚)를 뒤에 두면 한 문장으로 끝납니다.",
              en: "道理 means principle, not cause. Put the reason first (外面太吵了) and the result after (我听不清楚) — one sentence, done."
            }
          }
        ],
        mastered: [
          {
            expression: "婚纱 / 军装",
            meaning: { ko: "hūnshā / jūnzhuāng · 웨딩드레스·군복", en: "hūnshā / jūnzhuāng — wedding dress, army uniform" },
            example: "我穿婚纱，他穿军装。"
          },
          {
            expression: "铁原 (Tiěyuán)",
            meaning: { ko: "철원 · 돌아가는 곳에는 回", en: "Cheorwon — going back there takes 回" },
            example: "我要回铁原。"
          },
          {
            expression: "生鱼片 · 金针菇 · 海带",
            meaning: { ko: "shēngyúpiàn · jīnzhēngū · hǎidài · 회·팽이버섯·미역", en: "shēngyúpiàn · jīnzhēngū · hǎidài — sashimi, enoki, seaweed" },
            example: "晚上我吃生鱼片，还有金针菇和海带。"
          },
          {
            expression: "退伍 · 十五次搬家",
            meaning: { ko: "tuìwǔ · shíwǔ cì bānjiā · 전역·15번 이사", en: "tuìwǔ · shíwǔ cì bānjiā — discharge, fifteen moves" },
            example: "他快退伍了，我们搬过十五次家。"
          },
          {
            expression: "稳定 · 烦恼",
            meaning: { ko: "wěndìng · fánnǎo · 안정적이다·고민", en: "wěndìng · fánnǎo — steady, worries" },
            example: "现在生活很稳定，但是也有烦恼。"
          },
          {
            expression: "我请客",
            meaning: { ko: "wǒ qǐngkè · 내가 한턱낼게", en: "wǒ qǐngkè — it’s on me" },
            example: "今天晚饭我请客。"
          }
        ],
        missions: [
          {
            title: { ko: "철원 도착 후 네 단어 소리 내기", en: "Four words aloud once you arrive" },
            body: {
              ko: "도착하면 生鱼片, 稳定, 烦恼, 我请客을 한 번씩 소리 내어 말해 보세요. 문장 하나씩 붙이면 더 좋아요.",
              en: "On arrival, say 生鱼片, 稳定, 烦恼 and 我请客 aloud once each — better still with one sentence around each."
            }
          },
          {
            title: { ko: "한국어 없이 10분 수다", en: "Ten minutes of talk, no Korean" },
            body: {
              ko: "5회차 통화 10분을 한국어 없이. 막히면 ‘那个’ 대신 ‘就是说…’, ‘怎么说呢…’로 이어 가기.",
              en: "Ten minutes of the next call with no Korean; when you stall, 就是说… or 怎么说呢… instead of 那个."
            }
          }
        ]
      },

      quarterly: null
    },

    /* ------------------------------------------------------------
       DASOL01 · 중국어 스피킹 2회차 (진단만 있음)
       다솔 님(多帅)의 두 번째 중국어 스피킹 수업 진단.
       초급 2(Lv.2) 기준 다섯 영역 · 실제 통화 발화 3문장 · 4주 플랜 +
       학습 타입·병목 처방 · 기대 변화 타임라인 · 3분 복습 미션.
       ------------------------------------------------------------ */
    DASOL01: {
      code: "DASOL01",
      name: { ko: "김다솔 (多帅)", en: "Dasol Kim" },
      native: { ko: "한국어권 · 한국", en: "Korean · Korea" },
      goal: { ko: "중국어 스피킹 & 여행 회화", en: "Chinese Speaking & Travel" },
      level: 2,
      totalLessons: 2,
      lessonFormat: { ko: "음성 통화 · 10분", en: "Voice call · 10 min" },
      startedAt: "2026-12-04",
      teacher: { ko: "하모 쌤", en: "Hamo" },

      /* 복습 게임 단어 — game.html?code=DASOL01 의 ‘선생님 수업 단어’로 나옵니다.
         2회차 통화에서 고친 장소·음식 단어와 성조 표현. */
      gameWords: [
        { ko: "铁原", en: "Cheorwon (Tiěyuán)" },
        { ko: "生鱼片", en: "sashimi (shēngyúpiàn)" },
        { ko: "麻辣烫", en: "malatang (málàtàng)" },
        { ko: "外面太吵了", en: "it's too noisy outside" },
        { ko: "婚纱", en: "wedding dress (hūnshā)" },
        { ko: "军装", en: "army uniform (jūnzhuāng)" },
        { ko: "工作", en: "work, job (gōngzuò)" },
        { ko: "我请客", en: "it's on me (wǒ qǐngkè)" }
      ],

      diagnostic: {
        date: "2026-12-05",
        session: { ko: "2회차 · 중국어 스피킹", en: "Lesson 2 · Chinese Speaking" },
        scores: { pronunciation: 3.5, vocabulary: 3, sentences: 3.8, listening: 3.3, fluency: 3.8 },
        summary: {
          ko: "동사만으로도 뜻은 끝까지 전달돼요. 비어 있는 생활 단어 30개만 채우면, 한국어를 섞지 않고 5분을 말합니다.",
          en: "Verbs alone already carry your meaning to the end. Thirty everyday words are all that stand between you and five unbroken minutes."
        },
        diagnosisHeadline: {
          learnerType: {
            ko: "막혀도 우회해서 끝까지 말하는 ‘직진 소통형’",
            en: "The straight-through talker — blocked, she finds another way and finishes"
          },
          bottleneck: {
            ko: "딱 한 가지 병목 — 구체 명사·형용사(철원·회·시끄럽다)가 비어 중간에 한국어가 섞이는 것",
            en: "One bottleneck: missing concrete nouns and adjectives (Cheorwon, sashimi, noisy), which lets Korean slip into the middle"
          },
          prescription: {
            ko: "문장 틀은 이미 잡혀 있어요. 새 문법을 더 배우지 않고, 자주 가는 장소·먹는 음식·날씨 단어 30개를 문장 틀에 끼워 넣기만 하면 됩니다. 4주면 한국어 없이 5분을 말해요.",
            en: "The frames are already there. No new grammar — slot thirty words for places, food and weather you use weekly into the frames you own, and in four weeks you speak five minutes without Korean."
          }
        },
        roadmap: [
          {
            period: { ko: "지금 · 2회차", en: "Now · Lesson 2" },
            title: { ko: "동사로 뜻은 통하는데, 단어가 비어요", en: "The verbs carry it; the words are missing" },
            body: {
              ko: "아는 동사(去, 吃, 等)로 뜻을 전달하지만 고유명사·생활 단어가 부족해 중간에 ‘那个’가 자주 들어가요. 因为~所以~, 有的时候~로 문장을 잇는 힘은 이미 좋습니다.",
              en: "You get there with verbs you know (去, 吃, 等), but with concrete words missing, 那个 fills the gaps. Your linking with 因为~所以~ and 有的时候~ is already strong."
            }
          },
          {
            period: { ko: "4주 후 · 한 달", en: "In 4 weeks · One month" },
            title: { ko: "초급 3 진입 — 생활 단어 30개", en: "Into Beginner 3 — thirty everyday words" },
            body: {
              ko: "자주 가는 장소·음식·날씨 단어 30개를 채워, 한국어를 섞지 않고 일상 대화를 5분 이상 끌고 가요. 한 달 리포트에서 같은 세 문장의 전후를 나란히 비교합니다.",
              en: "Thirty words for places, food and weather let you keep a daily conversation going for five minutes without Korean — and the monthly report sets the same three sentences side by side."
            }
          },
          {
            period: { ko: "12주 후 · 분기", en: "In 12 weeks · A quarter" },
            title: { ko: "중급 1 — 了/过로 경험 이야기", en: "Intermediate 1 — telling it with 了/过" },
            body: {
              ko: "과거 경험(了/过)과 이유를 자연스럽게 붙여, 오늘 결혼식·일상 썰을 통째로 중국어로 말해요. 듣기는 빗소리 같은 방해 속에서도 핵심을 잡습니다.",
              en: "Past experience with 了/过 and reasons join naturally, so a wedding story or a day’s anecdote comes out whole in Chinese — even with rain on the line."
            }
          }
        ],
        firstMission: {
          title: { ko: "오늘의 3분 복습 미션", en: "Today’s three-minute review" },
          body: {
            ko: "도착해서 딱 3번만 소리 내어 읽어 주세요. 뜻보다 성조와 입 모양을 먼저 봅니다.",
            en: "Once you arrive, read these aloud three times each. Watch the tones and your mouth shape before the meaning."
          },
          steps: [
            { ko: "铁原 (Tiěyuán) — 3성+2성, ‘철원’", en: "铁原 (Tiěyuán) — third tone + second tone, Cheorwon" },
            { ko: "生鱼片 (shēngyúpiàn) — ‘회’, 生을 길게", en: "生鱼片 (shēngyúpiàn) — sashimi; hold 生 a little longer" },
            { ko: "外面太吵了 (Wàimiàn tài chǎo le) — ‘밖이 너무 시끄러워요’", en: "外面太吵了 (Wàimiàn tài chǎo le) — it’s too noisy outside" }
          ]
        },
        comments: {
          pronunciation: {
            ko: "성조의 방향은 잡혀 있어요. 3성과 4성이 붙을 때(铁原, 太吵)만 한 번 더 내려갔다 올라오면 훨씬 또렷해져요.",
            en: "The direction of your tones is right; where a third tone meets a fourth (Tiěyuán, tài chǎo), one more dip and rise makes it crisp."
          },
          vocabulary: {
            ko: "동사(去, 吃, 等)는 바로 나오는데, 장소·음식·형용사가 비어 ‘那个’로 버팁니다. 30개만 채우면 이 버팀이 사라져요.",
            en: "Verbs come at once; places, food and adjectives are the gap that 那个 covers for. Thirty words retire it."
          },
          sentences: {
            ko: "因为~所以~, 有的时候~로 스스로 문장을 잇는 힘이 좋아요. 문제는 문장이 아니라 그 안에 들어갈 단어예요.",
            en: "You link your own sentences with 因为~所以~ and 有的时候~. The sentence is not the problem — the words inside it are."
          },
          listening: {
            ko: "짧은 질문은 거의 다 잡아요. 빗소리처럼 소리가 겹칠 때 핵심 단어를 놓쳐요.",
            en: "Short questions land almost every time; when sound layers over sound — rain on the line — the key word slips."
          },
          fluency: {
            ko: "막히면 다른 말로 우회해서 문장을 끝까지 끌고 가요. 9분 32초를 멈추지 않고 이어 갔어요.",
            en: "When blocked, you go around and still finish the sentence — nine minutes and thirty-two seconds without stopping."
          }
        },
        utterances: [
          {
            student: "我要去田园。",
            studentEn: "Wǒ yào qù tiányuán · 나는 전원(밭)에 가요",
            teacher: "我要回铁原。",
            teacherEn: "Wǒ yào huí Tiěyuán · 나 철원에 돌아가요",
            note: {
              ko: "‘田园’은 ‘전원·밭’이라는 일반 명사예요. 지명 ‘철원’은 铁原(Tiěyuán)이고, 내가 돌아가는 곳에는 去 대신 回를 써요.",
              en: "田园 means countryside — a common noun. The place name is 铁原 (Tiěyuán), and for a place you are returning to, 回 replaces 去."
            }
          },
          {
            student: "晚上我吃那个鲤鱼 / 鱼。",
            studentEn: "Wǎnshang wǒ chī nàge lǐyú / yú · 저녁에 그 잉어/생선 먹어요",
            teacher: "晚上我吃生鱼片和麻辣烫。",
            teacherEn: "Wǎnshang wǒ chī shēngyúpiàn hé málàtàng · 저녁에 회랑 마라탕 먹어요",
            note: {
              ko: "‘鲤鱼’는 잉어 한 종류라 회가 안 돼요. 회는 生鱼片(shēngyúpiàn), 마라탕은 麻辣烫(málàtàng). 단어가 비면 ‘那个’가 들어가니, 메뉴 이름을 통째로 외워 두면 좋아요.",
              en: "鲤鱼 is carp specifically — not sashimi. Sashimi is 生鱼片, malatang is 麻辣烫; when the word is missing, 那个 moves in, so memorise dish names whole."
            }
          },
          {
            student: "听不清楚的原因是外界的道理。",
            studentEn: "Tīng bu qīngchu de yuányīn shì wàijiè de dàolǐ · 안 들리는 이유는 외부의 도리",
            teacher: "外面太吵了，我听不清楚。",
            teacherEn: "Wàimiàn tài chǎo le, wǒ tīng bu qīngchu · 밖이 너무 시끄러워서 잘 안 들려요",
            note: {
              ko: "‘道理’는 ‘도리·이치’라서 이유가 안 돼요. 원인은 ‘吵(시끄럽다)’ 하나면 충분하고, 중국어는 이유를 앞에 놓고 결과를 뒤에 붙여요.",
              en: "道理 means principle, not cause. One word — 吵 (noisy) — carries the reason, and Chinese puts the reason first, the result after."
            }
          }
        ],
        strength: {
          title: { ko: "막혀도 끝까지 말하는 힘", en: "Blocked, you still finish" },
          body: {
            ko: "단어가 생각나지 않으면 ‘那个’로 버티면서도 문장을 끝까지 끌고 갔어요. 9분 32초 동안 대화가 끊기지 않은 건, 틀린 문장을 고치는 힘보다 훨씬 오래 쓰는 힘이에요. 이번 4주는 그 힘에 단어만 얹습니다.",
            en: "When a word would not come, you held the sentence with 那个 and still finished it. Nine and a half minutes without a break is a far more durable skill than correcting a sentence — these four weeks only add words to it."
          }
        },
        plan: [
          {
            week: "W1",
            title: { ko: "장소·음식 단어 30개", en: "Thirty place and food words" },
            body: { ko: "철원·회·마라탕처럼 내 일상에 실제로 나오는 단어 30개를 문장 틀에 끼워 말하기.", en: "Thirty words from your actual week — Cheorwon, sashimi, malatang — slotted into frames you already use." }
          },
          {
            week: "W2",
            title: { ko: "3성·4성 성조 고정", en: "Lock the third and fourth tones" },
            body: { ko: "铁原, 太吵처럼 3성+4성이 붙는 단어를 낱말 단위로 20번씩 읽기.", en: "Read words where a third tone meets a fourth (铁原, 太吵) twenty times each, word by word." }
          },
          {
            week: "W3",
            title: { ko: "了/过로 어제 이야기", en: "Yesterday, with 了/过" },
            body: { ko: "어제 한 일을 세 문장으로, 전부 과거 표시(了/过)를 붙여 말하기.", en: "Tell yesterday in three sentences, each marked as past with 了/过." }
          },
          {
            week: "W4",
            title: { ko: "한국어 없이 5분", en: "Five minutes without Korean" },
            body: { ko: "통화 5분을 한국어 없이. 막히면 ‘那个’ 대신 다른 중국어 단어로 우회하기.", en: "Five minutes on the phone with no Korean — and 那个 replaced by another Chinese word when you stall." }
          }
        ]
      },

      monthly: null,
      quarterly: null
    }
  }
};
