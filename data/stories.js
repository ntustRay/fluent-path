export const topics = [
  {
    id: "daily",
    name: "生活日常",
    en: "Daily life",
    info: "把日常小事處理好，從提出需求到解決意外。",
    units: [
      {
        id: "daily-1",
        name: "在咖啡店點餐",
        en: "Ordering coffee",
        speaker: "Barista",
        steps: [
          {
            goal: "說明尺寸和甜度",
            ask: "What size and how sweet would you like it?",
            reply: "A medium latte, please, with half the usual syrup.",
          },
          {
            goal: "替換售完的餐點",
            ask: "We’re out of oat milk. Is soy okay?",
            reply: "Soy is fine. Could you make that iced?",
          },
          {
            goal: "拿錯飲料時請店員處理",
            ask: "Here’s your hot latte.",
            reply: "Sorry, I ordered an iced latte. Could you remake it?",
          },
        ],
        miss: ["I don't need a receipt.", "Could you tell me where the restroom is?"],
      },
      {
        id: "daily-2",
        name: "購物與退換貨",
        en: "Exchanges and refunds",
        speaker: "Clerk",
        steps: [
          {
            goal: "詢問尺寸與庫存",
            ask: "Can I help you find a size?",
            reply: "Do you have this jacket in a medium?",
          },
          {
            goal: "比較折扣方案",
            ask: "This one is 20% off. The other is two for $90.",
            reply: "How much would I pay for just one after the discount?",
          },
          {
            goal: "沒有收據時協商換貨",
            ask: "Do you have the receipt for the exchange?",
            reply: "I lost it. Could you look up the purchase using my card?",
          },
        ],
        miss: ["I’ll pay in cash.", "What time do you close?"],
      },
      {
        id: "daily-3",
        name: "住家與維修",
        en: "Getting a leak fixed",
        speaker: "Manager",
        steps: [
          {
            goal: "描述漏水位置",
            ask: "Where exactly is the leak?",
            reply: "Water is dripping from the pipe under the kitchen sink.",
          },
          {
            goal: "安排到府時間",
            ask: "A plumber is free tomorrow at noon. Will someone be home?",
            reply: "I’ll be home after two. Could we do three instead?",
          },
          {
            goal: "確認費用與修復結果",
            ask: "The pipe has been replaced. Anything else?",
            reply: "Could we check that it’s dry and confirm the final cost?",
          },
        ],
        miss: ["I moved in last month.", "The front door is blue."],
      },
      {
        id: "daily-4",
        name: "預約與改期",
        en: "Changing an appointment",
        speaker: "Receptionist",
        steps: [
          {
            goal: "確認空檔",
            ask: "Which day works for you?",
            reply: "Do you have any openings on Tuesday afternoon?",
          },
          {
            goal: "臨時延後預約",
            ask: "We have two o’clock. Can you still make it?",
            reply: "I’m running late. Could we move it back half an hour?",
          },
          {
            goal: "核對更改後的時間",
            ask: "I’ve updated your booking. Shall I send a reminder?",
            reply: "Yes, please. Just to confirm, that’s Tuesday at 2:30, right?",
          },
        ],
        miss: ["I came here last year.", "Is there parking?"],
      },
    ],
  },
  {
    id: "social",
    name: "人際溝通",
    en: "Conversation",
    info: "從聽懂對方的用意，到把不同意見說清楚。",
    units: [
      {
        id: "social-1",
        name: "從寒暄聊下去",
        en: "Making small talk",
        speaker: "Sam",
        steps: [
          {
            goal: "找一個共同話題",
            ask: "I saw your hiking photo. Do you go often?",
            reply: "Most weekends! Do you hike around here too?",
          },
          {
            goal: "用追問延續對話",
            ask: "I usually go to the coast.",
            reply: "What’s your favorite trail along the coast?",
          },
          {
            goal: "自然結束聊天",
            ask: "Looks like your train’s here.",
            reply: "It was great talking to you. Let’s catch up again soon.",
          },
        ],
        miss: ["I don’t own a camera.", "How much is your ticket?"],
      },
      {
        id: "social-2",
        name: "沒聽懂時怎麼接話",
        en: "Clearing up confusion",
        speaker: "Alex",
        steps: [
          {
            goal: "請對方再說一次",
            ask: "Please bring the folder from the shelf by the…",
            reply: "Sorry, could you repeat that last part?",
          },
          {
            goal: "問清楚是哪一個",
            ask: "It’s on the shelf by the window. There are two folders.",
            reply: "Do you mean the blue one or the green one?",
          },
          {
            goal: "用自己的話確認理解",
            ask: "The green folder, and please leave it at reception.",
            reply: "So I’ll take the green folder to reception, right?",
          },
        ],
        miss: ["I’ll take them both home.", "Yes, I have a window."],
      },
      {
        id: "social-3",
        name: "邀約與婉拒",
        en: "Invitations",
        speaker: "Jo",
        steps: [
          {
            goal: "提議週末活動",
            ask: "Any plans for this weekend?",
            reply: "Would you like to check out the night market together?",
          },
          {
            goal: "婉拒不方便的時間",
            ask: "How about Saturday evening?",
            reply: "I’d love to, but I already have plans on Saturday.",
          },
          {
            goal: "提出替代方案",
            ask: "Is there another time you’re free?",
            reply: "Would Sunday at six work for you instead?",
          },
        ],
        miss: ["The market sells noodles.", "It’s usually busy in summer."],
      },
      {
        id: "social-4",
        name: "意見不合時",
        en: "Working through disagreement",
        speaker: "Lee",
        steps: [
          {
            goal: "先重述對方的想法",
            ask: "I’d rather spend more and stay near the station.",
            reply: "So having a short walk matters most to you, right?",
          },
          {
            goal: "說明自己的顧慮",
            ask: "Yes. What worries you about that hotel?",
            reply: "It’s over our budget by about $50 a night.",
          },
          {
            goal: "協商雙方能接受的做法",
            ask: "How could we keep the cost down without a long walk?",
            reply: "Could we try the smaller hotel across from the station?",
          },
        ],
        miss: ["I already own a suitcase.", "Let’s ignore the budget."],
      },
    ],
  },
  {
    id: "travel",
    name: "旅遊移動",
    en: "Travel",
    info: "從車站到飯店，遇到行程變動也能說明需求。",
    units: [
      {
        id: "travel-1",
        name: "搭車與轉乘",
        en: "Changing trains",
        speaker: "Conductor",
        steps: [
          {
            goal: "確認月台與車次",
            ask: "Where are you heading?",
            reply: "Which platform does the express to York leave from?",
          },
          {
            goal: "聽懂臨時改點",
            ask: "Platform four is closed. The express now leaves from six at 10:20.",
            reply: "Just to check, that’s platform six at 10:20, right?",
          },
          {
            goal: "錯過轉乘後重新規劃",
            ask: "That delay means you’ll miss your connection.",
            reply: "Can I use my ticket on the next train, or do I need a new one?",
          },
        ],
        miss: ["My seat is by the window.", "I bought lunch yesterday."],
      },
      {
        id: "travel-2",
        name: "飯店入住",
        en: "Checking in",
        speaker: "Receptionist",
        steps: [
          {
            goal: "確認訂房姓名",
            ask: "Good morning. Can I take your name?",
            reply: "I have a reservation under Chen for two nights.",
          },
          {
            goal: "協調提早寄放行李",
            ask: "Your room won’t be ready until three.",
            reply: "Could you store our bags until check-in?",
          },
          {
            goal: "房型不符時要求處理",
            ask: "Your room has one double bed.",
            reply: "We booked two single beds. Could you check our reservation?",
          },
        ],
        miss: ["The flight took three hours.", "I don’t have a car."],
      },
      {
        id: "travel-3",
        name: "在地探索",
        en: "Finding a local landmark",
        speaker: "Guide",
        steps: [
          {
            goal: "詢問步行路線",
            ask: "You can get to the museum on foot.",
            reply: "Could you show me which way to walk from here?",
          },
          {
            goal: "確認最後入場時間",
            ask: "It’s just past the bridge. The museum closes at five.",
            reply: "What time do they let the last visitors in?",
          },
          {
            goal: "遇到休館時找替代景點",
            ask: "It’s closed for repairs today.",
            reply: "Is there another gallery within walking distance?",
          },
        ],
        miss: ["My shoes are comfortable.", "I need a new suitcase."],
      },
      {
        id: "travel-4",
        name: "行李延誤",
        en: "Delayed luggage",
        speaker: "Agent",
        steps: [
          {
            goal: "辨認行李特徵",
            ask: "What does your bag look like?",
            reply: "It’s a small navy suitcase with a yellow strap.",
          },
          {
            goal: "填寫送達地址",
            ask: "Where should we send it when it arrives?",
            reply: "Please send it to the Harbor Hotel, 16 King Street.",
          },
          {
            goal: "追問配送進度",
            ask: "We’ve found the bag and arranged delivery.",
            reply: "When should I expect it, and can I track the delivery?",
          },
        ],
        miss: ["I had an aisle seat.", "My flight left early."],
      },
    ],
  },
  {
    id: "gaming",
    name: "遊戲合作",
    en: "Gaming",
    info: "在隊伍裡聽懂指令、主動澄清，也能協調隊友改計畫。",
    units: [
      {
        id: "gaming-1",
        name: "和隊友約好集合",
        en: "Meeting your team",
        speaker: "Jamie",
        steps: [
          {
            goal: "問清楚是哪座橋",
            ask: "Meet me by the bridge at eight.",
            reply: "Which bridge do you mean, the wooden one or the stone one?",
          },
          {
            goal: "告知自己會晚到",
            ask: "The stone bridge by the mill. Can you get there by eight?",
            reply: "I’ll be ten minutes late. Can we meet at 8:10 instead?",
          },
          {
            goal: "向全隊確認新時間",
            ask: "That works. Can you update the whole team?",
            reply: "Team, meet at the stone bridge by the mill at 8:10 instead of eight.",
          },
        ],
        miss: ["Sure, see you there!", "I’ll wait at the wooden bridge."],
      },
      {
        id: "gaming-2",
        name: "第一次加入公會",
        en: "Joining a guild",
        speaker: "Morgan",
        steps: [
          {
            goal: "介紹自己的玩法",
            ask: "Welcome! What do you enjoy doing in the game?",
            reply: "I mostly solve puzzles and collect rare items.",
          },
          {
            goal: "詢問活動規則",
            ask: "We run a group event every week.",
            reply: "Do I need to sign up, and are there any rules?",
          },
          {
            goal: "協調不同時區的上線時間",
            ask: "We start at 8 p.m. London time on Saturdays.",
            reply: "That’s late for me in Taipei. Is there an earlier group?",
          },
        ],
        miss: ["I already have a map.", "My character has a blue hat."],
      },
      {
        id: "gaming-3",
        name: "合作解謎",
        en: "Solving a puzzle",
        speaker: "Sky",
        steps: [
          {
            goal: "描述看到的圖案",
            ask: "I can’t see your screen. What symbol is above the door?",
            reply: "I see a gold circle inside a blue square.",
          },
          {
            goal: "確認操作順序",
            ask: "Try the circle, then the square, then the star.",
            reply: "Just to confirm, the star comes last, right?",
          },
          {
            goal: "找出失敗原因並重試",
            ask: "Nothing happened. The circle lit up twice.",
            reply: "I may have pressed it twice. Let’s reset and try once more.",
          },
        ],
        miss: ["The door looks old.", "I’ll trade my coins."],
      },
      {
        id: "gaming-4",
        name: "任務後檢討",
        en: "Reviewing a team task",
        speaker: "Robin",
        steps: [
          {
            goal: "說明剛才發生的事",
            ask: "What happened at the last checkpoint?",
            reply: "Two of us crossed before the whole group was ready.",
          },
          {
            goal: "不責怪隊友地提出建議",
            ask: "How can we avoid splitting up next time?",
            reply: "Let’s wait for everyone to say they’re ready before moving.",
          },
          {
            goal: "約定下回的分工",
            ask: "Who’s going to coordinate that?",
            reply: "I’ll do a head count. Could you lead us to the next stop?",
          },
        ],
        miss: ["The scenery was amazing.", "You always ruin everything."],
      },
    ],
  },
  {
    id: "business",
    name: "商務職場",
    en: "Business",
    info: "把進度、需求與承諾說清楚，讓對方知道接下來怎麼做。",
    units: [
      {
        id: "business-1",
        name: "Stand-up 進度回報",
        en: "Daily stand-up",
        speaker: "Lead",
        steps: [
          {
            goal: "說明昨天完成的事",
            ask: "What did you finish yesterday?",
            reply: "I finished the chart controls and added tests.",
          },
          {
            goal: "提出目前的阻礙",
            ask: "Is anything holding up the release?",
            reply: "I’m waiting for the test dataset, so I can’t verify the results yet.",
          },
          {
            goal: "被追問期限時重新估時",
            ask: "Can we still ship on Friday?",
            reply: "If the data arrives today, I can finish by Friday. Otherwise, I’ll update you tomorrow.",
          },
        ],
        miss: ["I’m always busy.", "The office is quiet."],
      },
      {
        id: "business-2",
        name: "需求與驗收",
        en: "Defining scope",
        speaker: "Product owner",
        steps: [
          {
            goal: "把模糊要求問清楚",
            ask: "Could you make the dashboard faster?",
            reply: "Which interaction is slow, and how are we measuring it?",
          },
          {
            goal: "協調這版的範圍",
            ask: "Zooming is slow. Could we fix exports too?",
            reply: "Can we focus on zooming now and schedule exports separately?",
          },
          {
            goal: "寫下可驗收的條件",
            ask: "What would count as done for zooming?",
            reply: "Zooming should take under 200 milliseconds on the agreed dataset.",
          },
        ],
        miss: ["We’ll just make it perfect.", "I like the current colors."],
      },
      {
        id: "business-3",
        name: "追蹤信與交接",
        en: "Following up",
        speaker: "Manager",
        steps: [
          {
            goal: "整理會議決議",
            ask: "What did we agree on today?",
            reply: "We agreed to test the new import flow before release.",
          },
          {
            goal: "指定負責人與期限",
            ask: "Who’s taking ownership, and when is it due?",
            reply: "Mia will run the tests and share the results by Thursday.",
          },
          {
            goal: "追蹤逾期事項",
            ask: "It’s Friday and we’re still waiting.",
            reply: "Hi Mia, could you share the test status and a revised delivery time?",
          },
        ],
        miss: ["Let’s discuss the office layout.", "My calendar looks full."],
      },
      {
        id: "business-4",
        name: "成果簡報",
        en: "Presenting results",
        speaker: "Director",
        steps: [
          {
            goal: "交代比較基準",
            ask: "What did you compare the new version against?",
            reply: "We compared it with last month’s build using the same dataset.",
          },
          {
            goal: "解釋改善幅度",
            ask: "What changed for users?",
            reply: "The first chart now appears in two seconds instead of five.",
          },
          {
            goal: "回答主管對成本的提問",
            ask: "What would it cost to roll this out?",
            reply: "We need two days of testing, but no extra servers.",
          },
        ],
        miss: ["The logo is different.", "All changes are free forever."],
      },
    ],
  },
  {
    id: "ai",
    name: "AI Prompt",
    en: "AI prompts",
    info: "用英文指揮 AI，檢查回覆，針對不符需求的地方精確修正。",
    units: [
      {
        id: "ai-1",
        name: "讓 AI 按規格交付",
        en: "Writing a precise prompt",
        speaker: "AI assistant",
        steps: [
          {
            goal: "說明任務與對象",
            ask: "What should I do with these notes?",
            reply: "Summarize the decisions for a project manager who missed the meeting.",
          },
          {
            goal: "指定輸出欄位與格式",
            ask: "How should I organize the summary?",
            reply: "Return a table with task, owner and deadline columns.",
          },
          {
            goal: "修正 AI 自行補出的資訊",
            ask: "I added Friday as the deadline even though the notes omit it.",
            reply: "Use only the notes. Write TBD for missing deadlines instead of guessing.",
          },
        ],
        miss: ["Make everything amazing.", "Add any details you feel like."],
      },
      {
        id: "ai-2",
        name: "設定 Agent 權限",
        en: "Setting agent permissions",
        speaker: "Agent",
        steps: [
          {
            goal: "界定可讀取的範圍",
            ask: "Which files may I inspect?",
            reply: "Read only the source files and tests in this package.",
          },
          {
            goal: "說明禁止修改的檔案",
            ask: "May I edit the generated files and deployment settings?",
            reply: "Leave generated files and deployment settings unchanged.",
          },
          {
            goal: "要求有副作用前先確認",
            ask: "I’m ready to publish the changes. Should I proceed?",
            reply: "Show me the diff and wait for explicit approval before publishing.",
          },
        ],
        miss: ["Change anything you want.", "Don’t ask me any questions."],
      },
      {
        id: "ai-3",
        name: "評估 AI 輸出",
        en: "Evaluating an AI response",
        speaker: "Reviewer",
        steps: [
          {
            goal: "描述預期答案",
            ask: "What should a correct response contain?",
            reply: "It should list only the owners named in the source notes.",
          },
          {
            goal: "指出實際輸出的偏差",
            ask: "How did the actual answer differ?",
            reply: "It assigned a task to Alex even though no owner was listed.",
          },
          {
            goal: "寫出可重複的評估規則",
            ask: "How could we test this consistently?",
            reply: "For each task, check that the owner appears in the notes or is marked unknown.",
          },
        ],
        miss: ["I like the font.", "The answer looks impressive."],
      },
      {
        id: "ai-4",
        name: "比較模型方案",
        en: "Choosing a model",
        speaker: "Partner",
        steps: [
          {
            goal: "交代使用情境",
            ask: "What will this model be used for?",
            reply: "It will classify short support tickets in real time.",
          },
          {
            goal: "對照成本與延遲",
            ask: "How do the two options compare?",
            reply: "Model A costs less, but Model B responds twice as fast.",
          },
          {
            goal: "提出有條件的建議",
            ask: "Which one should we launch with?",
            reply: "Choose A if it meets our latency target. Otherwise, use B for urgent tickets.",
          },
        ],
        miss: ["Both names sound fine.", "Let’s skip the measurements."],
      },
    ],
  },
  {
    id: "engineering",
    name: "軟體工程",
    en: "Software",
    info: "把技術問題翻成同事能重現、討論與驗證的英文。",
    units: [
      {
        id: "engineering-1",
        name: "Code Review",
        en: "Code review",
        speaker: "Author",
        steps: [
          {
            goal: "指出可觀察到的問題",
            ask: "Did you spot anything in the new filter?",
            reply: "The filter drops rows when the value is zero.",
          },
          {
            goal: "解釋何時會出錯",
            ask: "Can you give me a case where that matters?",
            reply: "If a product costs zero, it disappears from the free items list.",
          },
          {
            goal: "提出可執行的修正",
            ask: "What change would you recommend?",
            reply: "Check for null explicitly and add a test for a zero price.",
          },
        ],
        miss: ["I like our framework.", "Please rewrite the whole project."],
      },
      {
        id: "engineering-2",
        name: "追查資料 Bug",
        en: "Reporting a data bug",
        speaker: "Teammate",
        steps: [
          {
            goal: "列出重現步驟",
            ask: "How do I reproduce the issue?",
            reply: "Load the sample file, filter by June and select total sales.",
          },
          {
            goal: "對照 SQL 與圖表的結果",
            ask: "Do the query and chart show the same result?",
            reply: "The SQL query returns 120 rows, but the chart shows only 118.",
          },
          {
            goal: "說明根因與回歸測試",
            ask: "What caused it, and how will you prevent a repeat?",
            reply: "The join dropped two rows. I’ll add a test with missing labels.",
          },
        ],
        miss: ["The file name is short.", "SQL is a language."],
      },
      {
        id: "engineering-3",
        name: "Canvas 效能報告",
        en: "Explaining Canvas performance",
        speaker: "Lead",
        steps: [
          {
            goal: "定義測試環境",
            ask: "What was the test setup?",
            reply: "I used ten million points on the same laptop and browser.",
          },
          {
            goal: "比較首屏與互動延遲",
            ask: "How did initial rendering and zooming change?",
            reply: "First render dropped from four seconds to two, but zooming took 30 milliseconds longer.",
          },
          {
            goal: "說明取捨和剩餘風險",
            ask: "What’s the trade-off?",
            reply: "We use more memory to draw sooner. I’ll check peak usage on smaller devices.",
          },
        ],
        miss: ["The buttons are green.", "It feels good enough."],
      },
      {
        id: "engineering-4",
        name: "PR 與 CI 發布",
        en: "Releasing a change",
        speaker: "Reviewer",
        steps: [
          {
            goal: "摘要異動影響",
            ask: "What does this pull request change?",
            reply: "It updates the export format without changing the stored data.",
          },
          {
            goal: "解讀失敗的檢查",
            ask: "Why did the build fail?",
            reply: "The snapshot still expects the old column order. Rerunning won’t fix it.",
          },
          {
            goal: "交代回滾條件",
            ask: "When would you roll back?",
            reply: "If the error rate rises above one percent, restore the previous release.",
          },
        ],
        miss: ["All builds fail sometimes.", "Let’s publish without looking."],
      },
    ],
  },
  {
    id: "media",
    name: "影音文化",
    en: "Culture",
    info: "從短片、訪談與評論中抓重點，練習用英文表達觀點。",
    units: [
      {
        id: "media-1",
        name: "聽懂短片對話",
        en: "Reading between the lines",
        speaker: "Host",
        steps: [
          {
            goal: "辨認說話者關係",
            ask: "In the clip, one person says, “Your usual, Sam?” Who might be talking?",
            reply: "It sounds like a barista speaking to a regular customer.",
          },
          {
            goal: "聽出語氣改變",
            ask: "Sam sighs and says, “Great, another delay.” Does he sound pleased?",
            reply: "No, the sigh suggests that he’s frustrated.",
          },
          {
            goal: "換句話說明言外之意",
            ask: "How would you put his real meaning into plain English?",
            reply: "He’s annoyed because he has to wait again.",
          },
        ],
        miss: ["The café has a door.", "Sam must own every café."],
      },
      {
        id: "media-2",
        name: "追一段訪談",
        en: "Following an interview",
        speaker: "Host",
        steps: [
          {
            goal: "抓住來賓的核心觀點",
            ask: "The guest says, “A short walk helps me think more clearly.” What’s her point?",
            reply: "She thinks walking helps her concentrate.",
          },
          {
            goal: "分辨例子與結論",
            ask: "She mentions solving a problem on her way home. Is that her main claim?",
            reply: "No, it’s an example that supports her point.",
          },
          {
            goal: "補問一個有關的問題",
            ask: "What would you ask her next?",
            reply: "Does a short walk help even when you’re under time pressure?",
          },
        ],
        miss: ["I lost my headphones.", "Interviews are always true."],
      },
      {
        id: "media-3",
        name: "朋友間推薦作品",
        en: "Recommending a show",
        speaker: "Friend",
        steps: [
          {
            goal: "不爆雷地介紹故事",
            ask: "What’s the story about? No spoilers!",
            reply: "Two strangers try to return a lost camera before the last train leaves.",
          },
          {
            goal: "說明喜歡的原因",
            ask: "Why did you enjoy it?",
            reply: "The dialogue feels real, and the ending surprised me.",
          },
          {
            goal: "依對方喜好改推薦",
            ask: "I prefer something funny and short.",
            reply: "Then I’d try the ten-minute comedy about their first trip together.",
          },
        ],
        miss: ["I’ll tell you how it ends.", "My screen is large."],
      },
      {
        id: "media-4",
        name: "討論不同評論",
        en: "Discussing reviews",
        speaker: "Editor",
        steps: [
          {
            goal: "找出兩人的分歧",
            ask: "One reviewer loved the slow pace. The other found it boring. Where do they disagree?",
            reply: "They disagree about whether the slow pace builds tension.",
          },
          {
            goal: "用具體片段支持看法",
            ask: "What moment supports your view?",
            reply: "The long silence before the train arrives made me feel nervous.",
          },
          {
            goal: "寫一段平衡的短評",
            ask: "Can you give a balanced verdict?",
            reply: "The quiet scenes build tension, although some viewers may find them too long.",
          },
        ],
        miss: ["They both wrote in English.", "I didn’t read either review."],
      },
    ],
  },
];
export const courses = topics.flatMap((t) => t.units);
