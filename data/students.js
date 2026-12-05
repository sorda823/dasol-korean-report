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
       plan: [ { week: "W1", title: { ko: "", en: "" }, body: { ko: "", en: "" } } ]
     },
     monthly: null,
     quarterly: null
   }
   ============================================================ */

window.PORTAL_DATA = {
  updatedAt: "2026-12-04",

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
  samples: ["DEMO01", "DEMO02", "DEMO03"],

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

      diagnostic: {
        date: "2026-09-07",
        session: { ko: "1회차", en: "Lesson 1" },
        level: 4,                     // 이 진단은 중급 1 기준 (분기 리포트에서 중급 2 로 승급)
        scores: { pronunciation: 2, vocabulary: 3, sentences: 2, listening: 3, fluency: 2 },
        summary: {
          ko: "기초 대화는 충분히 가능해요. 다음 한 달은 ‘문장을 잇는 힘’ 한 가지에 집중합니다.",
          en: "Everyday conversation already works. The next month focuses on one thing: joining sentences together."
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

      diagnostic: {
        date: "2026-10-26",
        session: { ko: "1회차", en: "Lesson 1" },
        scores: { pronunciation: 3, vocabulary: 3, sentences: 2, listening: 3, fluency: 2 },
        summary: {
          ko: "듣고 이해하는 힘은 이미 좋아요. 조사와 문장 틀만 잡으면 말이 빨라집니다.",
          en: "Comprehension is already strong; particles and sentence frames are what will speed up your speech."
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

      diagnostic: {
        date: "2026-12-01",
        session: { ko: "1회차", en: "Lesson 1" },
        scores: { pronunciation: 2, vocabulary: 2, sentences: 1, listening: 2, fluency: 1 },
        summary: {
          ko: "업무 어휘는 이미 준비되어 있어요. 두 가지 문장 틀로 말문을 여는 4주입니다.",
          en: "The work vocabulary is already there. Four weeks of two sentence frames opens the speaking."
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
    }
  }
};
