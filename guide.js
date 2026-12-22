// Help layer: hover boxes, first-visit tour and "Explain this page".
// Each entry: [selector, name, what it is, who it is for, how to use it, what comes next]
{
const HELP = {
  journeys: [
    ['#roles', 'Role selector', 'Buttons for the four types of user.', 'All users.', 'Select a role to load its journey.', 'Open the first step of the journey.'],
    ['#jour', 'Journey steps', 'The steps for the selected role, in order, with live progress.', 'All users.', 'Follow the numbers. Each button opens the page for that step.', 'Return here after finishing a step.'],
    ['#pagebox', 'Workspace', 'A short description of every page the role can open.', 'All users.', 'Select a card to open the page. Main pages matter most for the role, then Supporting, then Reference.', 'Open the first card.']
  ],
  skills: [
    ['#doms', 'Domain selector', 'Switches the map between eight subject areas.', 'Tutors and curriculum leads.', 'Select a domain. Core engineering and Design each have a test.', 'Check the topics at the top of the third column.'],
    ['#modes', 'Demand measure', 'Three views: employer demand today, employer demand to 2030, and growth in research papers.', 'Curriculum leads and industry partners.', 'Select a measure to recalculate the map.', 'Compare the topic order under each measure.'],
    ['#mapbox', 'Skills map', 'A network of employer needs, course skills, topics and student priorities.', 'All users.', 'Point to an item to see its links, or select it to keep them highlighted. Colour shows the student’s score.', 'Open Learning plan for the full plan.'],
    ['#evid', 'Research and industry evidence', 'The number of papers, the growth and the use of AI for each topic, with industry findings.', 'Curriculum leads, tutors and industry partners.', 'Select a topic to highlight it on the map. Open a source to read it.', 'Compare a growing topic with what the course teaches now.'],
    ['#trybox', 'Demand simulator', 'A slider that changes one employer need for testing.', 'Industry partners and curriculum leads.', 'Choose a need, then move the slider. The map and lists recalculate.', 'Use the reset button to restore the survey figures.'],
    ['#teach', 'Teaching priorities', 'Topics ranked by employer demand multiplied by the student’s gap.', 'Tutors and curriculum leads.', 'Read from the top. A longer bar means a higher priority.', 'Open Class results to review proposals.'],
    ['#ups', 'Skill priorities', 'Course skills ranked for this student, with current scores.', 'Students and tutors.', 'Read from the top. Teamwork is practised in every pod, so it has no test score.', 'Open Learning plan for practice problems.']
  ],
  pods: [
    ['#podbox', 'A pod at work', 'The students in one pod and the role that each one has this week.', 'Students and tutors.', 'Select a week to change the roles. Select a student to read the role.', 'Read how one week works.'],
    ['#podset', 'Pod size', 'The number of students in each pod, from three to eight.', 'Tutors. Other users can see the size.', 'Select a number. The roles and the weeks change to match.', 'Read how a pod of that size works.'],
    ['#podplan', 'Planning pods', 'How a pod of the chosen size works, and how the class divides into pods.', 'Tutors.', 'Enter the number of students in the class.', 'Start with week 1.'],
    ['#podweek', 'One week in a pod', 'The four steps that a pod follows with each problem.', 'Students and tutors.', 'Read the steps from left to right.', 'Open Test to answer alone first.'],
    ['#podev', 'Research behind pods', 'Studies and standards on group learning, pod size, set roles and AI, with their limits.', 'Tutors and curriculum leads.', 'Select the heading to open or close it.', 'Open Class results to compare pods.']
  ],
  test: [
    ['#subj', 'Test selector', 'Switches between the Core engineering test and the Design test.', 'Students and tutors.', 'Select a test. The answers in the other test are kept.', 'Answer the next question.'],
    ['#rubgrid', 'Rubric for creativity and innovation', 'Five design skills with a description of each scoring level.', 'Students, tutors and assessors.', 'Read across a row to see how an answer can improve. The marked level is the average so far.', 'Answer more questions to update the levels.'],
    ['#stages', 'Stage progress', 'Progress and score for the five stages.', 'Students.', 'The coloured tile is the current stage. The pass mark is 12 out of 20.', 'Complete five questions to see the stage result.'],
    ['#quiz', 'Question panel', 'One question at a time, with a fact and a critical question.', 'Students, alone or in a pod.', 'Answer the fact, then choose the best response. Answers can’t be changed.', 'Read the explanation, then select Next question.'],
    ['#graph', 'Knowledge graph', 'A 3D view of scores by topic, skill and job task.', 'Students and tutors.', 'Drag to rotate. Select a point to see its score.', 'Use the coral points to choose what to revise.'],
    ['#perf', 'Performance', 'Separate scores for facts, judgement and five skills.', 'Students and tutors.', 'Compare the fact score with the judgement score.', 'Open Learning plan to work on the lowest skill.'],
    ['#rub', 'Rubric', 'The four scoring levels for critical questions, with the number of answers at each level.', 'Students, tutors and assessors.', 'Read the description under each level.', 'Compare the counts again after the next stage.'],
    ['#sys', 'Recommendations', 'Teaching suggestions produced by fixed rules.', 'Tutors.', 'Read each suggestion with its reason.', 'Open Class results to act on a proposal.'],
    ['[data-view=test] details', 'Reference', 'The full question list and the scoring rules.', 'Tutors and faculty reviewers.', 'Select a heading to open it.', 'Report any correction to the course team.']
  ],
  path: [
    ['#plan', 'Priority topics', 'Three topics chosen from test results and employer demand.', 'Students.', 'Read the reason on one side and the pod problem on the other.', 'Retake the test after practice.'],
    ['#pod', 'Suggested pod role', 'A group role based on the student’s strongest skill.', 'Students and tutors.', 'Use the role for one problem, then change roles.', 'Return to the test.']
  ],
  class: [
    ['#heat', 'Results table', 'Scores by skill for one live student and five sample pods.', 'Tutors.', 'Read down a column to compare pods. Read across a row to compare skills.', 'Review the proposals below the table.'],
    ['#props', 'Course proposals', 'Suggested course changes, ranked by demand and class results.', 'Tutors.', 'Accept a proposal, edit its wording, or keep the course unchanged.', 'Accepted proposals appear on the Course updates page.']
  ],
  refresh: [
    ['#board', 'Course updates', 'All course changes, grouped by status.', 'Curriculum leads and tutors.', 'Use the buttons on a card to start a trial or record a decision.', 'Adopted changes are used next semester.']
  ],
  all: [
    ['.who', 'Role', 'Sets which pages and features are shown.', 'All users.', 'Choose a role from the list.', 'Open the first page in the menu.'],
    ['header a[href="#journeys"]', 'Home', 'Steps for each type of user.', 'All users.', 'Select to open.', 'Choose a role.'],
    ['header a[href="#skills"]', 'Skills map', 'Links between employer demand, teaching and student results.', 'All users.', 'Select to open.', 'Select a point on the map.'],
    ['header a[href="#pods"]', 'Pods', 'How a small group of students solves one new problem together each week.', 'All users.', 'Select to open.', 'Select a week to see the roles change.'],
    ['header a[href="#test"]', 'Test', 'Two tests with 25 questions each: Core engineering and Design.', 'Students.', 'Select to open. Progress is saved in this browser.', 'Answer the next question.'],
    ['header a[href="#path"]', 'Learning plan', 'A learning plan with three priority topics.', 'Students.', 'Select to open.', 'Start with the first topic.'],
    ['header a[href="#class"]', 'Class results', 'Scores by pod and course proposals.', 'Tutors.', 'Select to open.', 'Review the proposals.'],
    ['header a[href="#refresh"]', 'Course updates', 'Status of every course change.', 'Curriculum leads.', 'Select to open.', 'Start a trial.'],
    ['.demo', 'Simulated student', 'Answers the test automatically, using a chosen profile.', 'Presenters and new users.', 'Choose a profile and select Run simulation. Your own answers are kept.', 'Stop the simulation to return to your test.'],
    ['footer', 'Reset this session', 'Clears all answers and decisions in this browser.', 'All users.', 'Select it twice to confirm. This can’t be undone.', 'Begin a new test.']
  ]
};
const TOURALL = [
  ['journeys', '#jour', 'Journey steps', 'NavKram links employer demand, teaching and student results. This page explains the journey of each type of user and lists the steps. Each step has a short description, live progress and a button that opens the page where the work is done.'],
  ['journeys', '#roles', 'Role selector', 'These buttons switch between student, tutor, curriculum lead and industry partner. The menu, the steps and the page list change to match the selected role.'],
  ['journeys', '#pagebox', 'Workspace', 'This list explains each page the role can open. Students see only the pages they need. Other roles see every page, marked Main, Supporting or Reference.'],
  ['pods', '#podbox', 'Pods', 'A pod is a small group of students who solve one new problem together each week. Each student has a role, and the roles change every week. The tutor chooses the size, starting from three students.'],
  ['skills', '#mapbox', 'Skills map', 'This network has four columns: industry needs, course skills, topics to teach and student priorities. Colour shows the student’s score. The highlighted path leads to the highest priority, and the order changes after each test answer.'],
  ['skills', '#evid', 'Research and industry evidence', 'This table shows how research on each topic has changed since 2023, how often it uses AI, and what industry reports say.'],
  ['skills', '#trybox', 'Demand simulator', 'This slider raises or lowers one employer need. The map and the priority lists recalculate immediately, and a button restores the survey figures.'],
  ['test', '#subj', 'Two tests', 'Choose Core engineering or Design. Each test keeps its own answers and scores, and the learning plan follows the test that is open. The Design test also has a rubric for creativity and innovation.'],
  ['test', '#quiz', 'Question panel', 'Each test has 25 questions in five stages. Each question has a fact worth 1 point and a critical question worth up to 3 points. An explanation appears after the second answer.'],
  ['test', '#graph', 'Knowledge graph', 'This graph shows scores for topics, skills and job tasks. Grey means not tested, coral is below 50%, yellow is 50 to 74% and blue is 75% or more. Drag it to rotate.'],
  ['path', '#plan', 'Priority topics', 'This page lists three topics for the student to work on. Each one shows the current score, the employer need it supports and a problem to solve in a pod.'],
  ['class', '#props', 'Course proposals', 'These are course changes suggested from class results and employer demand. The tutor can accept a proposal, edit its wording or keep the course unchanged.'],
  ['refresh', '#board', 'Course updates', 'This board shows every course change by status: proposed, accepted, in trial or decided. The curriculum lead starts trials and records decisions here.'],
  ['journeys', '#help', 'Help controls', 'These buttons repeat the tour, show what you can do on the current page and turn hover help on or off. Hover help shows a description when the pointer rests on a feature.']
];
let TOUR = [], PAGES = [];
const shown = sel => { const e = document.querySelector(sel); return !!e && !(Platform.role() === 0 && e.closest('.staff')) && !(sel.startsWith('header a') && !e.isConnected); };
const $ = i => document.getElementById(i), GK = 'core-eng-guide-1', LAB = ['What it is', 'Who it’s for', 'How to use it', 'What’s next'];
const calm = matchMedia('(prefers-reduced-motion: reduce)'), hover = matchMedia('(hover: hover)');
let G = { seen: false, tips: true };
try { const x = JSON.parse(localStorage.getItem(GK)); if (x && typeof x === 'object') G = Object.assign(G, x); } catch (e) {}
const keep = () => { try { localStorage.setItem(GK, JSON.stringify(G)); } catch (e) {} };
const view = () => { const h = location.hash.slice(1); return Platform.allowed().includes(h) ? h : 'journeys'; };
const nav = () => { const a = document.querySelector('header nav a[aria-current]'), n = a && a.parentNode; if (n) n.scrollLeft = a.offsetLeft - n.offsetLeft - 20; };
const facts = h => `<dl>${LAB.map((l, i) => `<div><dt>${l}</dt><dd>${h[i + 2]}</dd></div>`).join('')}</dl>`;

document.head.insertAdjacentHTML('beforeend', `<style>
#help{display:flex;flex-wrap:wrap;gap:8px}#help button{background:#fff;min-height:44px;font-size:15px;padding:8px 16px}
.glass{background:linear-gradient(145deg,rgba(255,255,255,.17),rgba(255,255,255,.03) 42%,rgba(255,255,255,.08)),rgba(16,24,40,.38);-webkit-backdrop-filter:blur(22px) saturate(1.9) brightness(.42);backdrop-filter:blur(22px) saturate(1.9) brightness(.42);color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.75),inset 0 0 28px rgba(255,255,255,.1);text-shadow:0 1px 2px rgba(0,0,0,.35)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.glass{background:rgba(24,30,42,.94)}}
.glass dl{margin:12px 0 0;display:grid;gap:8px;font-size:14px;line-height:20px}.glass dt{color:#b9cdff;font-weight:600}.glass dd{margin:0}
#tip{position:fixed;z-index:40;width:min(340px,calc(100vw - 24px));padding:18px 20px;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .16s}#tip.on{opacity:1;visibility:visible}#tip b{font-size:17px}
#spot{position:fixed;z-index:50;border-radius:18px;box-shadow:0 0 0 200vmax rgba(0,0,0,.62);outline:3px solid #fff;transition:all .25s;pointer-events:none}#veil{position:fixed;inset:0;z-index:49}
#tour{position:fixed;z-index:51;width:min(430px,calc(100vw - 24px));padding:24px}#tour h2{font-size:28px;line-height:32px;margin-top:16px}#tour p{margin-top:10px;line-height:25px}#tour .n{display:flex;justify-content:space-between;gap:12px;font-size:14px;line-height:20px;margin:0}#tour .n b{font-size:16px}
#tour ol{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(6,1fr);gap:4px}#tour ol li{height:6px;border-radius:3px;background:rgba(255,255,255,.28)}#tour ol li.on{background:#fff}#tour ol span{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
body.touring header{position:sticky;top:0;z-index:52;pointer-events:none}body.touring header a[aria-current]{box-shadow:0 0 0 4px #276ef1}
#tour .b{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}#tour button{background:rgba(255,255,255,.2);color:#fff;border:1px solid rgba(255,255,255,.35);min-height:44px}#tour .go{background:#fff;color:#000}#tour #tx{margin-left:auto;background:none;border-color:transparent;text-decoration:underline;padding-inline:8px}
#pick{border:0;border-radius:20px;padding:0;width:min(760px,calc(100vw - 24px));color:#000}#pick::backdrop{background:rgba(0,0,0,.6);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}#pick .in{padding:clamp(20px,4vw,40px)}#pick p{margin-top:8px;color:var(--soft)}#pick .in>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px;margin-top:24px}#pick button{display:grid;gap:4px;text-align:left;font-weight:400;padding:20px;border-radius:16px;background:var(--fill)}#pick button:hover,#pick button:focus-visible{background:#000;color:#fff}#pick b{font-size:19px}
</style>`);
document.querySelector('.strip .wrap').insertAdjacentHTML('beforeend', `<div id="help" role="group" aria-label="Help"><button id="hTour">Take the tour</button><button id="hPage" aria-expanded="false" aria-controls="guide">What to do here</button><button id="hTips" aria-pressed="true"></button></div>`);
document.body.insertAdjacentHTML('beforeend', `<div id="tip" class="glass" role="tooltip"></div><aside id="guide" class="glass" aria-labelledby="gdT" hidden></aside>`);

/* hover boxes */
const tip = $('tip'); let at = null, wait = 0, px = 0, py = 0, mute = null, touring = false;
const find = el => { if (!(el instanceof Element) || el.closest('#map,#cv,#heat td,.opts,#say,.btns')) return null; let best = null; [...HELP[view()], ...HELP.all].forEach(h => { const m = el.closest(h[0]); if (m && (!best || best.m.contains(m))) best = { m, h }; }); return best; };
const hide = () => { clearTimeout(wait); wait = 0; tip.classList.remove('on'); };
function show(f) {
  tip.innerHTML = `<b>${f.h[1]}</b>${facts(f.h)}`;
  const r = f.m.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, W = document.documentElement.clientWidth, H = innerHeight, g = 12, cy = Math.max(g, Math.min(H - h - g, py - h / 2)), cx = Math.max(g, Math.min(W - w - g, px - w / 2));
  const spots = [...(f.m.closest('header') ? [[Math.max(g, Math.min(r.left, W - w - g)), r.bottom + 20]] : []), [r.right + g, cy], [r.left - w - g, cy], [cx, r.bottom + g], [cx, r.top - h - g], [px + 28, cy], [px - w - 28, cy]];
  const s = spots.find(([x, y]) => x >= g && x + w <= W - g && y >= g && y + h <= H - g) || [cx, py > H / 2 ? g : H - h - g];
  tip.style.left = s[0] + 'px'; tip.style.top = s[1] + 'px'; tip.classList.add('on');
}
const enter = f => { if (f && at && f.m === at.m) return; hide(); at = f; if (f && f.m !== mute) { mute = null; wait = setTimeout(() => show(f), 450); } else if (!f) mute = null; };
document.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !G.tips || touring || $('pick').open || e.buttons) return; px = e.clientX; py = e.clientY; enter(find(e.target)); });
document.addEventListener('pointerdown', () => { mute = at && at.m; hide(); }, true);
document.addEventListener('pointerleave', () => { hide(); at = null; });
addEventListener('scroll', () => { hide(); at = null; }, { passive: true });
document.addEventListener('focusin', e => { if (!G.tips || touring || !e.target.matches || !e.target.matches('a,button,select,input,summary') || !e.target.matches(':focus-visible')) return; const f = find(e.target), r = e.target.getBoundingClientRect(); px = r.right; py = r.top + r.height / 2; if (f) enter(f); });
document.addEventListener('focusout', () => { if (!touring && at && at.m.matches(':not(:hover)')) { hide(); at = null; } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { mute = at && at.m; hide(); } });
const lab = () => { $('hTips').innerHTML = 'Hover help<i aria-hidden="true"></i>'; $('hTips').setAttribute('aria-pressed', G.tips); $('hTips').hidden = !hover.matches; };
$('hTips').onclick = () => { G.tips = !G.tips; hide(); keep(); lab(); }; hover.addEventListener('change', lab); lab();

