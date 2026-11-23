// Likely management questions with short spoken answers. Read by qa.html and the presenter console.
// a = what to say (short). more = detail if they push. links = where to show it.
(function () {
  const SITE = 'https://agsinfra.github.io/ags-design-preview';
  const A = SITE + '/design-1/contemporary-academic/en';
  const B = SITE + '/design-2/research-focused/en';
  const C = SITE + '/design-3/balanced-institutional/en';
  const D = SITE + '/design-4/cinematic-digital-flagship/en';
  const L = (label, url) => ({ label, url });

  const cats = [
    { id: 'basics', name: 'The basics' },
    { id: 'build', name: 'How it was built' },
    { id: 'content', name: 'Content and data' },
    { id: 'members', name: 'Membership and governance' },
    { id: 'A', name: 'Concept A' },
    { id: 'B', name: 'Concept B' },
    { id: 'C', name: 'Concept C' },
    { id: 'D', name: 'Concept D' },
    { id: 'features', name: 'Features' },
    { id: 'brand', name: 'Brand and design' },
    { id: 'tech', name: 'Technical and privacy' },
    { id: 'decision', name: 'Decision and next steps' },
    { id: 'rough', name: 'Things they may notice' },
    { id: 'view', name: 'Your view (only if asked)' },
  ];

  const qa = [
    // ── Basics
    { cat: 'basics', q: 'What exactly are we looking at?', a: 'Four working prototypes of the new AGS platform. They share the same content, rules and functions and differ in look, homepage and feel. The chosen one becomes the direction the agency builds from.', links: [L('Concept index', SITE + '/')] },
    { cat: 'basics', q: 'Why four, when the scope of work asks for three?', a: 'The scope defines three: Contemporary Academic, Research-Focused and Balanced Institutional. We added a fourth, Cinematic Digital Flagship, as a bolder option for first impression. If you prefer to stay with three, D can be set aside, and parts of it can still be borrowed.', more: 'SOW §5.2 names the three concepts and gives them weeks 4–8.' },
    { cat: 'basics', q: 'Isn’t designing the concepts the agency’s job?', a: 'Yes. The scope gives the agency weeks 4 to 8 for it. Doing it first means the agency starts from a direction you have already chosen, with a precise brief, so there is less back-and-forth. The agency still designs the details and builds the real platform.' },
    { cat: 'basics', q: 'Is this the final website?', a: 'No. It is a front-end prototype with sample data: no server, no real accounts, nothing saved centrally. The agency builds the real platform, with the backend, security, CMS and hosting, across Milestones 1 to 3.', more: 'SOW §5.3: Milestone 1 at week 16 (public platform, portals, CMS, onboarding), Milestone 2 at week 20 (governance, opportunities), Milestone 3 at week 24 (reporting, handover).' },
    { cat: 'basics', q: 'How long did this take?', a: 'The first version was ready on 27 September 2026. It has been refined over about eight weeks since, including the approved content from 5 November and the 16 November correction round.' },
    { cat: 'basics', q: 'How much did it cost?', a: 'It was built in-house, so there was no agency fee, and hosting the previews on GitHub Pages is free.' },
    { cat: 'basics', q: 'How big is each concept?', a: 'About 115 page types each, every one in English and Arabic. That covers the public site, the Affiliate Member area, the Fellow portal with governance, the Partner portal and the Secretariat workspace.' },

    // ── How it was built
    { cat: 'build', q: 'How did you build this?', a: 'I used AI coding tools, mainly Claude, to write the code. I set the requirements from the scope of work, the Bylaws and the approved content, reviewed the pages, and directed every round of changes, including your feedback. That is what made four working prototypes possible in about eight weeks instead of static pictures.' },
    { cat: 'build', q: 'Can we trust work built with AI?', a: 'Each page is traced to its source: a SOW section, a Bylaws article, or marked “nice to have”. You can see that on the SOW coverage page, or with Shift + P on any page. It was also checked with automated accessibility tests and screenshot reviews. And it is a prototype: the agency rebuilds it properly, with its own testing.', links: [L('SOW coverage page', SITE + '/sow/')] },
    { cat: 'build', q: 'Did the AI make up content?', a: 'Approved wording comes from the 5 November content document and the Bylaws. Where no approved text exists, sample text is used and labelled as sample or illustrative. The people are fictional. The headline figures are the approved ones.' },
    { cat: 'build', q: 'What is this page for? (any page)', a: 'Press Shift + P on the page. The sidebar opens on “Why this page exists”: its purpose, and the SOW section or Bylaws article behind it. The Page finder tab here has the same information for every page.' },

    // ── Content and data
    { cat: 'content', q: 'Are these real people?', a: 'No. The Fellows, such as Dr. Rania Mansour, are fictional. According to the design notes, the portraits are stock photos already licensed for the current AGS site. No real Fellow’s name is used.' },
    { cat: 'content', q: 'Why are the dates in the past?', a: 'The prototype runs on a fixed demo date, 27 September 2026, so countdowns, “coming up” lists and open votes stay consistent. The Fellow portal shows that date at the top. In the real platform, dates come from live data.', links: [L('Fellow portal showing the demo date', A + '/portal?pv-role=fellow')] },
    { cat: 'content', q: 'Where do the figures come from (21, 1,200+, 38…)?', a: 'From the approved content document: 21 Founding Fellows, 1,200+ Affiliate Members, 38 countries, 14+ partner institutions, 140+ active opportunities, and the community starting in 2006. Smaller counts, such as “15 Fellows” on a Pillar, come from the sample directory.' },
    { cat: 'content', q: 'Where are the photos from? Can we use them?', a: 'The portraits are stock photos licensed for the current AGS site, according to the design notes. The Education City photos in D have no recorded source. Before launch, Communications should confirm the rights or supply commissioned photos.' },
    { cat: 'content', q: 'Is the Arabic reviewed?', a: 'Arabic copy follows the approved content document and the 16 November correction round. Any terms still open are on the notes list for AGS to confirm.' },
    { cat: 'content', q: 'Why is a quote labelled “sample quotation”?', a: 'A real testimonial was replaced with an illustrative quote because consent to reuse it was not on record. Real quotes can go back once consent is confirmed.' },
    { cat: 'content', q: 'Why do some descriptions say “illustrative” or “sample record”?', a: 'So sample projects and profiles cannot be mistaken for real claims. Real records replace them in production.' },

    // ── Membership and governance
    { cat: 'members', q: 'What is the difference between an Affiliate Member and a Fellow?', a: 'Affiliate Membership is open: anyone who supports the AGS mission can register, with no Board voting rights. AGS Fellows are internationally renowned scholars of Arab origin at leading institutions outside the Arab world. They are nominated in confidence by Fellows and elected by two-thirds of the Board, and Fellowship is permanent.', more: 'Bylaws Art. 2.1A, 2.1B, 2.4, 2.5, 3.4.', links: [L('D join page: both levels side by side', D + '/join?pv-role=visitor')] },
    { cat: 'members', q: 'Can someone apply to become a Fellow?', a: 'No. All four concepts say Fellowship is not applied for. Each Fellow may make one confidential nomination a year, between 1 June and 31 July. The Steering Committee shortlists, and the Board votes.', more: 'Bylaws Art. 2.4. Nominations live in the Fellow portal under Governance.' },
    { cat: 'members', q: 'Who approves Affiliate Members?', a: 'Nobody needs to. Under the Bylaws registration is open, so an Affiliate account is active once the email is confirmed. The Secretariat can suspend a member for breaching the Code of Conduct, with Steering Committee oversight. Fellow profiles are checked by the Secretariat before they go public.', more: 'Bylaws Art. 2.1A; SOW §3.14 for Fellow verification.' },
    { cat: 'members', q: 'Who can see a Fellow’s contact details?', a: 'Only signed-in Fellows. Visitors and partners send an inquiry through the Secretariat.', more: 'SOW §3.8 (Fellows-only areas).' },
    { cat: 'members', q: 'What can a Partner institution see and do?', a: 'Partners can search only Fellows who have opted in to partner visibility, never see contact details, and ask the Secretariat for introductions. They can post opportunities and jobs, which the Secretariat reviews first, and share documents.', more: 'SOW §3.9.', links: [L('Partner portal (C)', C + '/partner?pv-role=partner')] },
    { cat: 'members', q: 'How does voting work?', a: 'It follows the Bylaws. Quorum is half the Board. A simple majority is needed for routine matters and Steering Committee elections, and two-thirds for electing or removing Fellows and amending the Bylaws. In the prototype a ballot can be named or secret, is confirmed before casting, gives a receipt, and is final once cast. Results are archived with an audit log.', more: 'Bylaws Art. 3.4; SOW §3.10.', links: [L('Votes (B)', B + '/portal/governance/votes?pv-role=fellow')] },
    { cat: 'members', q: 'Can Affiliate Members vote?', a: 'No. The Bylaws give Affiliate Members no voting rights on the Board.' },
    { cat: 'members', q: 'Where are the Steering Committee and the Board shown?', a: 'In the Fellow portal under Governance: members, meetings with agendas and minutes, votes, elections, nominations, amendments, documents and the audit log. C and D also explain governance on a public page.', more: 'Bylaws Art. 3, 4, 6.2 (minutes within 14 days).', links: [L('Public governance page (C)', C + '/about/governance?pv-role=visitor')] },

    // ── Concept A
    { cat: 'A', q: 'What is the idea behind A?', a: 'AGS as a serious scholarly publication that is also a working platform. People lead: a featured Fellow on the homepage, the Pillars as numbered chapters, and the AGS map where Pillars meet Focus Areas.', links: [L('A homepage', A + '?pv-role=visitor'), L('The AGS map', A + '/explore?pv-role=visitor')] },
    { cat: 'A', q: 'Why does A not use the brand title font?', a: 'The brand’s Lucida Grande only ships with Macs, so Windows users saw a different font. That was raised in the October feedback. A uses Noto Sans, the closest open match, hosted with the site so everyone sees the same type.' },
    { cat: 'A', q: 'Why the extra background colors in A?', a: 'They are warm neutrals and a deep maroon taken from the brand colors, used to give pages a rhythm. They need brand confirmation.' },
    { cat: 'A', q: 'Isn’t A too spacious?', a: 'It is deliberate: fewer items per screen and more prestige. B is the denser alternative.' },

    // ── Concept B
    { cat: 'B', q: 'Is the network graph just decoration?', a: 'No, it is a working search. Typing filters it, and the Pillar buttons light up their Fellows and projects. Every node can be reached with the keyboard, and there is a list view as an alternative.', links: [L('B homepage', B + '?pv-role=visitor')] },
    { cat: 'B', q: 'Why does B use five extra colors?', a: 'To tell the Pillars apart in tags and charts. They were checked for contrast, and each Pillar always shows its number too, for color-blind users. They go beyond the brand guideline, so they need sign-off. C and D avoid this by using Kufic marks instead.' },
    { cat: 'B', q: 'Is B too technical for the public?', a: 'That is its trade-off. It suits researchers and staff who want to find people fast more than first-time visitors.' },
    { cat: 'B', q: 'What is “taxonomy health”?', a: 'A Secretariat screen, only in B, that shows where the network is thin, such as Pillar and Focus Area intersections with no Fellows yet, and suggests actions. Any concept could have it.', links: [L('Taxonomy health', B + '/admin/taxonomy?pv-role=admin')] },

    // ── Concept C
    { cat: 'C', q: 'What are the square Kufic marks?', a: 'Five new marks, one per Pillar, drawn on the same square-Kufic grid as the 2024 AGS logo. They let C tell Pillars apart without new colors. They are new brand assets, so they need approval.', links: [L('C Five Pillars', C + '/pillars?pv-role=visitor')] },
    { cat: 'C', q: 'Why a different heading font in C?', a: 'C uses Manrope for a more contemporary voice. It is hosted with the site, so every computer shows it the same. It needs brand sign-off.' },
    { cat: 'C', q: 'Isn’t C a bit plain?', a: 'It is the least distinctive, in exchange for being the clearest to navigate and the easiest to maintain. If you want more impact, D’s photography could be brought into C’s homepage.' },
    { cat: 'C', q: 'Why are there eight steps to join in C?', a: 'Each step is one short task, and you always see the whole route, which makes it easy to finish. It ends with a “check your answers” page, a pattern government services use for forms that must not fail.', links: [L('C join flow', C + '/join/start?pv-role=visitor')] },

    // ── Concept D
    { cat: 'D', q: 'Why did you add D?', a: 'To show a bolder flagship option, the kind of first impression major global institutions make, while keeping the working screens calm and plain.' },
    { cat: 'D', q: 'Why photos instead of the AGS film?', a: 'D was first built with the AGS film behind the hero. In review the photo story was preferred: it is calmer, it avoids a 3–7 MB download, and each photo can carry a caption. The film can come back if you want it.' },
    { cat: 'D', q: 'Which of the four hero messages is best?', a: 'That is your call. There are four drafts: Mission, Discover Fellows, Five Pillars and Minimal. You can choose one or combine them.', links: [L('Option 1', D + '?hero=1&pv-role=visitor'), L('Option 2', D + '?hero=2&pv-role=visitor'), L('Option 3', D + '?hero=3&pv-role=visitor'), L('Option 4', D + '?hero=4&pv-role=visitor')] },
    { cat: 'D', q: 'Won’t all those photos make it slow?', a: 'The photos load one after another, pause when off screen or in a hidden tab, and people who prefer reduced motion see one still photo. The real platform adds a CDN and image optimization, which the scope requires.', more: 'SOW §4.3 (performance).' },
    { cat: 'D', q: 'Why does D reuse C’s portal screens?', a: 'On purpose. D keeps the drama on the public side, and the working screens stay calm and proven.' },
    { cat: 'D', q: 'What fonts does D use?', a: 'Archivo, slightly widened, for English titles, like a film title. Alexandria for Arabic titles, because the Kufic style is hard to read at headline length. It also adds one sand accent from the cream range. All of these need brand sign-off.' },
    { cat: 'D', q: 'Will the “Prototype · hero options” panel be on the real site?', a: 'No. It is a review tool for comparing the four messages.' },

    // ── Features
    { cat: 'features', q: 'Is “Ask AGS” an AI chatbot?', a: 'No. It demonstrates a help chat: quick answers drawn from the help articles, and a hand-off to the Secretariat during working hours, Sunday to Thursday, 8:00 to 16:00 Doha time.' },
    { cat: 'features', q: 'What is the thin tab on the side of every page?', a: 'The presenter sidebar, opened with Shift + P. It shows why the page exists, jumps to the same page in another concept, compares all four, switches language and “View as” role, and holds review notes. It is a review tool, not part of the real site.' },
    { cat: 'features', q: 'Can I see the same page in all four concepts at once?', a: 'Yes. Press Shift + P, then Compare all four. Each concept is shown at full desktop width, scaled to fit, and can still be clicked.' },
    { cat: 'features', q: 'Does the content editor handle Arabic?', a: 'Yes. English and Arabic are edited side by side, each in its own direction with its own preview. Content goes from draft to review to publish, and a page cannot be published until both languages exist.', more: 'SOW §3.13.', links: [L('Content management (C)', C + '/admin/content?pv-role=admin')] },
    { cat: 'features', q: 'Can people import their CV or ORCID?', a: 'It is simulated in all four. For ORCID you give consent and choose which records to import. For a CV the page shows it “reading”, then lists what it found for you to check. Connecting to the real ORCID service is part of the build.' },
    { cat: 'features', q: 'Is there reporting?', a: 'Yes. The Secretariat has reports, and every chart has a table view. B adds taxonomy health. Reporting is Milestone 3 in the scope.', more: 'SOW §3.12.', links: [L('Reports (A)', A + '/admin/reporting?pv-role=admin')] },
    { cat: 'features', q: 'Events and webinars?', a: 'There is a calendar, registration, hybrid events, a join-webinar page and recordings. Live chat, polls and breakout rooms are indicated but not simulated.', more: 'SOW §3.4, shown as partial on the coverage page.' },
    { cat: 'features', q: 'How does messaging work?', a: 'Fellows message each other directly, with delivery states and a retry if sending fails. Others reach Fellows through Secretariat introductions.' },
    { cat: 'features', q: 'What from the scope is not shown yet?', a: 'Of the scope items, 108 are shown and 5 only partly: live webinar features, RSS and calendar feeds, a news RSS feed, turning webinars into podcast episodes, and working-group spaces. Four are build-only: CMS training, security infrastructure, performance and uptime, and an installable app.', links: [L('SOW coverage, gaps', SITE + '/sow/')] },
    { cat: 'features', q: 'Why are there Innovation Challenges and Policy Briefs?', a: 'The Bylaws list them as Affiliate Member benefits, so they trace to Art. 2.1A.' },
    { cat: 'features', q: 'Support tickets, feedback inbox, help center: are those required?', a: 'They came from the earlier version of the scope, so they are marked “nice to have”. They can be dropped without affecting the required features.' },

    // ── Brand and design
    { cat: 'brand', q: 'Do they follow the brand guideline?', a: 'All four use the brand colors, ink, maroon and cream, and the 2024 Kufic logo. Each one departs in a few named places, mostly fonts, and those are listed for sign-off. C stays closest to the guideline.', links: [L('Brand decisions slide', '#brand')] },
    { cat: 'brand', q: 'Why not use the official brand fonts?', a: 'Licensed fonts cannot be redistributed on a website, and Lucida Grande and Dubai each exist on only one operating system. Open fonts hosted with the site mean everyone sees the same type.' },
    { cat: 'brand', q: 'Is it accessible?', a: 'It is built to WCAG 2.1 AA, as the scope requires. Automated accessibility checks found no violations on the pages audited during the build. It has keyboard navigation, skip links and large touch targets. A full audit is part of the agency build.', more: 'SOW §4.5.' },
    { cat: 'brand', q: 'Does it work on phones?', a: 'Yes. Each concept is designed for phones pattern by pattern: menus, filters and forms adapt. In checks at 390 px wide, no page scrolled sideways.' },
    { cat: 'brand', q: 'Can colors and fonts change later?', a: 'Yes. Each concept defines its colors and type in one place, so changes are quick in the prototype, and the agency builds from the agreed values.' },

    // ── Technical and privacy
    { cat: 'tech', q: 'What is it built with?', a: 'React and TypeScript with Vite, and plain CSS. There is no backend: sample data and anything you do are stored in your own browser. Each concept is about 50,000 lines of code.' },
    { cat: 'tech', q: 'Can the agency reuse the code?', a: 'At minimum it is a precise reference: screens, components, routes, content and rules. The agency may reuse the front-end code, but it still has to build the backend, sign-in, CMS and security. That is its decision.' },
    { cat: 'tech', q: 'Where is it hosted? Can the public see it?', a: 'On GitHub Pages, under the AGS GitHub account. Anyone with the link can open it, and it is not linked from anywhere public. It does not yet tell search engines to skip it, which is a quick fix.' },
    { cat: 'tech', q: 'Are you tracking us?', a: 'The preview uses Google Analytics and Microsoft Clarity to see which pages reviewers open. Clarity can replay visits. Nothing typed into the prototype’s forms is sent anywhere. Review notes are the only thing saved centrally, in the AGS Google Sheet.' },
    { cat: 'tech', q: 'Is there any real personal data in it?', a: 'No. Every person and record is fictional, and form entries stay in your own browser.' },
    { cat: 'tech', q: 'What about privacy law?', a: 'The consent text cites Qatar’s Law No. 13 of 2016 and GDPR where it applies. The scope cited a different law number, so this is flagged for HBKU Legal to confirm.' },
    { cat: 'tech', q: 'Will it be found by search engines (SEO)?', a: 'The structure is ready for it: English and Arabic each have their own address, and every page has its own title. The real platform should render pages on the server so search engines see the content. The current live AGS site does not.' },

    // ── Decision and next steps
    { cat: 'decision', q: 'Can we mix concepts?', a: 'Yes. The functions are the same, so features move freely between concepts. Visual systems mix with more care: for example, B’s colored Pillars conflict with C’s “no new colors” rule.' },
    { cat: 'decision', q: 'What if we don’t like any of them?', a: 'That is useful to know before the agency starts. The content, rules and functions stay, and a new visual direction can be prototyped on the same base. What helps most is knowing what is missing, and any websites you admire.' },
    { cat: 'decision', q: 'How quickly can you make changes?', a: 'Small changes, such as text, colors or a section, are quick, usually within days. A new direction would need its own estimate.' },
    { cat: 'decision', q: 'What do you need from us after today?', a: 'A direction; sign-off on the brand items for the chosen concept; who approves the direction note; and any page-level notes in review mode.' },
    { cat: 'decision', q: 'How do we give detailed feedback?', a: 'On any page, press Shift + P, then Start reviewing, and pick your name. Use Add note and click a section, then choose a verdict: keep as is, keep with changes, don’t want, or question. Everyone sees everyone’s notes, and the decision board collects them by page.', links: [L('Decision board', SITE + '/review/')] },
    { cat: 'decision', q: 'What happens to the concepts we don’t choose?', a: 'They stay online for reference until the direction is confirmed, and parts of them can still be borrowed.' },

    // ── Things they may notice
    { cat: 'rough', q: '“Annual Meeting 9 November · Registration open”, but that date has passed.', a: 'The prototype runs on a fixed demo date of 27 September 2026, so relative to that day registration is still open.' },
    { cat: 'rough', q: 'D says “26 AGS Fellows” and “9 countries”, but the figures say 21 and 38.', a: 'The 26 and 9 count the sample profiles in the prototype. The approved figures are 21 Founding Fellows and 38 countries. In production every count comes from the real directory. I will make the sample counts consistent.' },
    { cat: 'rough', q: 'A vote shows 26 ballots, but the Board has 21 members.', a: 'That is a sample-data error in one past vote (BD-2026-04). It will be corrected. The voting rules themselves follow the Bylaws.' },
    { cat: 'rough', q: 'A says passwords need 12 characters, B says 10.', a: 'A sample inconsistency between concepts. The real rule will come from HBKU’s security policy during the build.' },
    { cat: 'rough', q: 'The menu is the same in all four.', a: 'Yes, on purpose. It follows the approved site map from the 5 November content document. The concepts differ in how they present it, not in what it contains.' },
    { cat: 'rough', q: 'A survey or cookie banner popped up.', a: 'They are part of the design: they show how consent and periodic feedback would work. They can be dismissed.' },
  ];

  // Your view: only if asked. Written so it stands on its own.
  qa.push(
    { cat: 'view', only: true, q: 'Which one would you recommend?', a: 'I have tried to present all four fairly, and the choice is yours. If you want my view, I would look at C and D together. C as the base: it is the clearest to navigate, stays closest to the brand, and is the easiest for the Secretariat to maintain. Then D’s photo storytelling on the homepage and Pillar pages, for the flagship first impression C does not have on its own. That combination is realistic because the functions are already the same.' },
    { cat: 'view', only: true, q: 'If we can only pick one as it is?', a: 'C for clarity and upkeep, or D for impact. It depends on whether the platform’s first job is to impress or to be used every day.' },
    { cat: 'view', only: true, q: 'Which is the most complete?', a: 'All four have the same functions. D has the most detailed Affiliate onboarding, and B has the extra taxonomy-health screen.' },
  );

  window.AGS_QA = { cats, qa };
})();
