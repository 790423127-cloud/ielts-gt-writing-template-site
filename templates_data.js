// Task 1 · 2 套通用模板 · Task 2 · 3 套通用模板（按题目问法分）
window.TEMPLATES_DATA = {
  T2_C_ROUTES: [
    '原因+观点', '问题+解决', '影响+解决', '原因+优缺点', '观点+延伸',
    '预测+原因', '原因+正负判断', '原因+正面论证', '双判断', '原因+解决'
  ],
  TEMPLATE_ORDER: ['t1_formal', 't1_personal', 't2_opinion', 't2_two_sides', 't2_two_question'],
  /** Task 2 第一段（开头）改写 · 三句结构 · 5.0 难度 */
  T2_INTRO_GUIDE: {
    title: 'Task 2 第一段怎么改写（背 3 句结构）',
    summary: '开头固定写 3 句：① 改写题目背景 → ② 表态或预告要写什么 → ③ 万能收尾句。不要抄原题整句，换几个简单词即可。',
    steps: [
      { n: 1, zh: '改写题目背景', en: '把题目第一句换成自己的话（换同义词、改语序、可删细节）', tip: '5 分不用高级词：popular → more popular；in many countries today → in many countries' },
      { n: 2, zh: '第二句：按模板表态/预告', en: '立场题写 agree/disagree；双方题写两边+倾向；双问题写 I will explain... and...', tip: '这一句必须直接回应题目问什么' },
      { n: 3, zh: '万能收尾（背一句）', en: 'In this essay, I will... 预告下文结构', tip: '三种模板各背一句，考场上不用想' }
    ],
    paraphrase: [
      { from: 'more and more popular', to: 'are becoming more popular' },
      { from: 'Nowadays many people complain that...', to: 'Many people today say they cannot...' },
      { from: 'In the future, more people will choose to...', to: 'In the future, more people may... and not...' },
      { from: 'is becoming increasingly common', to: 'is becoming common in many countries' },
      { from: 'Do you agree or disagree?', to: '（放进第二句）I agree / I disagree / I mostly agree because...' },
      { from: 'Why...? What is your opinion?', to: '（第二句）I will explain why... and give my opinion' }
    ],
    avoid: ['照抄题目整句', '开头写太长（超过 4 句）', '第一段就开始举详细例子', '漏表态或漏预告两问']
  },
  TEMPLATES: {
    t1_formal: {
      id: 't1_formal',
      name: 'T1-① 机构/陌生人正式信',
      en: 'Formal · 9 题通用',
      target: '160-180词',
      use: '收信人：机构、公司、陌生负责人（9 题）。固定称呼收尾，三个 bullet 用 Regarding the first/second/third point 各写一段。',
      when: ['投诉 3', '申请 2', '咨询 2', '反馈 1', '正式请求/邀请 1'],
      appliesTo: [
        'b15-t1-task1', 'b15-t4-task1', 'b17-t1-task1', 'b17-t2-task1',
        'b18-t1-task1', 'b18-t3-task1', 'b19-t3-task1', 'b20-t3-task1', 'b20-t4-task1'
      ],
      fixed: [
        'Dear Sir or Madam,',
        'I am writing to [purpose] regarding [topic]. I am [who you are], and I would like to give you the details below.',
        'Regarding the first point, [answer bullet 1]. [specific detail or example].',
        'Regarding the second point, [answer bullet 2]. [extra detail, result, or reason].',
        'Regarding the third point, [answer bullet 3]. [specific detail].',
        'Thank you for your attention to this matter. I would appreciate a reply when convenient. I look forward to hearing from you soon.',
        'Yours faithfully,',
        '[Your Name]'
      ],
      wordBoost: {
        title: '某段字数不够时，在该段末尾加 1 句（勿每段都加）',
        anyParagraph: [
          'For example, this happened last Saturday at my home.',
          'I can give you more details if you need them.',
          'This problem is important to me, so I hope you can help.'
        ]
      },
      notes: [
        '判断：题目写给 manager/director/company/customer service 等陌生人 → 用本模板',
        'purpose 示例：complain / apply / request information / give feedback / invite',
        '不按投诉/申请分模板，只按收信人分；小题型只影响方括号里填什么'
      ],
      avoid: ['Hi / Best wishes', '漏写任一 bullet', '把三个 bullet 挤进两段'],
      minWords: 160,
      maxWords: 180
    },
    t1_personal: {
      id: 't1_personal',
      name: 'T1-② 熟人/私人信',
      en: 'Personal · 15 题通用',
      target: '160-180词',
      use: '收信人：朋友、同事、邻居、房东、老师、认识的活动组织者（15 题）。Hi/Dear + First/Also/Finally 各对应 bullet 1/2/3。',
      when: ['请求 3', '道歉 2', '感谢 1', '邀请 3', '安排 2', '咨询/反馈 2', '建议/分享 2'],
      appliesTo: [
        'b15-t2-task1', 'b15-t3-task1', 'b16-t1-task1', 'b16-t2-task1', 'b16-t3-task1',
        'b16-t4-task1', 'b17-t3-task1', 'b17-t4-task1', 'b18-t2-task1', 'b18-t4-task1',
        'b19-t1-task1', 'b19-t2-task1', 'b19-t4-task1', 'b20-t1-task1', 'b20-t2-task1'
      ],
      fixed: [
        'Dear [Name], / Hi [Name],',
        'I hope you are well. I am writing to [purpose] about [topic].',
        'First, [answer bullet 1]. [specific detail].',
        'Also, [answer bullet 2]. [extra detail or reason].',
        'Finally, [answer bullet 3]. [plan / offer / request with detail].',
        'Please let me know what you think when you have time. I would really appreciate your reply. / Let me know what you think when you have time. I would love to hear from you soon.',
        'Kind regards, / Best wishes,',
        '[Your Name]'
      ],
      wordBoost: {
        title: '某段字数不够时，在该段末尾加 1 句',
        anyParagraph: [
          'I wanted to explain this because it is important to me.',
          'I hope this is not too much trouble for you.',
          'Thanks for your help.'
        ]
      },
      notes: [
        '很熟：Hi + Best wishes；礼貌熟人：Dear + Kind regards',
        'First = bullet1，Also = bullet2，Finally = bullet3，顺序与题目一致',
        '同一模板覆盖请求/道歉/邀请等所有私人信小题型'
      ],
      avoid: ['Dear Sir or Madam', 'Yours faithfully', '漏 bullet 或打乱顺序'],
      minWords: 160,
      maxWords: 180
    },
    t2_opinion: {
      id: 't2_opinion',
      name: 'T2-① 立场判断',
      en: 'Opinion · 6 题通用',
      target: '255-275词',
      use: '题目问 agree/disagree、good/bad、your opinion 等单一立场。开头改写+表态，两段理由，结尾重申立场。',
      when: ['agree/disagree 6', 'good/bad 2', 'opinion 1'],
      appliesTo: [
        'b15-t3-task2', 'b17-t3-task2', 'b18-t1-task2', 'b18-t2-task2', 'b20-t1-task2', 'b20-t3-task2'
      ],
      fixed: [
        'Nowadays, [topic] is an important issue. Some people think [opposite idea]. I agree / disagree because [main reason]. In this essay, I will explain my opinion clearly.',
        'Firstly, [reason 1]. [simple explanation]. For example, [life example]. [result].',
        'Secondly, [reason 2]. [simple explanation]. For example, [second example]. However, [small opposite point if needed].',
        'In conclusion, I agree / disagree because [reason 1] and [reason 2].'
      ],
      wordBoost: {
        title: '某段字数不够时，在该段末尾加 1 句',
        anyParagraph: [
          'For example, this is common in many countries.',
          'This affects ordinary families, not only rich people.',
          'Over time, this can change how people live.'
        ]
      },
      notes: [
        '判断：只有一个判断任务 → 用本模板',
        'Firstly / Secondly / In conclusion 三标记必须保留',
        '立场写清楚：agree / disagree / mostly agree / mainly negative'
      ],
      avoid: ['Discuss both views', '漏写 In conclusion', '两个问号却只用一段回答'],
      introRewrite: {
        sentence2: 'I agree / I disagree / I mostly agree / I think this is mostly good or bad because [简单原因].',
        sentence3: 'In this essay, I will explain my opinion clearly.',
        formulas: [
          '[改写题目]. I agree with this idea because [原因]. In this essay, I will explain my opinion clearly.',
          '[改写题目]. I think this is mostly a bad thing because [原因]. In this essay, I will explain my opinion clearly.',
          '[改写题目]. I mostly agree because [原因]. In this essay, I will explain my opinion clearly.'
        ],
        example: {
          prompt: 'In the future, more people will choose to go on holiday in their own country and not travel abroad on holiday. Do you agree or disagree?',
          lines: [
            'In the future, more people may go on holiday in their own country and not travel abroad.',
            'I agree with this idea because it is cheaper and easier for many families.',
            'In this essay, I will explain my opinion clearly.'
          ]
        }
      },
      minWords: 255,
      maxWords: 275
    },
    t2_two_sides: {
      id: 't2_two_sides',
      name: 'T2-② 双方权衡',
      en: 'Two sides · 5 题通用',
      target: '255-275词',
      use: '题目问 discuss both views、advantages/disadvantages、outweigh 等。开头点明双方+你的倾向，各写一边，结尾选边。',
      when: ['discuss both 3', 'outweigh 2', 'advantages/disadvantages 1'],
      appliesTo: [
        'b15-t4-task2', 'b16-t2-task2', 'b17-t4-task2', 'b19-t4-task2', 'b20-t2-task2'
      ],
      fixed: [
        'Nowadays, [topic] is common. It has good and bad points / two different views. I think [your side] is stronger. In this essay, I will discuss both sides and give my view.',
        'On the one hand, [side A / advantage]. [simple explanation]. For example, [example A]. [result A].',
        'On the other hand, [side B / disadvantage]. [simple explanation]. For example, [example B]. [result B].',
        'In conclusion, both sides are important, but I think [your side] is stronger because [simple reason].'
      ],
      wordBoost: {
        title: '某段字数不够时，在该段末尾加 1 句',
        anyParagraph: [
          'For example, this happens at work, at school, or when shopping.',
          'However, this also creates problems for some people.',
          'Both sides are real, but I think one side is stronger.'
        ]
      },
      notes: [
        '判断：题目出现 both views / advantages and disadvantages → 用本模板',
        'On the one hand / On the other hand / In conclusion 三标记必须保留',
        '必须两边都写，结尾明确站队'
      ],
      avoid: ['只写一方', '没有 In conclusion 选边', '把双方挤进一段'],
      introRewrite: {
        sentence2: 'It has good and bad points, but I think the good/bad points are a little stronger. / Both ideas are OK, but I think [A] is better.',
        sentence3: 'In this essay, I will discuss both sides and give my view.',
        formulas: [
          '[改写题目]. It has good and bad points, but I think the good points are a little stronger. In this essay, I will discuss both sides and give my view.',
          '[改写题目]. Both ideas are OK, but I think trying new things is better for most people. In this essay, I will discuss both sides and give my view.'
        ],
        example: {
          prompt: 'In many countries, paying for things using mobile phone apps is becoming increasingly common. Does this development have more advantages or more disadvantages?',
          lines: [
            'Paying by mobile phone apps is becoming common in many countries.',
            'It has good and bad points, but I think the good points are a little stronger.',
            'In this essay, I will discuss both sides and give my view.'
          ]
        }
      },
      minWords: 255,
      maxWords: 275
    },
    t2_two_question: {
      id: 't2_two_question',
      name: 'T2-③ 双问题',
      en: 'Two questions · 13 题通用',
      target: '255-275词',
      use: '题目有两个问号或两个独立任务（why+opinion、problems+solutions 等）。开头预告两问，一问一段，结尾概括。',
      when: ['原因+观点 1', '问题+解决 2', '影响+解决 1', '原因+优缺点 2', '预测+原因 1', '双判断 1', '等 13 题'],
      appliesTo: [
        'b15-t1-task2', 'b15-t2-task2', 'b16-t1-task2', 'b16-t3-task2', 'b16-t4-task2',
        'b17-t1-task2', 'b17-t2-task2', 'b18-t3-task2', 'b18-t4-task2', 'b19-t1-task2',
        'b19-t2-task2', 'b19-t3-task2', 'b20-t4-task2'
      ],
      fixed: [
        'Nowadays, [topic]. This is a common problem / important topic in modern life. I will write about [question 1] and [question 2]. In this essay, I will answer both questions clearly.',
        'Regarding the first question, [direct answer to question 1]. [simple explanation]. For example, [example]. [result].',
        'Regarding the second question, [direct answer to question 2]. [simple explanation]. [solution / opinion / result].',
        'In conclusion, [question 1 answer], but [question 2 answer].'
      ],
      wordBoost: {
        title: '某段字数不够时，在该段末尾加 1 句',
        anyParagraph: [
          'This is why the first question matters in daily life.',
          'For the second question, action is also important.',
          'Both answers show why this topic is important.'
        ]
      },
      notes: [
        '判断：两个问号 / Why+What/How / problems+solutions → 用本模板',
        'Regarding the first/second question 两标记必须保留',
        '先问先答，顺序与题目一致'
      ],
      avoid: ['只答一问', '把两问混在一段', '漏写 Regarding the second question'],
      introRewrite: {
        sentence2: 'I will explain why... and give my opinion. / I will write about the problems... and what we can do. / I will explain why... and say whether it is good or bad.',
        sentence3: 'In this essay, I will answer both questions clearly.',
        formulas: [
          '[改写题目]. I will explain why people like them and give my opinion. In this essay, I will answer both questions clearly.',
          '[改写题目]. I will write about the problems of poor sleep and what we can do. In this essay, I will answer both questions clearly.',
          '[改写题目]. I will explain why and say whether it is good or bad. In this essay, I will answer both questions clearly.'
        ],
        example: {
          prompt: 'In many countries today, crime novels and TV crime dramas are becoming more and more popular. Why do you think these books and TV shows are popular? What is your opinion of crime fiction and TV crime dramas?',
          lines: [
            'Crime books and crime TV shows are becoming more popular in many countries.',
            'I will explain why people like them and give my opinion.',
            'In this essay, I will answer both questions clearly.'
          ]
        }
      },
      minWords: 255,
      maxWords: 275
    }
  }
};

// 最终学习版只显示固定模板和右侧范文，避免额外扩写块造成左右不一致。
Object.values(window.TEMPLATES_DATA.TEMPLATES).forEach(t => { delete t.wordBoost; });
