// CampusUp content data — episodes, sections, FAQs, submissions, members.
// Photos live in public/images/ and are referenced relative to index.html
// so the static build works from any folder (HashRouter keeps the path stable).


export const SECTIONS = [
  { id: "engineering", img: "images/section-engineering.jpg", name: "Engineering", icon: "⚙️", cover: "cover-eng", blurb: "Bridges, robots and all-night builds." },
  { id: "medicine", img: "images/section-medicine.jpg", name: "Medicine", icon: "✚", cover: "cover-med", blurb: "Rounds, research and real patient stories." },
  { id: "arts", img: "images/section-arts.jpg", name: "Arts", icon: "🎨", cover: "cover-arts", blurb: "Stages, studios and bold new voices." },
  { id: "sports", img: "images/section-sports.jpg", name: "Sports", icon: "⚽", cover: "cover-sports", blurb: "Matchdays, medals and locker-room talk." },
  { id: "tech", img: "images/section-tech.jpg", name: "Tech", icon: "💻", cover: "cover-tech", blurb: "Code, startups and campus innovation." },
  { id: "alumni", img: "images/section-alumni.jpg", name: "Alumni", icon: "🎓", cover: "cover-alumni", blurb: "Life after graduation, honestly told." }
];

export const sec = (id) => SECTIONS.find((s) => s.id === id);

export const EPISODES = [
  { id: 1, img: "images/ep01-ai.jpg", title: "AI Workshop Opens Registration", section: "tech", hosts: "Sara & Omar", date: "2026-12-20", mins: 18, plays: 4210, desc: "The AI society's biggest workshop yet is open for sign-ups. Sara and Omar walk through the tracks, the mentors, and how to land a seat before they vanish.", chapters: [[0, "Welcome & headlines"], [95, "What the workshop covers"], [420, "Meet the mentors"], [760, "How to register"]] },
  { id: 2, img: "images/ep02-engineering-life.jpg", title: "Day in the Life: Engineering Life", section: "engineering", hosts: "Karim", date: "2026-12-18", mins: 26, plays: 3890, desc: "From an 8 a.m. structures lecture to a midnight build test, Karim records one honest day inside the engineering faculty.", chapters: [[0, "Morning lectures"], [300, "In the workshop"], [780, "The build test"], [1260, "What I'd tell first-years"]] },
  { id: 3, img: "images/ep03-alumni-panel.jpg", title: "Alumni Panel: From Campus to Career", section: "alumni", hosts: "Nour", date: "2026-12-15", mins: 42, plays: 5120, desc: "Four graduates, four very different first jobs. What actually helped, what they wish they'd known, and the applications that changed everything.", chapters: [[0, "Meet the panel"], [360, "First jobs, real talk"], [1200, "CVs that worked"], [1980, "Audience questions"]] },
  { id: 4, img: "images/ep04-night-shift.jpg", title: "Night Shift Diaries", section: "medicine", hosts: "Dr. Hana & Youssef", date: "2026-12-14", mins: 31, plays: 2980, desc: "Final-year medics share what a hospital night shift really teaches you — the teamwork, the tiredness, and the moments that stay with you.", chapters: [[0, "Handover at midnight"], [480, "The ward round"], [1020, "Coffee and coping"], [1560, "Sunrise sign-off"]] },
  { id: 5, img: "images/ep05-matchday.jpg", title: "Matchday: The Final Whistle", section: "sports", hosts: "Omar & Ziad", date: "2026-12-12", mins: 24, plays: 6105, desc: "The university cup final went to the last kick. We relive the comeback, the crowd, and the captain's speech nobody expected.", chapters: [[0, "Build-up"], [240, "First half"], [720, "The comeback"], [1140, "Trophy lift"]] },
  { id: 6, img: "images/ep06-design-studio.jpg", title: "Inside the Design Studio", section: "arts", hosts: "Lina", date: "2026-12-10", mins: 22, plays: 2140, desc: "Final-year design students open their studio doors: sketchbooks, failed drafts, and the exhibition pieces they're proudest of.", chapters: [[0, "Studio tour"], [300, "From sketch to final"], [840, "Handling critique"], [1080, "Exhibition night"]] },
  { id: 7, img: "images/ep07-bridge.jpg", title: "The Bridge That Held", section: "engineering", hosts: "Mariam & Karim", date: "2026-12-08", mins: 29, plays: 2675, desc: "A student-built bridge, a load test, and 400 kilos of suspense. The team behind this year's structures challenge tells the story.", chapters: [[0, "The brief"], [360, "Design decisions"], [960, "Load test day"], [1440, "Lessons learned"]] },
  { id: 8, img: "images/ep08-hackathon.jpg", title: "Hackathon Heroes", section: "tech", hosts: "Sara", date: "2026-12-05", mins: 21, plays: 3540, desc: "Thirty-six hours, five teams, one working app for campus bus tracking. Winners and runners-up compare notes on building under pressure.", chapters: [[0, "Kickoff"], [300, "The all-nighter"], [780, "Demo time"], [1080, "What ships next"]] },
  { id: 9, img: "images/ep09-diagnosis.jpg", title: "Anatomy of a First Diagnosis", section: "medicine", hosts: "Youssef", date: "2026-12-02", mins: 27, plays: 1985, desc: "Three students remember the first patient they helped diagnose — and what their supervisors taught them about listening first.", chapters: [[0, "The clinic"], [420, "Listening first"], [900, "The diagnosis"], [1320, "Reflections"]] },
  { id: 10, img: "images/ep10-theatre.jpg", title: "Curtain Up: Theatre Society at 20", section: "arts", hosts: "Lina & Adam", date: "2026-11-28", mins: 33, plays: 1760, desc: "Two decades of student theatre: legendary productions, backstage rituals, and this season's boldest casting choice yet.", chapters: [[0, "Twenty years on"], [540, "Backstage rituals"], [1200, "This season"], [1680, "Audition tips"]] },
  { id: 11, img: "images/ep11-training.jpg", title: "Training Like a Champion", section: "sports", hosts: "Ziad", date: "2026-11-24", mins: 19, plays: 2890, desc: "Our national-level sprinter breaks down a training week — drills, recovery, and studying between sessions.", chapters: [[0, "The week plan"], [280, "Track sessions"], [660, "Recovery & food"], [960, "Race-day mindset"]] },
  { id: 12, img: "images/ep12-five-years.jpg", title: "Five Years Out: A Letter to Myself", section: "alumni", hosts: "Nour & Adam", date: "2026-11-20", mins: 25, plays: 3315, desc: "Graduates read the letters they wrote in their final semester and answer their younger selves, five years on.", chapters: [[0, "The letters"], [380, "Career plot twists"], [900, "Friendships that lasted"], [1260, "Advice, revisited"]] },
  { id: 13, img: "images/ep13-capstone.jpg", title: "Circuits, Coffee and Capstone", section: "engineering", hosts: "Mariam", date: "2026-11-17", mins: 23, plays: 1540, desc: "Capstone season is here. Two teams share how they scoped, built and nearly broke their final-year projects.", chapters: [[0, "Scoping the project"], [340, "Build phase"], [840, "Demo nerves"], [1140, "Grading day"]] },
  { id: 14, img: "images/ep14-internship.jpg", title: "Your First Internship, Sorted", section: "tech", hosts: "Omar", date: "2026-11-13", mins: 28, plays: 4720, desc: "Recruiters and recent interns on portfolios, interviews and the email that gets a reply. Practical, honest, no fluff.", chapters: [[0, "Where to look"], [420, "Portfolio basics"], [960, "Interview day"], [1380, "Following up"]] }
];

