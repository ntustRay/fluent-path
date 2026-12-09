// Two common items and three parallel follow-up pairs per skill. First option is the key before shuffling.
export const assessment = [
  [
    [
      "We need to postpone the visit. When will we go?",
      "Later than planned",
      "Earlier than planned",
      "At the same time",
    ],
    ["Which word means something you can trust to work well?", "Reliable", "Temporary", "Familiar"],
    ["Which one can you sit on?", "A chair", "A window", "A wall"],
    ["I am thirsty. What do I need?", "A drink", "A coat", "A nap"],
    ["Can I borrow your pen? What will I do later?", "Give it back", "Sell it", "Throw it away"],
    ["Which is the opposite of narrow?", "Wide", "Slow", "Late"],
    [
      "The results are tentative. What does that mean?",
      "They could change",
      "They are final",
      "They are impossible",
    ],
    [
      "A proposal is feasible. What can we conclude?",
      "It can be carried out",
      "It has been rejected",
      "It is compulsory",
    ],
  ],
  [
    ["I usually ___ the train, but today I’m driving.", "take", "took", "taking"],
    ["I ___ here since 2020 and still enjoy it.", "have lived", "am living", "live"],
    ["My brother ___ a bike.", "has", "have", "having"],
    ["___ two chairs in the room.", "There are", "There is", "It is"],
    ["She ___ to work yesterday.", "walked", "walks", "walk"],
    ["What ___ you doing when I called?", "were", "do", "are"],
    ["Had I known about the delay, I ___ later.", "would have left", "will leave", "had left"],
    ["The report, ___ findings are disputed, is under review.", "whose", "which", "that"],
  ],
  [
    ["The café is open daily except Tuesday. When is it closed?", "Tuesday", "Saturday", "Every day"],
    [
      "Seats are held until 9:15. After that, anyone may use them. You arrive at 9:20. What might happen?",
      "Someone else may have your seat",
      "You must pay extra",
      "Your seat is guaranteed",
    ],
    [
      "The shop opens at nine. Can you go in at eight?",
      "No, it’s too early",
      "Yes, it’s open",
      "It never opens",
    ],
    ["Mia has a blue coat and red shoes. What is red?", "Her shoes", "Her coat", "Her hat"],
    [
      "Please return the book by Thursday. What’s the latest day to return it on time?",
      "Thursday",
      "Friday",
      "Wednesday",
    ],
    ["Buy two and get a third free. If you take three, how many do you pay for?", "Two", "Three", "One"],
    [
      "Unless objections arrive by noon, the draft will stand. Someone objects at 11:50. What follows?",
      "Automatic approval is no longer assured",
      "The draft must be deleted",
      "The deadline moves to tomorrow",
    ],
    [
      "‘I could send it on Friday.’ You need it by Thursday. Which reply clarifies your constraint politely?",
      "Could we move that up a day? I need it by Thursday.",
      "Friday sounds perfect.",
      "I’ll read it next week.",
    ],
  ],
  [
    [
      "When does the train leave?",
      "At ten fifteen",
      "At ten fifty",
      "At nine fifteen",
      "The train to Westport leaves at ten fifteen.",
    ],
    [
      "What has changed?",
      "The meeting place",
      "The start time",
      "The date",
      "We’re still meeting at three today, but come to the library instead of the café.",
    ],
    ["Which animal do you hear about?", "A dog", "A cat", "A bird", "My dog is very friendly."],
    ["How many apples are there?", "Two", "Three", "Ten", "There are two apples in my bag."],
    [
      "What does Sam want?",
      "Some water",
      "Coffee",
      "Tea",
      "No coffee for me, thanks. Could I have some water instead?",
    ],
    [
      "Which bus should you take?",
      "Number sixteen",
      "Number sixty",
      "Number six",
      "Take bus sixteen. That’s one six, not six zero.",
    ],
    [
      "What is the speaker suggesting?",
      "Wait for more evidence",
      "Approve the plan now",
      "Reject the idea permanently",
      "I’m not ruling it out. I’d just rather see another month of data before we commit.",
    ],
    [
      "Which condition must be met first?",
      "Finance must confirm the cost",
      "The client must change the scope",
      "The team must book a room",
      "We can go ahead without another client meeting, provided finance signs off on the revised estimate.",
    ],
  ],
];
export const skillNames = [
  ["單字", "Vocabulary"],
  ["文法", "Grammar"],
  ["閱讀與應答", "Reading"],
  ["聽力", "Listening"],
];
export function testItem(answers) {
  const n = answers.length,
    area = n % 4,
    round = Math.floor(n / 4);
  const first = [answers[area], answers[area + 4]].filter((v) => v === 1).length;
  const index = round < 2 ? round : 2 + first * 2 + (round - 2);
  return { area, index, row: assessment[area][index] };
}
export function estimate(answers) {
  return assessment.map((_, i) => {
    const scores = answers.filter((a, n) => n % 4 === i);
    if (scores.length < 4 || scores.some((s) => s < 0)) return null;
    const total = scores.reduce((a, b) => a + b, 0);
    return ["A1", "A1", "A2", "B1", "B2"][total];
  });
}
