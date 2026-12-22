// Industry demand and how it maps to teaching. Replace the numbers here to refresh every view.
// now  = % of employers who call the skill core in 2025 (WEF Future of Jobs Report 2025, Figure 3.3)
// grow = net % of employers who expect its use to increase by 2030 (same report, Figure 3.4)
// The links between employer needs and course skills are our own draft, for faculty to check. The links between skills and topics are measured (evidence.js).
const DEMAND = {
  source: 'World Economic Forum, Future of Jobs Report 2025',
  url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/',
  date: 'January 2025',
  needs: [
    { n: 'Analytical thinking', now: 69, grow: 55 },
    { n: 'Resilience and agility', now: 67, grow: 66 },
    { n: 'Creative thinking', now: 57, grow: 66 },
    { n: 'Technological literacy', now: 51, grow: 68 },
    { n: 'Empathy and listening', now: 50, grow: 46 },
    { n: 'AI and big data', now: 45, grow: 87 },
    { n: 'Systems thinking', now: 42, grow: 51 },
    { n: 'Quality control', now: 35, grow: 20 },
    { n: 'Design and user experience', now: 25, grow: 45 },
    { n: 'Programming', now: 17, grow: 27 },
    { n: 'Environmental stewardship', now: 20, grow: 53 }
  ],
  domains: [] // filled by evidence.js
};

const ROLES = [
  { n: 'Student', goal: 'Student journey', lead: 'The student begins with the skills that employers need, takes a test to find gaps in knowledge and judgement, and then follows a personal learning plan.', steps: [
    ['Review employer demand', 'The skills map shows which skills employers need and which topics build them.', 'skills', 'Open Skills map'],
    ['Take the test', 'There are two tests, Core engineering and Design. Each has 25 questions and measures both knowledge of facts and judgement.', 'test', 'Open Test'],
    ['Review priority topics', 'The learning plan lists three topics, chosen from the test results and employer demand.', 'path', 'Open Learning plan'],
    ['Solve a problem in a pod', 'A small group solves one new problem together each week, and each student has a role.', 'pods', 'Open Pods'],
    ['Retake the test', 'A second attempt shows how much the scores have changed after practice.', 'test', 'Open Test']] },
  { n: 'Tutor', goal: 'Tutor journey', lead: 'The tutor compares employer demand with the results of the class, decides which course changes to accept, and tries each accepted change with one section.', steps: [
    ['Review employer demand', 'The skills map shows current demand and the topics that it affects.', 'skills', 'Open Skills map'],
    ['Review class results', 'The results table compares the scores of each pod, skill by skill.', 'class', 'Open Class results'],
    ['Decide on proposals', 'The tutor can accept a suggested course change, edit it or keep the course as it is.', 'class', 'Open Class results'],
    ['Run the weekly pods', 'The tutor chooses the pod size, starting from three students, and each pod receives one new problem each week.', 'pods', 'Open Pods'],
    ['Start a trial', 'An accepted change is first tried in one section of the course.', 'refresh', 'Open Course updates']] },
  { n: 'Curriculum lead', goal: 'Curriculum lead journey', lead: 'The curriculum lead updates the course every semester. Each accepted change is tried in one section before the lead decides whether to adopt, revise or stop it.', steps: [
    ['Review employer demand', 'The skills map compares demand today with the growth expected by 2030.', 'skills', 'Open Skills map'],
    ['Review accepted changes', 'The course updates page lists the changes that tutors have accepted.', 'refresh', 'Open Course updates'],
    ['Run a trial', 'One change is tried in one section before it reaches the whole course.', 'refresh', 'Open Course updates'],
    ['Record the decision', 'After the trial, the change is adopted, revised or stopped.', 'refresh', 'Open Course updates']] },
  { n: 'Industry partner', goal: 'Industry partner journey', lead: 'The industry partner reviews the skills that employers need, tests how a change in demand would affect teaching, and follows how the course content responds.', steps: [
    ['Check demand figures', 'The skills map shows survey figures for 11 skills that employers need.', 'skills', 'Open Skills map'],
    ['Simulate a change', 'Raising or lowering the demand for one skill shows how the teaching priorities would change.', 'skills', 'Open Skills map'],
    ['Review course changes', 'The course updates page shows which changes are proposed, in trial or adopted.', 'refresh', 'Open Course updates']] }
];

// What each page is, and which pages each role sees. Level: Main, Supporting or Reference.
const PAGE = {
  journeys: ['Home', 'This page lists the steps for the selected role and the pages that the role uses.'],
  pods: ['Pods', 'This page explains how small groups solve one new problem together each week, and the tutor can choose their size.'],
  skills: ['Skills map', 'This page links employer demand to course skills, topics to teach and student priorities.'],
  test: ['Test', 'This page has two tests, Core engineering and Design, with 25 questions each. Facts and judgement are scored separately.'],
  path: ['Learning plan', 'This page gives the student three priority topics, each with a problem to solve in a pod.'],
  class: ['Class results', 'This page shows the results of each pod and the course changes that the tutor needs to decide on.'],
  refresh: ['Course updates', 'This page follows each course change from the first proposal to the final decision.']
};
const ACCESS = [
  [['pods'], ['test'], ['path'], ['skills']],
  [['class', 'Main'], ['pods', 'Main'], ['test', 'Main'], ['refresh', 'Supporting'], ['skills', 'Supporting'], ['path', 'Reference']],
  [['refresh', 'Main'], ['skills', 'Main'], ['pods', 'Supporting'], ['class', 'Supporting'], ['test', 'Reference'], ['path', 'Reference']],
  [['skills', 'Main'], ['refresh', 'Supporting'], ['pods', 'Supporting'], ['class', 'Reference'], ['test', 'Reference'], ['path', 'Reference']]
];
const ROLE_NOTE = [
  'Take the test and follow a personal learning plan.',
  'Review class results and decide on course proposals.',
  'Run the course update each semester.',
  'Check skill demand and see how courses respond.'
];