export const FAQS = [
  ["Who can submit a story?", "Any enrolled student. You don't need media experience — if something happened on campus and people should hear about it, send it in and our editors will help shape it."],
  ["What formats do you accept?", "Audio recordings, short video, written stories and photo sets. A clear phone voice note is a perfectly good starting point."],
  ["How long until my episode is published?", "Most stories go live within one to two weeks of submission, depending on the review queue. You'll see the status change in your member dashboard."],
  ["Can I join the media team?", "Yes — we recruit hosts, editors and producers each semester. Use the contact form and choose “Join the media team” so we can invite you to the next open session."],
  ["Where can I listen?", "Right here on CampusUp. Every episode plays in the built-in player, and new stories drop every week during term."]
];

export const INITIAL_SUBMISSIONS = [
  { title: "The library's secret rooftop garden", section: "Arts", date: "12 Dec 2026", status: "Published" },
  { title: "Robotics club wins regional final", section: "Engineering", date: "18 Dec 2026", status: "In review" },
  { title: "Dorm cooking championship: the rematch", section: "Sports", date: "20 Dec 2026", status: "Draft" }
];

export const INITIAL_REVIEW_QUEUE = [
  { title: "Choir flash-mob stuns the main hall", author: "Salma R.", section: "Arts", date: "22 Dec 2026" },
  { title: "Med students run free screening day", author: "Ahmed T.", section: "Medicine", date: "23 Dec 2026" },
  { title: "Esports team reaches national semi", author: "Fares K.", section: "Tech", date: "23 Dec 2026" },
  { title: "Alumni founders return for demo day", author: "Dina M.", section: "Alumni", date: "24 Dec 2026" }
];

export const USERS = [
  ["Mohamed Nasser", "Tech", 3, "Member", "Active"], ["Sara Adel", "Tech", 9, "Host", "Active"],
  ["Karim Samy", "Engineering", 6, "Host", "Active"], ["Lina Hassan", "Arts", 5, "Editor", "Active"],
  ["Youssef Ali", "Medicine", 4, "Member", "Active"], ["Nour ElDin", "Alumni", 7, "Host", "Active"],
  ["Ziad Omar", "Sports", 8, "Member", "Active"], ["Mariam Khaled", "Engineering", 2, "Member", "Pending"]
];


export const initials = (t) =>
  t.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w[0])).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
export const fmtDate = (d) =>
  new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
export const fmtTime = (s) => {
  s = Math.max(0, Math.floor(s));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};

