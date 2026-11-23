// AGS management meeting: slides, scripted beats, feature library, closings and pre-flight.
// Read by index.html (presenter console) and slides.html (screen 1). Plain data, no logic.
(function () {
  const SITE = 'https://agsinfra.github.io/ags-design-preview';
  const C = {
    A: SITE + '/design-1/contemporary-academic/en',
    B: SITE + '/design-2/research-focused/en',
    C: SITE + '/design-3/balanced-institutional/en',
    D: SITE + '/design-4/cinematic-digital-flagship/en',
  };
  const as = (role) => '?pv-role=' + role;

  const slides = [
    { id: 'title', kind: 'title', kicker: 'Management review', title: 'Four design directions for the AGS platform', sub: 'Contemporary Academic · Research-Focused · Balanced Institutional · Cinematic Digital Flagship', foot: 'A Qatar Foundation initiative, powered by HBKU' },
    { id: 'ask', kind: 'outcomes', kicker: 'Today', title: 'What we need from you: a direction', items: [
      { h: 'Choose one', p: 'One concept becomes the direction for the new platform.' },
      { h: 'Combine', p: 'A base concept, with named parts taken from the others.' },
      { h: 'None yet', p: 'Tell us what is missing, and we prototype a new direction on the same base.' },
    ] },
    { id: 'timeline', kind: 'timeline', kicker: 'Where this sits', title: 'The design decision comes before the build', phases: [
      { label: 'Discovery', from: 1, to: 2, mark: 'Weeks 1–2' },
      { label: 'Architecture', from: 3, to: 4, mark: 'Weeks 3–4' },
      { label: 'Design concepts and selection', from: 4, to: 8, hot: true, mark: 'Weeks 4–8 · prepared in advance' },
      { label: 'Milestone 1', from: 9, to: 16, mark: 'Week 16 · public site, portals, CMS, onboarding' },
      { label: 'Milestone 2', from: 17, to: 20, mark: 'Week 20 · governance, opportunities' },
      { label: 'Milestone 3', from: 21, to: 24, mark: 'Week 24 · reporting, handover' },
    ], note: 'The scope of work gives the agency weeks 4–8 for three concepts. We prepared four in advance, so the agency starts from a direction you have already chosen.' },
    { id: 'shared', kind: 'list', kicker: 'The same in all four', title: 'Same content, same rules, same functions', items: [
      { h: 'Approved content', p: 'The 05-11-2026 platform content and site map, in English and Arabic.' },
      { h: 'Bylaws membership', p: 'Affiliate Members join openly. AGS Fellows are nominated and elected by the Board.' },
      { h: 'About 115 page types each', p: 'Public site, Affiliate area, Fellow portal with governance, Partner portal, Secretariat.' },
      { h: 'Working prototypes', p: 'Sample data and a fixed demo date of 27 September 2026. Nothing leaves the browser.' },
    ], foot: 'So compare the look, the homepage and how it feels to move around.' },
    { id: 'glance', kind: 'glance', kicker: 'Four directions', title: 'Four ways AGS could look', concepts: [
      { letter: 'A', name: 'Contemporary Academic', idea: 'A scholarly publication that is also a working platform', img: 'assets/design-1-hero.webp' },
      { letter: 'B', name: 'Research-Focused', idea: 'A research network you search and navigate', img: 'assets/design-2-hero.webp' },
      { letter: 'C', name: 'Balanced Institutional', idea: 'A clear front door for an institution of scale', img: 'assets/design-3-hero.webp' },
      { letter: 'D', name: 'Cinematic Digital Flagship', idea: 'A photo-led flagship with calm working screens', img: 'assets/design-4-hero.webp' },
    ] },
    { id: 'A', kind: 'concept', letter: 'A', name: 'Contemporary Academic', idea: 'A scholarly publication that is also a working platform', img: 'assets/design-1-hero.webp', watch: [
      'A featured Fellow leads the homepage, with search beside it',
      'The Five Pillars as numbered chapters with live counts',
      'The AGS map: Pillars × Focus Areas, every cell opens the Fellows in it',
      'Signed in: a calm portal that starts with what needs you',
    ], best: 'Prestige and storytelling', tradeoff: 'Fewer items per screen than B' },
    { id: 'B', kind: 'concept', letter: 'B', name: 'Research-Focused', idea: 'A research network you search and navigate', img: 'assets/design-2-hero.webp', watch: [
      'Search over a live network graph of Fellows, projects and Pillars',
      'A heat matrix that shows where the network is thin',
      'Open roles on live projects, and an expertise A–Z',
      'Matched opportunities with reasons, compare up to three',
    ], best: 'Researchers and staff finding people fast', tradeoff: 'Denser; extra Pillar colors need brand sign-off' },
    { id: 'C', kind: 'concept', letter: 'C', name: 'Balanced Institutional', idea: 'A clear front door for an institution of scale', img: 'assets/design-3-hero.webp', watch: [
      'An “I am…” chooser that sends each audience the right way',
      'Pillars marked by number and a square-Kufic glyph, no new colors',
      'A guided 8-step join that ends with “check your answers”',
      'Governance explained in public',
    ], best: 'First-time visitors, partners, media; easy upkeep', tradeoff: 'Less distinctive than A or D' },
    { id: 'D', kind: 'concept', letter: 'D', name: 'Cinematic Digital Flagship', idea: 'A photo-led flagship with calm working screens', img: 'assets/design-4-hero.webp', watch: [
      'A full-screen photo story of Education City and research',
      'Four hero messages for you to choose from',
      'Affiliate Membership and Fellowship side by side',
      'The fullest Affiliate onboarding: ORCID or CV, then 8 stages',
    ], best: 'First impression; the clearest Affiliate / Fellow split', tradeoff: 'Heavy photography, longer homepage' },
    { id: 'compare', kind: 'compare', kicker: 'Side by side', title: 'How the four differ', cols: ['A · Academic', 'B · Research', 'C · Institutional', 'D · Cinematic'], rows: [
      { label: 'Big idea', cells: ['Scholarly publication', 'Searchable research network', 'Clear institutional front door', 'Photo-led flagship'] },
      { label: 'Homepage leads with', cells: ['A featured Fellow and search', 'Search over a live graph', '“I am…” chooser, key dates', 'Photo story, four messages'] },
      { label: 'Pillars shown as', cells: ['Numbered chapters', 'Numbered colors, heat matrix', 'Number + Kufic mark', 'Number, mark and photo'] },
      { label: 'Joining', cells: ['Account, profile, welcome', 'Import, place yourself on the map', 'Guided 8 steps, check answers', 'ORCID or CV, 8 short stages'] },
      { label: 'Signed in', cells: ['Calm portal, to-do first', 'One workspace for all roles', 'Action center checklist', 'C’s screens in D’s style'] },
      { label: 'Brand decisions', cells: ['Title font, warm neutrals', 'Five Pillar colors, mono font', 'Heading font, Pillar marks', 'Title fonts, sand accent, hero'] },
      { label: 'Strongest for', cells: ['Prestige, storytelling', 'Finding people fast', 'First-time visitors, upkeep', 'First impression'] },
    ] },
    { id: 'direction', kind: 'questions', kicker: 'Your direction', title: 'Three questions for you', items: [
      'Which one feels most like AGS?',
      'What should we take from the others?',
      'What is missing, or wrong, in all of them?',
    ], foot: 'Details can come later, page by page, in review mode.' },
    { id: 'next', kind: 'list', kicker: 'After today', title: 'What happens next', items: [
      { h: 'Notes on any page', p: 'Open a concept, press Shift + P, then Start reviewing. Notes are pinned to the section.' },
      { h: 'Decision board', p: 'Every page type across A–D on one board, with the decision recorded.' },
      { h: 'Direction note', p: 'One page summarizing what you chose, sent back to you to confirm.' },
      { h: 'Agency brief', p: 'The agreed concept, content and rules become the starting point for the build.' },
    ], foot: 'agsinfra.github.io/ags-design-preview' },
    // Backup slides: reached from the feature library, not in the main sequence.
    { id: 'areas', kind: 'list', backup: true, kicker: 'Behind the sign-in, in all four', title: 'Five areas, one set of rules', items: [
      { h: 'Affiliate Member area', p: 'Profile, calls they can apply to, network, challenges, contributions, support.' },
      { h: 'Fellow portal', p: 'Matched opportunities, applications, messages, events, and governance: votes, meetings, elections, nominations, documents, audit log.' },
      { h: 'Partner portal', p: 'Find expertise among Fellows who opted in, postings and jobs, shared documents. No contact details shown.' },
      { h: 'Secretariat', p: 'Fellow verification, applications, content in both languages, people, webinars, reporting, conduct cases.' },
    ], foot: 'Same functions in every concept. Only the look and layout change.' },
    { id: 'arabic', kind: 'gallery', backup: true, kicker: 'Two first languages', title: 'Arabic is designed, not flipped', imgs: [
      { src: 'assets/design-1-hero.webp', cap: 'Concept A · English' },
      { src: 'assets/design-1-ar-hero.webp', cap: 'Concept A · Arabic' },
    ], note: 'Navigation, steps and arrows mirror. Maps and numbers do not. Every page has /en and /ar addresses.' },
    { id: 'mobile', kind: 'gallery', backup: true, tall: true, kicker: 'On phones', title: 'Each concept designed for a 390 px screen', imgs: [
      { src: 'assets/design-1-mobile.webp', cap: 'A' }, { src: 'assets/design-2-mobile.webp', cap: 'B' },
      { src: 'assets/design-3-mobile.webp', cap: 'C' }, { src: 'assets/design-4-mobile.webp', cap: 'D' },
    ], note: 'No page scrolls sideways at phone width; touch targets are at least 44 px.' },
    { id: 'brand', kind: 'compare', backup: true, kicker: 'For brand sign-off', title: 'What each concept asks of the brand guideline', cols: ['A', 'B', 'C', 'D'], rows: [
      { label: 'Fonts', cells: ['Noto Sans titles (stands in for Lucida Grande)', 'Source Sans 3 + IBM Plex Mono', 'Manrope headings', 'Archivo titles; Alexandria for Arabic titles'] },
      { label: 'Color', cells: ['Ink, maroon, cream + stone, blush, deep maroon', 'Five categorical Pillar colors', 'Brand colors and their tints only', 'Brand colors + one sand accent'] },
      { label: 'New assets', cells: ['None', 'None', 'Five square-Kufic Pillar marks', 'Pillar marks; choice of hero message'] },
    ] },
  ];
  const S = Object.fromEntries(slides.map((s, i) => [s.id, i]));

  // One beat = what you say while a slide is up and (optionally) a page is open on screen 2.
  // demo: URL for screen 2, or omitted to leave screen 2 as it is.
  const beats = [
    { id: 'open-1', part: 'Opening', title: 'Welcome and purpose', slide: S.title, demo: SITE + '/', min: 1,
      say: ['Thank you for the time. Today I will walk you through four design directions for the new AGS platform, and I would like to leave with your sense of which direction is right for AGS.'],
      do: ['Screen 2 shows the concept index. Leave it there.'] },
    { id: 'open-2', part: 'Opening', title: 'What we need from you', slide: S.ask, min: 1,
      say: ['There are three good outcomes today. You may choose one concept. You may prefer a base concept with parts taken from the others. Or none of them may be right yet, and then what I need is what is missing. All three move us forward.'] },
    { id: 'open-3', part: 'Opening', title: 'Where this sits', slide: S.timeline, min: 1.5,
      say: ['The scope of work gives the agency weeks 4 to 8 to present three concepts: Contemporary Academic, Research-Focused and Balanced Institutional. We built those three in advance, and added a fourth, Cinematic Digital Flagship. That way the agency starts from a direction you have already chosen, instead of us reacting to its first draft.'],
      evidence: ['SOW §5.2 (three concepts, weeks 4–8) and §5.3 (Milestones at weeks 16, 20 and 24). Cite the numbers only; do not read SOW text aloud.'] },
    { id: 'open-4', part: 'Opening', title: 'What is the same in all four', slide: S.shared, min: 1.5,
      say: ['All four share the same content, the same rules and the same functions. The content is the approved platform content from 5 November. The membership rules follow the Bylaws. Each concept has about 115 page types, in English and Arabic, from the public site to the Fellow portal, the Partner portal and the Secretariat workspace.',
        'They are working prototypes, not pictures. You can register, sign in as a Fellow, vote and apply. The data is sample data, and the prototype runs on a fixed demo date of 27 September 2026, so dates you see are relative to that day.'],
      evidence: ['Bylaws Art. 2.1A (Affiliate Members), 2.1B and 2.4 (Fellows by nomination and election).', 'Approved content: “05-11-2026 AGS Platform Content”.'],
      note: 'Saying the demo date now heads off the “these dates have passed” question.' },
    { id: 'open-5', part: 'Opening', title: 'Four directions at a glance', slide: S.glance, min: 1,
      say: ['Here are the four side by side. A reads like a scholarly publication. B works like a research tool. C is a clear institutional front door. D is a photo-led flagship. I will show each one live for about five minutes.'] },

    // ── Concept A
    { id: 'a-1', part: 'Concept A', title: 'A · The homepage', slide: S.A, demo: C.A + as('visitor'), min: 2,
      say: ['Concept A, Contemporary Academic, treats AGS as a serious scholarly publication that is also a working platform. The first screen leads with people: a featured Fellow, their position and a quote, rotating through six Fellows, with a search for Fellows right beside it.'],
      do: ['Let the featured Fellow rotate once, or press its arrow.', 'Scroll slowly to the key figures and the Five Pillars.'],
      point: ['The Five Pillars are numbered chapters 01–05 with live counts of Fellows, projects and events. Each count opens the filtered list.'],
      evidence: ['SOW §5.2 (Concept A: visual storytelling, prominent Five Pillars), §1.1, §3.1 (featured Fellows).'],
      inspired: ['Editorial research publications, such as Nature, for the type hierarchy.', 'Learned-society Fellow directories, such as the Royal Society’s, for prestige.'],
      ask: [{ q: 'Why so much white space?', a: 'It is deliberate: fewer items per screen, more prestige. B goes the other way.' }] },
    { id: 'a-2', part: 'Concept A', title: 'A · The AGS map', slide: S.A, demo: C.A + '/explore' + as('visitor'), min: 1.5,
      say: ['This is the AGS map. Pillars describe how AGS works, and Focus Areas describe what it works on. Each cell counts the Fellows at that intersection. Selecting a cell shows them.'],
      do: ['Select the cell “Collaborative Research and Innovation × Artificial Intelligence” (8).'],
      evidence: ['SOW §1.1 (Pillars and Focus Areas as the navigation).'] },
    { id: 'a-3', part: 'Concept A', title: 'A · Signed in as a Fellow', slide: S.A, demo: C.A + '/portal' + as('fellow'), min: 1.5,
      say: ['Signed in as a Fellow, the portal opens on what needs you this week: a Board vote, a reply, connection requests, travel and an unfinished application. Below that are opportunities matched to the Fellow, each with the reason it matched.'],
      point: ['A to-do list comes first, not a wall of statistics.'],
      evidence: ['SOW §3.8 (Member portal), §3.11 (opportunities); Bylaws Art. 3.4 (Board votes).'],
      ask: [{ q: 'Is the portal different in each concept?', a: 'The functions are the same. The layout differs: C uses a checklist, B a single workspace, D the calm C screens in its own style.' }] },

    // ── Concept B
    { id: 'b-1', part: 'Concept B', title: 'B · Search over the network', slide: S.B, demo: C.B + as('visitor'), min: 2,
      say: ['Concept B, Research-Focused, treats AGS as a research network you search, not a website you read. The hero is a live map of Fellows, projects, Pillars and Focus Areas.'],
      do: ['Type “genomics” in the hero search, without pressing Enter. It says “3 Fellows match”, names them, and lights them up in the graph.', 'Then press one of the Pillar buttons.'],
      point: ['Lower down, a matrix counts Fellows at each Pillar × Focus Area. “None yet” marks a gap, which is an open invitation.'],
      evidence: ['SOW §5.2 (Concept B: collaboration, the Five Pillars taxonomy, Fellow discovery), §3.1.'],
      inspired: ['Research profiles such as ORCID, for structured, credible profiles, without vanity metrics.', 'The command palette in modern software (press ⌘K anywhere to search).'] },
    { id: 'b-2', part: 'Concept B', title: 'B · Matched opportunities', slide: S.B, demo: C.B + '/portal/opportunities' + as('fellow'), min: 1.5,
      say: ['For a Fellow, each opportunity has a match score and the reasons behind it. You can tick up to three and compare them side by side.'],
      do: ['Tick Compare on two opportunities, then open Compare.'],
      evidence: ['SOW §3.11 (opportunity management).'],
      inspired: ['Funder boards such as Wellcome’s, for open / closing status and deadline sorting.'] },
    { id: 'b-3', part: 'Concept B', title: 'B · Taxonomy health (Secretariat)', slide: S.B, demo: C.B + '/admin/taxonomy' + as('admin'), min: 1.5,
      say: ['Only B has this Secretariat screen. It shows where the network is thin, for example no Fellows yet at Technology Entrepreneurship and Precision Health, and suggests actions such as reminding Fellows of the nomination window.'],
      evidence: ['SOW §1.1; §3.12 (reporting).'],
      ask: [{ q: 'Could another concept have this screen?', a: 'Yes. The functions are shared, so any feature can move between concepts.' }] },

    // ── Concept C
    { id: 'c-1', part: 'Concept C', title: 'C · An institutional front door', slide: S.C, demo: C.C + as('visitor'), min: 2,
      say: ['Concept C, Balanced Institutional, is the middle ground: brand, function and ease of navigation in balance. It works like the front door of a well-run foundation or university. Under the headline, the “I am…” chooser gives each audience three direct links. Beside it are the Annual Meeting, the member count and the next call.'],
      do: ['Press “Looking for expertise”, then “A partner institution”.', 'Scroll to the Five Pillars and point at the Kufic marks.'],
      point: ['Each Pillar has a number and a square-Kufic mark drawn on the logo’s grid, so C needs no extra colors.'],
      evidence: ['SOW §5.2 (Concept C), §2.2 (audiences).'],
      inspired: ['Audience gateways (“I am a…”) on large university and foundation websites.'] },
    { id: 'c-2', part: 'Concept C', title: 'C · Joining, step by step', slide: S.C, demo: C.C + '/join/start' + as('visitor'), min: 1.5,
      say: ['C runs joining as a guided step list: eight short steps, one task per screen, with the whole route visible. It starts by asking who is joining, which only tailors suggestions, because Affiliate membership is open to anyone. It also explains straight away that Fellowship is not applied for. It ends with a “check your answers” page.'],
      do: ['Choose “A scholar, researcher or professional” and press Continue. Do not submit anything.'],
      evidence: ['Bylaws Art. 2.1A (open registration); SOW §3.14 (onboarding).'],
      inspired: ['The GOV.UK Design System’s “Check answers” and step-by-step patterns, used for forms that must not fail.'] },
    { id: 'c-3', part: 'Concept C', title: 'C · Governance in public', slide: S.C, demo: C.C + '/about/governance' + as('visitor'), min: 1.5,
      say: ['C also explains governance in public: the AGS Board, the Steering Committee and the Secretariat, with decisions published after each meeting. The homepage has a short “How AGS is governed” block that leads here.'],
      point: ['The text follows the Bylaws: the Board of 21 Founding Fellows on renewable three-year terms, and a Steering Committee of five.'],
      evidence: ['Bylaws Art. 3, 4 and 5.'],
      ask: [{ q: 'Should governance be public?', a: 'That is for AGS to decide. The page is built so you can choose what is published and when. D has the same page; A and B keep it as a section of About.' }] },

    // ── Concept D
    { id: 'd-1', part: 'Concept D', title: 'D · The photo story', slide: S.D, demo: C.D + '?hero=1&pv-role=visitor', min: 2,
      say: ['Concept D, Cinematic Digital Flagship, is the one we added beyond the scope. It tells the story in full-screen photography of Education City and research. Wherever people need to get something done, it switches to calm, plain screens.',
        'The panel on the right is a prototype tool. It switches between four hero messages for you to choose from: Mission, Discover Fellows, Five Pillars and Minimal.'],
      do: ['Click options 2, 3 and 4 in the “Prototype · hero options” panel.', 'Option 3 lets you switch Pillars inside the hero.'],
      evidence: ['SOW §1.3 (a public face worthy of the Fellows).'],
      ask: [{ q: 'Will the real site have that panel?', a: 'No. It exists so you can compare the four messages. You choose one, or combine them.' }] },
    { id: 'd-2', part: 'Concept D', title: 'D · Two ways to belong', slide: S.D, demo: C.D + '/join' + as('visitor'), min: 1,
      say: ['D makes the two membership levels the clearest of the four. Affiliate Membership is open to anyone who supports the mission. AGS Fellowship is by nomination and election only, with no application. The join page puts them side by side.'],
      evidence: ['Bylaws Art. 2.1A, 2.1B, 2.4.'] },
    { id: 'd-3', part: 'Concept D', title: 'D · Affiliate onboarding', slide: S.D, demo: C.D + '/join/start' + as('visitor'), min: 1,
      say: ['Registering takes about eight minutes: an account and an email code, then you can import from ORCID, start from your CV or type it in. Eight short stages follow, from “About you” to “Review and publish”, and each stage says why it asks.'],
      do: ['Show the first screen only. If you go further, the demo code is 482913.'],
      evidence: ['Bylaws Art. 2.1A; SOW §3.14.'],
      note: 'Show this before any Affiliate Member view in D. Once onboarding is finished, this address opens “My AGS” instead.' },
    { id: 'd-4', part: 'Concept D', title: 'D · My AGS', slide: S.D, demo: C.D + '/member' + as('member'), min: 1,
      say: ['Signed in, an Affiliate Member gets “My AGS”: next steps, calls they can apply to, people to know and research they could join. Fellows have a separate portal. In D, the Fellow, Partner and Secretariat screens reuse C’s working screens in D’s style.'] },

    // ── Close
    { id: 'cmp', part: 'Close', title: 'Side by side', slide: S.compare, demo: SITE + '/', min: 2,
      say: ['To pull it together: the same platform four ways. A leads with prestige, B with discovery, C with clarity and D with first impression. The last row is where each one is strongest.'] },
    { id: 'dir', part: 'Close', title: 'Your direction', slide: S.direction, min: 1,
      say: ['So, three questions for you. Which one feels most like AGS? What should we take from the others? And what is missing in all of them?'],
      note: 'Stop talking here. Pick the closing that matches their answer from the Closings tab.' },
    { id: 'next', part: 'Close', title: 'What happens next', slide: S.next, min: 1,
      say: ['After today, you can leave notes on any page in review mode. They are pinned to the exact section and everyone sees them. I will send a one-page direction note for you to confirm, and that becomes the brief for the agency.'] },
  ];

  // Feature library: jump to any feature in any concept. Paths are per concept (null = not in that concept).
  const lib = (label, group, role, paths, opts) => Object.assign({ label, group, role, paths }, opts || {});
  const same = (p) => ({ A: p, B: p, C: p, D: p });
  const library = [
    lib('Homepage', 'Public', 'visitor', same('')),
    lib('Homepage in Arabic', 'Public', 'visitor', same(''), { lang: 'ar', slide: 'arabic' }),
    lib('Five Pillars and Focus Areas', 'Public', 'visitor', { A: 'explore', B: 'taxonomy', C: 'pillars', D: 'pillars' }),
    lib('A Pillar page', 'Public', 'visitor', { A: 'pillars/research-innovation', B: 'taxonomy/pillar/research-innovation', C: 'pillars/research-innovation', D: 'pillars/research-innovation' }),
    lib('Fellow directory', 'Public', 'visitor', { A: 'fellows', B: 'fellows', C: 'fellows', D: 'network' }),
    lib('Fellow profile', 'Public', 'visitor', { A: 'fellows/rania-mansour', B: 'fellows/rania-mansour', C: 'fellows/rania-mansour', D: 'fellows/rania-mansour' }),
    lib('Search', 'Public', 'visitor', { A: 'search', B: 'discover', C: 'search', D: 'search' }),
    lib('Calls and opportunities', 'Public', 'visitor', { A: 'programs', B: 'opportunities', C: 'opportunities', D: 'opportunities' }),
    lib('Research collaboration', 'Public', 'visitor', { A: 'research', B: 'collaborate', C: 'opportunities?tab=projects', D: 'opportunities?tab=projects' }),
    lib('Events', 'Public', 'visitor', same('events')),
    lib('Podcast', 'Public', 'visitor', { A: 'podcast', B: 'knowledge?type=podcast', C: 'knowledge?type=podcast', D: 'knowledge?type=podcast' }),
    lib('About and governance', 'Public', 'visitor', { A: 'about', B: 'about', C: 'about/governance', D: 'about/governance' }),
    lib('Join AGS', 'Joining', 'visitor', same('join')),
    lib('Affiliate registration', 'Joining', 'visitor', same('join/start')),
    lib('D · hero option 1 Mission', 'D hero', 'visitor', { D: '?hero=1' }),
    lib('D · hero option 2 Discover Fellows', 'D hero', 'visitor', { D: '?hero=2' }),
    lib('D · hero option 3 Five Pillars', 'D hero', 'visitor', { D: '?hero=3' }),
    lib('D · hero option 4 Minimal', 'D hero', 'visitor', { D: '?hero=4' }),
    lib('Affiliate Member area', 'Signed in', 'member', same('member'), { slide: 'areas' }),
    lib('Fellow portal home', 'Signed in', 'fellow', same('portal'), { slide: 'areas' }),
    lib('Fellow opportunity board', 'Signed in', 'fellow', same('portal/opportunities')),
    lib('Messages', 'Signed in', 'fellow', same('portal/messages')),
    lib('Governance overview', 'Governance', 'fellow', same('portal/governance')),
    lib('Votes and resolutions', 'Governance', 'fellow', same('portal/governance/votes')),
    lib('Meetings and minutes', 'Governance', 'fellow', same('portal/governance/meetings')),
    lib('Fellow nominations', 'Governance', 'fellow', same('portal/governance/nominations')),
    lib('Partner portal', 'Partner', 'partner', same('partner'), { slide: 'areas' }),
    lib('Partner · find expertise', 'Partner', 'partner', same('partner/fellows')),
    lib('Secretariat overview', 'Secretariat', 'admin', same('admin'), { slide: 'areas' }),
    lib('Fellow verification', 'Secretariat', 'admin', same('admin/verification')),
    lib('Content editor (two languages)', 'Secretariat', 'admin', same('admin/content')),
    lib('Reports', 'Secretariat', 'admin', same('admin/reporting')),
    lib('B · Taxonomy health', 'Secretariat', 'admin', { B: 'admin/taxonomy' }),
  ];

  const closings = [
    { id: 'one', title: 'They choose one concept', say: ['Thank you, that is clear. I will record it on the decision board today. This week I will collect any page-level notes, and then send you a one-page direction note to confirm before it goes to the agency.'],
      then: ['Name the brand decisions that concept still needs (Brand slide in the library).', 'Ask who signs off the direction note.'] },
    { id: 'mix', title: 'They want a combination', say: ['Let me capture it exactly: the base is concept __ for the overall look and navigation, and from concept __ we take __. I will write that up as a one-page direction note and send it back to you to confirm.'],
      then: ['Read it back to them before moving on.', 'Features move freely between concepts, because the functions are shared. Visual systems mix less easily: for example, B’s colored Pillars conflict with C’s “no new colors” rule. Flag that kindly if it comes up.'] },
    { id: 'none', title: 'None of them is right yet', say: ['That is useful to know before the agency starts. Can I ask what is missing: the look, the structure, or the tone? Are there websites you admire that we should look at?',
      'The content, rules and functions stay the same, so a new visual direction can be prototyped on the same base.'],
      then: ['Write down every reference site they name.', 'Ask which concept is closest, even if none is right.'] },
    { id: 'later', title: 'They want time to think', say: ['Of course. The links stay live. In review mode you can leave a note on any section of any page, and everyone sees each other’s notes. Could we agree a date to decide?'],
      then: ['Agree a date.', 'Offer a short walkthrough of review mode for whoever will use it.'] },
  ];

  const preflight = [
    { h: 'The day before', items: [
      'Run through the whole sequence once with both screens.',
      'Open the Q&A page on your phone as a backup.',
      'Keep this laptop on power, with Do Not Disturb on.',
    ] },
    { h: '15 minutes before', items: [
      'Open this console in Chrome. Press “Open slides window” and drag it to screen 1. Click it once and press F for full screen.',
      'Press “Open demo window” and drag it to screen 2. Make it full screen with the green window button, or Control + Command + F.',
      'In “Show a feature”, open Homepage in A. That signs the demo out. Scroll to its footer and press “Reset demo data”, which clears earlier rehearsals in all four concepts. (If you were signed in as an Affiliate Member when you pressed it, it keeps that session, so sign out first as described.)',
      'Answer the cookie banner once. The choice is shared by all four concepts.',
      'Jump to “Fellow portal home” in the library, then wait about 40 seconds. When the short survey appears, choose “Don’t ask again”.',
      'Go back to the first beat. Click this console once so it has the keyboard.',
    ] },
    { h: 'During the meeting', items: [
      'Advance with → or Space. If you clicked in the demo window, click back here first.',
      'Screen 1 goes blank with B. Press B again to bring it back.',
      'If the demo window was closed, press “Open demo window” again.',
      'If Wi-Fi fails, the slides still work. Show the concept slides and describe the demo.',
    ] },
  ];

  window.AGS_DECK = { SITE, concepts: C, slides, beats, library, closings, preflight };
})();