/* what to do here: up to three actions on this page for the role in use, each of which can be shown on the page */
const DO = {
  journeys: ['Your starting point. It shows the steps for your role and what is waiting for you.', () => [['#jour', 'Follow your journey', 'Start at step 1. Each button opens the right page.'], ['#podhome', 'See how students learn', 'Pods are how students practise on NavKram.'], ['#pagebox', 'Open any page', 'Every page for your role is listed here.']]],
  pods: ['Pods are small groups that solve one new problem each week.', r => r === 1 ? [['#podset', 'Choose the pod size', 'Three students is the minimum. The roles change to match.'], ['#fplan', 'Divide your class', 'Enter the number of students to see how many pods you need.'], ['#fweek', 'Follow one week', 'Four steps take a pod from answering alone to explaining alone.']] : [['#podbox', r ? 'See the roles' : 'Find your role', 'Select a student to read the role. Select a week to see the roles change.'], ['#fweek', 'Follow one week', 'Four steps take a pod from answering alone to explaining alone.'], ['#podev', 'Check the research', 'Read why pods have roles, new problems and at least three students.']]],
  skills: ['The map connects what employers need with what a course teaches.', r => [[['#mapbox', 'Follow the orange line', 'It leads from employer demand to the topic that you should work on next.'], ['#upbox', 'Check your skills', 'The skill at the top needs your attention first.'], ['#doms', 'Change the domain', 'Core engineering and Design have a test. The other domains show demand only.']], [['#mapbox', 'Follow the orange line', 'It leads from employer demand to the topic with the largest gap.'], ['#teach', 'See what to teach first', 'The topic at the top has high demand and a low score.'], ['#evid', 'Check the evidence', 'See which topics are growing in research and industry.']], [['#modes', 'Compare today with 2030', 'Change the measure and watch the order of the topics move.'], ['#evid', 'Check the evidence', 'See which topics are growing in research and industry.'], ['#trybox', 'Try a change', 'Raise the demand for one skill to see what the course would need.']], [['#trybox', 'Change the demand', 'Raise or lower one skill. The map responds at once.'], ['#mapbox', 'See the effect', 'Follow the orange line to the topics that your change affects.'], ['#evid', 'Compare with the evidence', 'See what industry reports and research say.']]][r]],
  test: ['Two tests, each with 25 questions. They score what you know and how you judge.', r => r === 0 ? [['#subj', 'Choose a test', 'Each test keeps its own answers.'], ['#quiz', 'Answer in two parts', 'Answer the fact, then decide what to do in the situation.'], ['#perf', 'See where you stand', 'Compare your score for facts with your score for judgement.']] : r === 1 ? [['#subj', 'Choose a test', 'Core engineering or Design.'], ['#bank', 'Read all the questions', 'They are listed by stage.'], ['#sys', 'See the suggestions', 'They change with the student’s answers.']] : [['#subj', 'Choose a test', 'Core engineering or Design.'], ['#quiz', 'Try a question', 'This is what a student sees.'], ['#bank', 'Read all the questions', 'They are listed by stage.']]],
  path: ['Three topics to work on first, chosen from test results and employer demand.', r => [['#plan li', r ? 'Read the first topic' : 'Start with topic 1', 'It has the highest demand and the largest gap.'], ['#plan .do', r ? 'See the pod problem' : 'Take the problem to your pod', 'It is a new situation on the same topic.'], ['#pod', r ? 'See the suggested role' : 'Take your first role', 'It is based on the strongest skill so far.']]],
  class: ['The results of a sample class, with the course changes that they suggest.', r => [['#heat', 'Find the weak skill', 'Read down a column. A skill that is low in every pod needs a change in the course.'], ['#props', r === 1 ? 'Decide on a proposal' : 'Read the proposals', r === 1 ? 'Accept it, edit it first or keep the course as it is.' : 'The tutor decides on each one.']]],
  refresh: ['Every course change, from the first suggestion to the final decision.', r => [['#board section:nth-child(1)', r === 1 ? 'Review what is waiting' : 'See what is proposed', r === 1 ? 'These changes need your decision.' : 'These changes are waiting for a tutor.'], ['#board section:nth-child(2)', r === 3 ? 'See what is accepted' : 'Start a trial', r === 3 ? 'A tutor has agreed to try these.' : 'Try each accepted change in one section first.'], ['#board section:nth-child(4)', r === 3 ? 'See the outcome' : 'Check the decision', 'Adopted changes apply from next semester.']]]
};
const gd = $('guide'); let lit = 0;
const unlit = () => { clearTimeout(lit); document.querySelectorAll('.lit').forEach(e => e.classList.remove('lit')); };
function guideDraw() {
  const v = view(), r = Platform.role(), [why, f] = DO[v], list = f(r).filter(s => shown(s[0])), all = Platform.allowed(), next = all[all.indexOf(v) + 1];
  gd.innerHTML = `<div class="gh"><h2 id="gdT" tabindex="-1">${PAGE[v][0]}</h2><button id="gdX" aria-label="Close the guide">Close</button></div><p>${why}</p><ol>${list.map((s, i) => `<li><button data-g="${i}"><i aria-hidden="true">${i + 1}</i><span><b>${s[1]}</b>${s[2]}</span></button></li>`).join('')}</ol><div class="gf"><span>Select a step to see it on the page.</span>${next ? `<a href="#${next}">Next: ${PAGE[next][0]}</a>` : ''}</div>`;
  gd.querySelectorAll('[data-g]').forEach((b, i) => { b.onclick = () => guideShow(list[i][0], b); }); $('gdX').onclick = () => guideShut(true);
}
function guideShow(sel, b) {
  let e = document.querySelector(sel); if (!e) return; if (sel === '#teach') e = e.closest('.card'); if (sel === '#bank') e = e.closest('details');
  for (let d = e; d; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true;
  unlit(); gd.querySelectorAll('[data-g]').forEach(x => x.toggleAttribute('data-on', x === b)); e.classList.add('lit'); lit = setTimeout(unlit, 6000);
  const go = () => { const q = e.getBoundingClientRect(), room = innerHeight - hh(), wide = q.width > innerWidth * .6; gd.classList.toggle('left', !wide && q.left + q.width / 2 > innerWidth / 2); scrollTo({ top: Math.max(0, scrollY + q.top - hh() - (wide || q.height > room - 40 ? 18 : (room - q.height) / 2)), behavior: calm.matches ? 'auto' : 'smooth' }); };
  setTimeout(go, e.tagName === 'DETAILS' && !calm.matches ? 480 : 0);
}
function guideShut(back) { if (gd.hidden) return; gd.hidden = true; unlit(); $('hPage').setAttribute('aria-expanded', false); if (back) $('hPage').focus({ preventScroll: true }); }
$('hPage').onclick = () => { hide(); if (!gd.hidden) return guideShut(true); gd.classList.remove('left'); guideDraw(); gd.hidden = false; $('hPage').setAttribute('aria-expanded', true); $('gdT').focus({ preventScroll: true }); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !touring) guideShut(gd.contains(document.activeElement)); });
addEventListener('hashchange', () => { if (!gd.hidden) { unlit(); gd.classList.remove('left'); setTimeout(guideDraw, 0); } }); $('role').addEventListener('change', () => { if (!gd.hidden) guideDraw(); });

