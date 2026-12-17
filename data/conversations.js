// Each turn supplies a contextual distractor. The other choice comes from a different turn.
export const conversations = [
  {
    "id": "daily-5",
    "level": "A1",
    "name": "借用洗衣機",
    "en": "Laundry day",
    "speaker": "Neighbor",
    "steps": [
      {
        "goal": "問哪一台能用",
        "ask": "The washer on the left is free.",
        "reply": "Can I use it now?",
        "miss": "Can I wear it now?"
      },
      {
        "goal": "詢問洗程多久",
        "ask": "Just press the blue button.",
        "reply": "How long does a cycle take?",
        "miss": "How long is the button?"
      },
      {
        "goal": "答應準時取衣服",
        "ask": "It takes half an hour. Please set a timer.",
        "reply": "I'll be back in thirty minutes.",
        "miss": "I'll wash them in thirty days."
      }
    ],
    "term": "a cycle",
    "tip": "一次洗程，問需要多久時用 How long does … take?"
  },
  {
    "id": "daily-6",
    "level": "A2",
    "name": "領取包裹",
    "en": "Picking up a parcel",
    "speaker": "Clerk",
    "steps": [
      {
        "goal": "告知取件目的",
        "ask": "What can I do for you?",
        "reply": "I'm here to pick up a parcel.",
        "miss": "I'd like to send this abroad."
      },
      {
        "goal": "說明沒有攜帶取件單",
        "ask": "Do you have the slip with you?",
        "reply": "No, but I have the pickup code.",
        "miss": "Yes, I slipped on the stairs."
      },
      {
        "goal": "核對包裹數量",
        "ask": "I see two boxes under your name.",
        "reply": "I'm only expecting one. Could you check the address?",
        "miss": "I'll take both without checking."
      }
    ],
    "term": "pick up",
    "tip": "領取物品，也可以用在接人，例如 pick you up。"
  },
  {
    "id": "daily-7",
    "level": "B1",
    "name": "和室友分帳",
    "en": "Splitting bills",
    "speaker": "Roommate",
    "steps": [
      {
        "goal": "釐清費用範圍",
        "ask": "Does the rent include utilities?",
        "reply": "Water is included, but electricity is extra.",
        "miss": "The apartment is next to a park."
      },
      {
        "goal": "提出公平分法",
        "ask": "I was away for half of July.",
        "reply": "How about splitting the bill by the number of days we were here?",
        "miss": "Let's charge you more for being away."
      },
      {
        "goal": "約定結清時間",
        "ask": "That works. When do you need the money?",
        "reply": "Could you transfer it by Friday?",
        "miss": "The bank is open on Friday."
      }
    ],
    "term": "by Friday",
    "tip": "最晚週五，和 on Friday 指定當天的意思不同。"
  },
  {
    "id": "daily-8",
    "level": "B2",
    "name": "協調噪音問題",
    "en": "A noisy renovation",
    "speaker": "Building manager",
    "steps": [
      {
        "goal": "描述具體影響",
        "ask": "How is the construction affecting you?",
        "reply": "The drilling makes it hard to hear clients on calls.",
        "miss": "Construction is a broad industry."
      },
      {
        "goal": "提出有彈性的時段",
        "ask": "We can't stop work for an entire day.",
        "reply": "Could they avoid drilling between nine and ten instead?",
        "miss": "Please cancel the whole renovation."
      },
      {
        "goal": "保留替代方案",
        "ask": "I can ask, but I can't promise anything.",
        "reply": "If that falls through, could I use the meeting room?",
        "miss": "Thanks for guaranteeing a quiet morning."
      }
    ],
    "term": "fall through",
    "tip": "計畫未能實現，用 if that falls through 引出備案。"
  },
  {
    "id": "social-5",
    "level": "A1",
    "name": "認識新鄰居",
    "en": "Meeting a neighbor",
    "speaker": "Neighbor",
    "steps": [
      {
        "goal": "介紹自己和住處",
        "ask": "Hi, are you new here?",
        "reply": "Yes, I'm Sam. I live upstairs.",
        "miss": "No, the stairs are new."
      },
      {
        "goal": "問對方名字",
        "ask": "Welcome to the building!",
        "reply": "Thanks! What's your name?",
        "miss": "What time is the building?"
      },
      {
        "goal": "友善地結束對話",
        "ask": "I'm Mina. My bus is here.",
        "reply": "Nice to meet you, Mina. See you around!",
        "miss": "Let's talk for another hour."
      }
    ],
    "term": "See you around",
    "tip": "住在附近、之後還會碰面時的自然道別。"
  },
  {
    "id": "social-6",
    "level": "A2",
    "name": "向朋友道歉",
    "en": "Running late",
    "speaker": "Friend",
    "steps": [
      {
        "goal": "說明遲到原因",
        "ask": "Are you still coming to dinner?",
        "reply": "Yes, sorry. I missed my bus.",
        "miss": "Yes, you missed the dinner."
      },
      {
        "goal": "預估抵達時間",
        "ask": "How far away are you?",
        "reply": "I'll be there in about fifteen minutes.",
        "miss": "I got there fifteen minutes ago."
      },
      {
        "goal": "請對方先點餐",
        "ask": "Should we wait for you?",
        "reply": "Go ahead and order without me.",
        "miss": "Go home and forget dinner."
      }
    ],
    "term": "in about fifteen minutes",
    "tip": "大約十五分鐘後，和持續十五分鐘的 for 不同。"
  },
  {
    "id": "social-7",
    "level": "B1",
    "name": "禮貌打斷談話",
    "en": "Joining a conversation",
    "speaker": "Host",
    "steps": [
      {
        "goal": "先取得發言機會",
        "ask": "We're talking about weekend plans.",
        "reply": "Mind if I jump in for a second?",
        "miss": "Stop talking and listen to me."
      },
      {
        "goal": "提出相關經驗",
        "ask": "Have you tried the new bike trail?",
        "reply": "Yes, the riverside stretch is especially quiet.",
        "miss": "I have a new pair of shoes."
      },
      {
        "goal": "把話題交還對方",
        "ask": "That sounds lovely.",
        "reply": "You were saying something about a picnic, right?",
        "miss": "That's enough about your picnic."
      }
    ],
    "term": "jump in",
    "tip": "加入談話，先用 Mind if I …? 詢問較有禮貌。"
  },
  {
    "id": "social-8",
    "level": "B2",
    "name": "支持遇到挫折的朋友",
    "en": "Being there for a friend",
    "speaker": "Friend",
    "steps": [
      {
        "goal": "承接失落感",
        "ask": "I didn't get the job after three interviews.",
        "reply": "That must sting after all the time you put in.",
        "miss": "Three interviews means you got the job."
      },
      {
        "goal": "確認朋友需要哪種協助",
        "ask": "I don't even know what to do next.",
        "reply": "Would you like suggestions or just someone to listen?",
        "miss": "I know exactly what you have to do."
      },
      {
        "goal": "尊重對方的界線",
        "ask": "I'd rather just talk for a bit.",
        "reply": "Of course. Take your time. I'm listening.",
        "miss": "Let me start with five tips."
      }
    ],
    "term": "That must sting",
    "tip": "表示你能想像對方多受傷，適合熟悉的朋友。"
  },
  {
    "id": "travel-5",
    "level": "A1",
    "name": "在車站寄放行李",
    "en": "Left luggage",
    "speaker": "Attendant",
    "steps": [
      {
        "goal": "詢問置物櫃位置",
        "ask": "Can I help you with your bag?",
        "reply": "Yes, where are the lockers?",
        "miss": "Yes, where is my flight?"
      },
      {
        "goal": "確認尺寸",
        "ask": "The small ones are on the left.",
        "reply": "Do you have a bigger one for this suitcase?",
        "miss": "Is my suitcase smaller than a coin?"
      },
      {
        "goal": "詢問取件時間",
        "ask": "There's a large locker by the door.",
        "reply": "Can I get my bag back at eight tonight?",
        "miss": "Can I buy the door tonight?"
      }
    ],
    "term": "get my bag back",
    "tip": "拿回行李，物品放在 get 和 back 中間。"
  },
  {
    "id": "travel-6",
    "level": "A2",
    "name": "點餐時確認食材",
    "en": "Checking ingredients",
    "speaker": "Server",
    "steps": [
      {
        "goal": "詢問湯底",
        "ask": "Would you like the noodle soup?",
        "reply": "Does the broth contain beef?",
        "miss": "Is the bowl made of beef?"
      },
      {
        "goal": "請對方推薦替代餐點",
        "ask": "Yes, it's made with beef stock.",
        "reply": "Do you have a vegetarian option?",
        "miss": "I'll order the beef stock without beef."
      },
      {
        "goal": "確認改點餐點",
        "ask": "We can make mushroom rice without meat.",
        "reply": "That sounds good. I'll have that, please.",
        "miss": "I'd like to keep looking at the soup."
      }
    ],
    "term": "I'll have that",
    "tip": "點餐時表示「我要那一道」，比 I want 更自然。"
  },
  {
    "id": "travel-7",
    "level": "B1",
    "name": "改搭錯過的班車",
    "en": "A missed connection",
    "speaker": "Agent",
    "steps": [
      {
        "goal": "解釋錯過轉乘",
        "ask": "Why do you need a different ticket?",
        "reply": "My first train was delayed, so I missed the connection.",
        "miss": "My ticket arrived exactly on time."
      },
      {
        "goal": "比較車程",
        "ask": "You can take the local train or wait for the express.",
        "reply": "Which one gets me there sooner?",
        "miss": "Which one left yesterday?"
      },
      {
        "goal": "確認是否補票",
        "ask": "The express arrives ten minutes earlier.",
        "reply": "Will my current ticket cover the express fare?",
        "miss": "Can I pay for both trains twice?"
      }
    ],
    "term": "a missed connection",
    "tip": "指前一段交通延誤後，沒趕上銜接的班次。"
  },
  {
    "id": "travel-8",
    "level": "B2",
    "name": "房型與訂單不符",
    "en": "A room mix-up",
    "speaker": "Receptionist",
    "steps": [
      {
        "goal": "委婉指出差異",
        "ask": "Here are the keys to your double room.",
        "reply": "I think there's been a mix-up. We booked a twin room.",
        "miss": "A double room always has two separate beds."
      },
      {
        "goal": "要求可行替代方案",
        "ask": "We're out of twin rooms tonight.",
        "reply": "Would it be possible to add a rollaway bed at no charge?",
        "miss": "Please confirm the twin room you just offered."
      },
      {
        "goal": "確認隔天安排",
        "ask": "We can do that and move you tomorrow.",
        "reply": "Could you confirm the room change in writing?",
        "miss": "Please cancel the rest of our stay."
      }
    ],
    "term": "in writing",
    "tip": "以書面確認，方便日後核對雙方約定。"
  },
  {
    "id": "gaming-5",
    "level": "A1",
    "name": "語音頻道試音",
    "en": "A mic check",
    "speaker": "Teammate",
    "steps": [
      {
        "goal": "說明音量太小",
        "ask": "Can you hear me now?",
        "reply": "Yes, but you're very quiet.",
        "miss": "Yes, I can see the map."
      },
      {
        "goal": "回報調整效果",
        "ask": "I turned my mic up. Better?",
        "reply": "Much better. I can hear you clearly.",
        "miss": "The game looks brighter."
      },
      {
        "goal": "表示已準備好",
        "ask": "Ready for the next round?",
        "reply": "I'm ready. Let's start!",
        "miss": "I'm still setting up my mic."
      }
    ],
    "term": "turn up",
    "tip": "調高音量，代名詞要放中間，例如 turn it up。"
  },
  {
    "id": "gaming-6",
    "level": "A2",
    "name": "輪流分配資源",
    "en": "Sharing supplies",
    "speaker": "Teammate",
    "steps": [
      {
        "goal": "主動詢問缺少的材料",
        "ask": "I can't finish the cabin yet.",
        "reply": "What materials do you still need?",
        "miss": "What color was the last game?"
      },
      {
        "goal": "分配收集工作",
        "ask": "We need wood and stone.",
        "reply": "I'll get the wood. Can you collect stone?",
        "miss": "Let's both collect only wood."
      },
      {
        "goal": "告知放置位置",
        "ask": "Where should I leave it?",
        "reply": "Put it in the chest by the door.",
        "miss": "Leave it somewhere on the map."
      }
    ],
    "term": "by the door",
    "tip": "在門旁邊，這裡的 by 用來表示位置。"
  },
  {
    "id": "gaming-7",
    "level": "B1",
    "name": "回報連線延遲",
    "en": "Connection trouble",
    "speaker": "Teammate",
    "steps": [
      {
        "goal": "說明畫面異常",
        "ask": "Why did you stop moving?",
        "reply": "My screen froze for a few seconds.",
        "miss": "I moved faster than everyone else."
      },
      {
        "goal": "請隊友暫停推進",
        "ask": "Should we go on without you?",
        "reply": "Could you wait at the checkpoint while I reconnect?",
        "miss": "Please finish the level without me."
      },
      {
        "goal": "確認恢復連線",
        "ask": "Are you back in the game?",
        "reply": "Yes, I'm back. The lag is gone.",
        "miss": "No, everything is working again."
      }
    ],
    "term": "while I reconnect",
    "tip": "在我重新連線的這段時間，while 接完整子句。"
  },
  {
    "id": "gaming-8",
    "level": "B2",
    "name": "協調不同遊玩目標",
    "en": "Agreeing on a play style",
    "speaker": "Team lead",
    "steps": [
      {
        "goal": "轉述兩方需求",
        "ask": "Why does everyone keep splitting up?",
        "reply": "Some of us want to explore, while others want a quick run.",
        "miss": "Everyone agrees on the route."
      },
      {
        "goal": "提出分階段方案",
        "ask": "How can we keep the group together?",
        "reply": "Let's finish the main quest first and leave side quests for later.",
        "miss": "Let's split up even further."
      },
      {
        "goal": "照顧有時間限制的隊友",
        "ask": "I only have twenty minutes left.",
        "reply": "You can drop out after the main quest without missing the reward.",
        "miss": "Please stay for another two hours."
      }
    ],
    "term": "drop out",
    "tip": "中途退出活動，也可以說 drop out of the event。"
  },
  {
    "id": "business-5",
    "level": "A2",
    "name": "接聽轉接電話",
    "en": "Taking a message",
    "speaker": "Caller",
    "steps": [
      {
        "goal": "告知同事不在座位",
        "ask": "Could I speak to May, please?",
        "reply": "She's away from her desk right now.",
        "miss": "Her desk is made of wood."
      },
      {
        "goal": "主動代留訊息",
        "ask": "I need to reach her about an order.",
        "reply": "Can I take a message for her?",
        "miss": "Can I place an order for myself?"
      },
      {
        "goal": "複誦回電時段",
        "ask": "Please have her call me after three.",
        "reply": "Just to confirm, you'd like a call after three today?",
        "miss": "I'll tell her to call before noon."
      }
    ],
    "term": "take a message",
    "tip": "接電話的人幫忙記下留言，來電者使用 leave a message。"
  },
  {
    "id": "business-6",
    "level": "B1",
    "name": "撰寫交期異動通知",
    "en": "A revised deadline",
    "speaker": "Client",
    "steps": [
      {
        "goal": "說明延遲原因",
        "ask": "Is Friday's delivery still on track?",
        "reply": "A supplier delay has pushed delivery back by two days.",
        "miss": "Yes, we'll be two days late."
      },
      {
        "goal": "提出部分先交付",
        "ask": "We need samples for a demonstration on Friday.",
        "reply": "We can ship two samples separately today.",
        "miss": "We can send the samples after the demonstration."
      },
      {
        "goal": "確認後續追蹤",
        "ask": "How will I know when they ship?",
        "reply": "I'll email the tracking number as soon as they leave.",
        "miss": "I'll send you the supplier's annual report."
      }
    ],
    "term": "push back",
    "tip": "把時程往後延，by two days 是延後的長度。"
  },
  {
    "id": "business-7",
    "level": "B1",
    "name": "確認會議決議",
    "en": "Meeting minutes",
    "speaker": "Colleague",
    "steps": [
      {
        "goal": "確認採用哪個方案",
        "ask": "Did we settle on a launch plan?",
        "reply": "Yes, we'll start with a small pilot.",
        "miss": "We discussed several plans last year."
      },
      {
        "goal": "指出負責人",
        "ask": "Who's going to recruit the first ten customers?",
        "reply": "Lena agreed to handle recruitment.",
        "miss": "Ten customers are more than five."
      },
      {
        "goal": "確認截止日",
        "ask": "What should I put in the minutes?",
        "reply": "Please note that the list is due next Tuesday.",
        "miss": "Please book a room for ten minutes."
      }
    ],
    "term": "minutes",
    "tip": "在會議裡也指會議紀錄，常說 take the minutes。"
  },
  {
    "id": "business-8",
    "level": "B2",
    "name": "協商合約範圍",
    "en": "Scope negotiation",
    "speaker": "Client",
    "steps": [
      {
        "goal": "釐清追加需求",
        "ask": "Can we add weekend support to the current plan?",
        "reply": "Do you need full coverage or just urgent incident response?",
        "miss": "Do you like working on weekends?"
      },
      {
        "goal": "說明成本取捨",
        "ask": "Only urgent issues need a response.",
        "reply": "We can cover those if we move one weekday shift.",
        "miss": "Weekend support has no effect on staffing."
      },
      {
        "goal": "約定檢討時間",
        "ask": "I'd prefer to try it before committing.",
        "reply": "Let's run a four-week trial and review the response times together.",
        "miss": "Please commit to a full year today."
      }
    ],
    "term": "before committing",
    "tip": "正式承諾前，介系詞 before 後可用動名詞。"
  },
  {
    "id": "ai-5",
    "level": "A2",
    "name": "指定摘要格式",
    "en": "Shaping a summary",
    "speaker": "Assistant",
    "steps": [
      {
        "goal": "指定讀者",
        "ask": "Who will read this summary?",
        "reply": "Write it for new team members.",
        "miss": "Summarize the title only."
      },
      {
        "goal": "限制篇幅",
        "ask": "How long should it be?",
        "reply": "Keep it under a hundred words.",
        "miss": "Use a hundred paragraphs."
      },
      {
        "goal": "指定輸出欄位",
        "ask": "Which details should I include?",
        "reply": "List the owner, deadline and next step.",
        "miss": "Write as much as you can."
      }
    ],
    "term": "keep it under",
    "tip": "把長度限制在某數量以下，under 不含上限。"
  },
  {
    "id": "ai-6",
    "level": "B1",
    "name": "處理缺漏欄位",
    "en": "Handling missing data",
    "speaker": "Assistant",
    "steps": [
      {
        "goal": "禁止自行猜值",
        "ask": "Some rows have no date. Should I guess?",
        "reply": "Leave missing dates blank instead of guessing.",
        "miss": "Use today's date for every gap."
      },
      {
        "goal": "保留來源順序",
        "ask": "Should I sort the rows by date?",
        "reply": "Keep the original order so I can compare the files.",
        "miss": "Delete the rows without dates."
      },
      {
        "goal": "增加核對資訊",
        "ask": "How can I flag incomplete records?",
        "reply": "Add a column that lists the missing fields.",
        "miss": "Overwrite the original fields."
      }
    ],
    "term": "instead of guessing",
    "tip": "表示用前面的做法取代猜測，of 後接動名詞。"
  },
  {
    "id": "ai-7",
    "level": "B2",
    "name": "追查摘要的依據",
    "en": "Grounding a summary",
    "speaker": "Assistant",
    "steps": [
      {
        "goal": "要求逐項對應來源",
        "ask": "I found three reasons for the change.",
        "reply": "For each reason, cite the paragraph that supports it.",
        "miss": "Add two more reasons without checking."
      },
      {
        "goal": "分開推論與事實",
        "ask": "The report implies the team was understaffed.",
        "reply": "Label that as an inference unless the report states it explicitly.",
        "miss": "Present that as a confirmed fact."
      },
      {
        "goal": "移除缺乏依據的敘述",
        "ask": "I can't find any evidence for the last claim.",
        "reply": "Remove it and list the unanswered question separately.",
        "miss": "Invent a quotation to support it."
      }
    ],
    "term": "unless",
    "tip": "除非條件成立，否則採取前面所說的做法。"
  },
  {
    "id": "ai-8",
    "level": "B2",
    "name": "評估分類品質",
    "en": "Testing a classifier",
    "speaker": "Assistant",
    "steps": [
      {
        "goal": "定義比較基準",
        "ask": "Which examples should I use for evaluation?",
        "reply": "Use the same held-out examples for both models.",
        "miss": "Train each model on its test examples."
      },
      {
        "goal": "關注少數類別",
        "ask": "Overall accuracy is high. Is that enough?",
        "reply": "Report recall for each category, especially rare ones.",
        "miss": "Ignore the rare categories."
      },
      {
        "goal": "要求具體錯誤案例",
        "ask": "Where should I look for failure patterns?",
        "reply": "Group false negatives by topic and show one example per group.",
        "miss": "Only show successful predictions."
      }
    ],
    "term": "held-out examples",
    "tip": "預先保留、沒有用於訓練的評估樣本。"
  },
  {
    "id": "engineering-5",
    "level": "A2",
    "name": "回報重現步驟",
    "en": "Reproducing a bug",
    "speaker": "Tester",
    "steps": [
      {
        "goal": "描述起始操作",
        "ask": "How do I trigger the issue?",
        "reply": "Open the menu and tap Save twice.",
        "miss": "I usually use a keyboard."
      },
      {
        "goal": "交代實際結果",
        "ask": "What happens after the second tap?",
        "reply": "Two identical entries appear in the list.",
        "miss": "The button should be blue."
      },
      {
        "goal": "說明預期行為",
        "ask": "What should happen instead?",
        "reply": "The app should save just one entry.",
        "miss": "Two copies are better than one."
      }
    ],
    "term": "should",
    "tip": "描述軟體預期行為，實際行為則用現在式。"
  },
  {
    "id": "engineering-6",
    "level": "B1",
    "name": "解釋非同步畫面異常",
    "en": "Out-of-order responses",
    "speaker": "Reviewer",
    "steps": [
      {
        "goal": "描述競爭情況",
        "ask": "Why does the old search result flash on screen?",
        "reply": "An earlier request sometimes finishes after the latest one.",
        "miss": "All requests finish in order."
      },
      {
        "goal": "說明修正策略",
        "ask": "How can we keep the results current?",
        "reply": "Ignore responses that don't match the latest request ID.",
        "miss": "Always display the oldest result."
      },
      {
        "goal": "設計回歸測試",
        "ask": "How would you test that behavior?",
        "reply": "Resolve the second request first and check the final list.",
        "miss": "Test one request at a time."
      }
    ],
    "term": "out of order",
    "tip": "順序錯亂，修飾名詞時可寫 out-of-order responses。"
  },
  {
    "id": "engineering-7",
    "level": "B2",
    "name": "權衡資料查詢效能",
    "en": "Query performance",
    "speaker": "Tech lead",
    "steps": [
      {
        "goal": "指出量測瓶頸",
        "ask": "What's slowing down the dashboard?",
        "reply": "The trace shows most of the time is spent sorting rows.",
        "miss": "The dashboard uses a dark background."
      },
      {
        "goal": "提出減少工作量的方法",
        "ask": "Do we need to sort the entire table?",
        "reply": "We could filter by date before sorting the remaining rows.",
        "miss": "Let's sort every row twice."
      },
      {
        "goal": "設計對照測試",
        "ask": "How will you rule out a cache effect?",
        "reply": "I'll compare both queries under warm and cold cache conditions.",
        "miss": "I'll time only the second run."
      }
    ],
    "term": "rule out",
    "tip": "排除某個可能的原因，後面直接接受詞。"
  },
  {
    "id": "engineering-8",
    "level": "B2",
    "name": "事後檢討與改善",
    "en": "An incident review",
    "speaker": "Facilitator",
    "steps": [
      {
        "goal": "描述影響範圍",
        "ask": "Who was affected by the outage?",
        "reply": "Only users importing large files experienced timeouts.",
        "miss": "The outage affected everyone equally."
      },
      {
        "goal": "說明監控缺口",
        "ask": "Why didn't the alert fire?",
        "reply": "The average hid a sharp rise in tail latency.",
        "miss": "The alert fired immediately."
      },
      {
        "goal": "提出具體改善項目",
        "ask": "What will we change before the next release?",
        "reply": "We'll track the ninety-ninth percentile for imports and test the alert.",
        "miss": "We'll just keep watching the average."
      }
    ],
    "term": "tail latency",
    "tip": "少數特別慢的請求所花的時間，平均值可能看不出來。"
  },
  {
    "id": "media-5",
    "level": "A1",
    "name": "邀朋友看電影",
    "en": "Movie night",
    "speaker": "Friend",
    "steps": [
      {
        "goal": "選擇類型",
        "ask": "What kind of movie do you want to see?",
        "reply": "Let's watch a comedy.",
        "miss": "Let's buy a new television."
      },
      {
        "goal": "選擇開演時間",
        "ask": "There's a show at six and another at nine.",
        "reply": "Six works better for me.",
        "miss": "I need six tickets for nine people."
      },
      {
        "goal": "約定碰面地點",
        "ask": "Where should we meet before the movie?",
        "reply": "Let's meet outside the cinema.",
        "miss": "Let's meet after the movie ends."
      }
    ],
    "term": "works for me",
    "tip": "用於表示時間或提議適合自己。"
  },
  {
    "id": "media-6",
    "level": "A2",
    "name": "確認字幕設定",
    "en": "Choosing subtitles",
    "speaker": "Friend",
    "steps": [
      {
        "goal": "說明聽不清楚",
        "ask": "Is the sound too low?",
        "reply": "No, they're speaking too fast for me.",
        "miss": "Yes, the screen is too dark."
      },
      {
        "goal": "選擇字幕語言",
        "ask": "Should I turn on Chinese subtitles?",
        "reply": "Could we try English subtitles first?",
        "miss": "Could you turn off all the words?"
      },
      {
        "goal": "請對方倒回去",
        "ask": "Did you catch the last line?",
        "reply": "Not quite. Can you go back ten seconds?",
        "miss": "Please skip the next ten minutes."
      }
    ],
    "term": "catch the last line",
    "tip": "聽懂最後一句台詞，catch 在此是聽清楚。"
  },
  {
    "id": "media-7",
    "level": "B1",
    "name": "聽懂 Podcast 贊助段落",
    "en": "A podcast sponsor break",
    "speaker": "Listener",
    "steps": [
      {
        "goal": "指出內容轉折",
        "ask": "Why did the host stop telling the story?",
        "reply": "She's taking a short break to thank the sponsor.",
        "miss": "The story ended before it started."
      },
      {
        "goal": "辨別促銷條件",
        "ask": "Does the discount apply to every order?",
        "reply": "No, it's only for first-time customers.",
        "miss": "Yes, returning customers get it too."
      },
      {
        "goal": "接回故事主線",
        "ask": "Where were we before the break?",
        "reply": "The reporter had just found the missing letter.",
        "miss": "The sponsor sells travel bags."
      }
    ],
    "term": "Where were we?",
    "tip": "中斷後想接續原本的話題時可以這樣問。"
  },
  {
    "id": "media-8",
    "level": "B2",
    "name": "辨別標題誇大",
    "en": "Reading beyond a headline",
    "speaker": "Editor",
    "steps": [
      {
        "goal": "指出不當因果推論",
        "ask": "The headline says music improves productivity. Is that fair?",
        "reply": "The survey shows a link, but it doesn't establish cause and effect.",
        "miss": "A survey always proves causation."
      },
      {
        "goal": "限縮適用範圍",
        "ask": "Who actually took part in the survey?",
        "reply": "It only covered remote workers at one company.",
        "miss": "It included every worker worldwide."
      },
      {
        "goal": "改寫為精確標題",
        "ask": "Can you suggest a more accurate headline?",
        "reply": "Some remote workers report better focus with music.",
        "miss": "Music guarantees success for everyone."
      }
    ],
    "term": "report better focus",
    "tip": "以 report 表示受訪者自述，保留證據的限制。"
  }
];