/* tour */
let k = 0;
const hh = () => document.querySelector('header').offsetHeight;
function place() {
  if (!touring) return; const el = document.querySelector(TOUR[k][1]), s = $('spot'), c = $('tour'); if (!el || !c) return;
  const r = el.getBoundingClientRect(), W = document.documentElement.clientWidth, H = innerHeight, p = 8, g = 16;
  const L = Math.max(6, r.left - p), T = Math.max(hh() + 6, r.top - p), R = Math.min(W - 6, r.right + p), B = Math.min(H - 6, r.bottom + p);
  Object.assign(s.style, { left: L + 'px', top: T + 'px', width: Math.max(0, R - L) + 'px', height: Math.max(0, B - T) + 'px' });
  const w = c.offsetWidth, h = c.offsetHeight, cy = Math.max(hh() + g, Math.min(H - h - g, T)), cx = Math.max(12, Math.min(W - w - 12, L));
  const q = [[R + g, cy], [L - w - g, cy], [cx, B + g], [cx, T - h - g]].find(([x, y]) => x >= 12 && x + w <= W - 12 && y >= hh() + 8 && y + h <= H - 12) || [W - w - 24 > 12 ? W - w - 24 : 12, H - h - 16];
  c.style.left = q[0] + 'px'; c.style.top = q[1] + 'px';
}
function step(n) {
  k = n; const [v, sel, h, t] = TOUR[k], last = k === TOUR.length - 1, pi = PAGES.findIndex(x => x[0] === v);
  const draw = () => {
    if (!touring) return; const el = document.querySelector(sel), shut = el.closest('details:not([open])'); if (shut) { shut.open = true; setTimeout(place, 500); } const r = el.getBoundingClientRect();
    scrollTo({ top: Math.max(0, scrollY + r.top - (hh() + (r.height > (innerHeight - hh()) * .8 ? 20 : (innerHeight - hh() - r.height) / 2))), behavior: 'instant' });
    $('tour').innerHTML = `<p class="n"><b>Page: ${PAGES[pi][1]}</b><span>Step ${k + 1} of ${TOUR.length}</span></p><ol aria-label="Page ${pi + 1} of ${PAGES.length}" style="grid-template-columns:repeat(${PAGES.length},1fr)">${PAGES.map((x, i) => `<li class="${i === pi ? 'on' : ''}"><span>${x[1]}</span></li>`).join('')}</ol><h2 id="tH" tabindex="-1">${h}</h2><p>${t}</p><div class="b">${k ? '<button id="tb">Back</button>' : ''}<button class="go" id="tn">${last ? 'Finish' : 'Next'}</button>${last ? '' : '<button id="tx">Skip the tour</button>'}</div>`;
    if (k) $('tb').onclick = () => step(k - 1); $('tn').onclick = () => last ? end() : step(k + 1); if (!last) $('tx').onclick = end;
    nav(); place(); $('tn').focus({ preventScroll: true });
  };
  if (view() !== v || !location.hash) { location.hash = v; setTimeout(draw, 80); } else draw();
}
function start() {
  if (touring) return; guideShut(); PAGES = Platform.allowed().map(v => [v, PAGE[v][0]]); TOUR = PAGES.flatMap(p => TOURALL.slice(0, -1).filter(t => t[0] === p[0] && shown(t[1]))).concat([TOURALL[TOURALL.length - 1]]); hide(); at = null; touring = true; document.body.classList.add('touring');
  document.body.insertAdjacentHTML('beforeend', '<div id="veil"></div><div id="spot"></div><div id="tour" class="glass" role="dialog" aria-modal="true" aria-labelledby="tH"></div>');
  $('tour').onkeydown = e => { if (e.key === 'Escape') { e.stopPropagation(); end(); } if (e.key === 'ArrowRight') $('tn').click(); if (e.key === 'ArrowLeft' && $('tb')) $('tb').click(); if (e.key === 'Tab') { const b = [...$('tour').querySelectorAll('button')], i = b.indexOf(document.activeElement); e.preventDefault(); b[(i + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus(); } };
  step(0);
}
function end() { touring = false; document.body.classList.remove('touring'); G.seen = true; keep(); ['veil', 'spot', 'tour'].forEach(i => $(i) && $(i).remove()); if (view() !== 'journeys') { UI.fresh(); location.hash = 'journeys'; } scrollTo(0, 0); setTimeout(() => $('hTour').focus({ preventScroll: true }), 120); }
addEventListener('resize', place); addEventListener('scroll', place, { passive: true });
$('hTour').onclick = start;
document.body.insertAdjacentHTML('beforeend', `<dialog id="pick" aria-labelledby="pkT"><div class="in"><h2 id="pkT">Choose your role</h2><p>You are important in making the future of education resilient to an ever-changing world. Students learn the course, tutors guide it, curriculum leads update it and industry shows what it needs next. Where do you come in?</p><div>${ROLES.map((x, i) => `<button data-p="${i}" style="--img:url(img/r_${['student', 'tutor', 'lead', 'partner'][i]}.webp)" data-v="${['path', 'class', 'refresh', 'skills'][i]}"><b>${x.n}</b>${ROLE_NOTE[i]}</button>`).join('')}</div><p class="pcopy">© 2026 haseenxdesign lab</p></div></dialog>`);
$('pick').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { Platform.setRole(+b.dataset.p); $('pick').close(); } };
$('pick').onclose = () => { if (Landing.on) Landing.close(); if (!Platform.chosen()) Platform.setRole(Platform.role()); if (!G.seen) setTimeout(start, 200); };
Landing.enter = () => { Landing.dim(); $('pick').showModal(); };
if (Landing.on) {} else if (!Platform.chosen()) $('pick').showModal(); else if (!G.seen) setTimeout(start, 500);
}
