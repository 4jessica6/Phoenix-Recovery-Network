// Site content for the Phoenix Recovery Network build (tools/build-site.js reads this).
// Copy and per-home details follow the Claude Design handoff v8 (2026-10-21).
// Anything in [brackets] is still to be confirmed; the preview build tints it orange.
// Street addresses are never published: URLs, slugs and asset folders use house names only.

const PHONE = '(317) 296-3622';
const PHONE_TEL = '+13172963622';
const EMAIL = 'info@phoenixrecoverynetwork.com';
const APPLY_URL = 'https://www.sobrietyhub.app/dashboard/forms/public/36b0f645-35b6-43c3-9c63-622fb5df62e3';
const BEDS_EMBED = 'https://www.sobrietyhub.app/embed/13862/occupancy';
const SHOW_BEDS = false;      // Network-wide Sobriety Hub occupancy widget on the homepage (never turned on). Per-house widgets: showBeds: true on a home shows its "N beds available" iframe — ON for the Anderson homes 2026-10-28 to 2026-12-22, then ALL OFF at Darrell's request ("doesn't like them after all"). bedsHouseId values are kept so they can be switched back on per home.
const SHOW_FOUNDERS = true;   // "Our founders" BACK ON since 2026-12-19 (same day Darrell had it taken down; he called to restore it). History: on 2026-10-22, off 2026-11-03, back 2026-11-19, off and back 2026-12-19 — toggle only when he asks. Portraits live in assets/img (also in git history at 69d4519).

const network = {
  title: 'Phoenix Recovery Network | Sober Living Homes in Indiana',
  description: 'Phoenix Recovery Network operates structured, peer-supported sober living homes for men and women across Indiana. Clear expectations, house leadership, and a community committed to rising together.',
  heroEyebrow: 'Sober living for men & women · Indiana',
  heroTitle: 'Communities of Hope. Built on Recovery.',
  heroLede: 'A widespread community of structured, peer-supported homes across Indiana, built on clear expectations and a shared commitment to rising together.',
  statement: 'The phoenix stands for what we see every day: people rising out of a hard season and building something new.',
  statementMuted: 'Our homes give them the structure, and the people, to do it.',
  proofs: [
    { title: 'Structured', body: 'Monitored homes with house leadership and regular testing.' },
    { title: 'Peer-supported', body: 'Residents holding each other to the same goals, every day.' },
    { title: 'Recovery-first', body: 'Drug- and alcohol-free homes built around 12 Step recovery.' }
  ],
  mission: 'Phoenix Recovery Network elevates the standard of recovery housing through professionally structured sober living environments with live-in oversight that prioritize peer connection, personal responsibility, and community integration. By fostering an atmosphere of empowerment, spiritual growth, and personal transformation, we provide the professional stability individuals need to rise above addiction, reclaim their potential, and achieve long-term recovery.',   // Darrell's wording of 2026-12-19 (replaced "Level II environments" with "sober living environments with live-in oversight")
  vision: 'To expand our footprint across Indiana as a trusted leader in recovery housing by building a highly sustainable, professionally structured, and far-reaching network of homes. We envision a community that champions resident empowerment, drives deep personal transformation, reduces stigma, and inspires resilient communities anchored in lasting wellness and long-term recovery.',
  mapLede: 'Each light marks a Phoenix home, shown within a few miles of where it is to protect residents’ privacy.',
  homesLede: 'Each has its own page with photos, rooms and openings. Addresses are shared after a short phone screening.',
  approachTitle: 'More than a sober house with rules.',
  approachLede: 'Anchored in an unwavering commitment to sustainable recovery, Phoenix homes provide structured, monitored residences with house leadership, regular testing, and set expectations. We’re a residence, not a treatment program, so residents keep their own outpatient care.',
  pillars: [
    { n: 'i.', title: 'Structure', body: 'House meetings, testing, chores, and work or school. The habits of recovery become everyday life.' },
    { n: 'ii.', title: 'Accountability', body: 'House leadership on site and residents who speak up early when someone is struggling.' },
    { n: 'iii.', title: 'Community', body: 'Shared meals, shared responsibility, and peers who understand the work you’re doing.' }
  ],
  standardsTitle: 'Clear standards make a home work.',
  standardsLede: 'Every resident agrees to them, and every Phoenix house lives by them.',
  standards: [
    { title: 'Sober living', body: 'Drug and alcohol free, with regular and random testing.' },
    { title: 'Program work', body: 'Weekly 12 Step meetings, step work with a sponsor, and service work.' },
    { title: 'Work or school', body: 'A job, classes or service, or an active search.' },
    { title: 'House meetings', body: 'A weekly check-in to keep the home running well.' },
    { title: 'Shared responsibility', body: 'Chores, curfew, and respect for the home and neighbors.' },
    { title: 'Peer accountability', body: 'We speak up early, and we support each other.' }
  ],
  lifePhotos: [
    { src: 'assets/homes/julian-house/dining.jpg', alt: 'Dining room with a wood table and built-in cabinets in a Phoenix home' },
    { src: 'assets/homes/julian-house/deck.jpg', alt: 'Back deck and yard of a Phoenix home' },
    { src: 'assets/homes/julian-house/living.jpg', alt: 'Furnished living room in a Phoenix home' }
  ],
  families: {
    eyebrow: 'For families', title: 'Supporting someone you love?',
    body: 'You’re welcome to reach out on their behalf. We’ll explain how the homes run, what we expect of residents, and what the next step looks like, with no pressure and in confidence.',
    link: 'Talk with our team'
  },
  professionals: {
    eyebrow: 'For professionals', title: 'Referring a client?',
    body: 'Treatment centers, counselors and case managers can contact us directly about openings, fit and discharge timing. We respond within one business day.',
    link: 'Make a referral'
  },
  stepsTitle: 'From first call to move-in, usually within days.',
  steps: [
    { n: 'One', title: 'Reach out', body: 'Check availability online or call. Family and professionals can reach out for someone.' },
    { n: 'Two', title: 'Phone screening', body: 'A short conversation about where you are and whether Phoenix is a good fit.' },
    { n: 'Three', title: 'Tour & apply', body: 'Meet house leadership, see the home, and complete the application.' },
    { n: 'Four', title: 'Move in', body: 'Sign the resident agreement and settle in with your new community.' }
  ],
  applyTitle: 'Apply now.',
  applyLede: 'Applications go straight to our team and are kept confidential. Family members and referring professionals are welcome to call or email us directly.',
  bedsTitle: 'Openings across the network, updated automatically.',
  // Weekly fees by city, published 2026-11-08 at Darrell's request. A home can override with its own `rates` array.
  // Wording: say "fee", never "rent" or "program fee" (Jessica, 2026-11-08) until we know which term the client uses.
  rates: {
    Anderson: [{ room: 'All room types', amount: '$150' }],
    Indianapolis: [{ room: 'Shared room', amount: '$175' }, { room: 'Single room', amount: '$200' }]
  },
  // Notes shown under a city heading in the Our Homes section (homepage and all-homes page). Delete a line to remove it.
  cityNotes: {},   // per-city note under the Our Homes heading, e.g. Indianapolis: '…'. The 2026-10-26 Indianapolis note was deleted 2026-11-28 at Darrell's request.
  // Founders story exactly as sent by the client on 2026-10-22 (word for word at Jessica's request). Photos: assets/img/founder-*.jpg, shown in color.
  founders: {
    headline: 'Meet the Visionaries Behind Phoenix Recovery Network',
    paragraphs: [
      'Phoenix Recovery Network was built on a foundation of shared purpose and an unyielding belief in human resilience. Co-Founders Chad Edmonson and Darrell Mitchell joined forces with a singular vision: to establish a stable, supportive environment where individuals recovering from substance use disorders can rebuild their lives from the ground up.',
      'What sets Chad and Darrell apart is a profound blend of personal truth and professional mastery. Both co-founders bring invaluable lived experience from their own personal recovery journeys, allowing them to view the challenges of addiction with radical empathy and deep authenticity. They understand firsthand what it takes to step out of the ashes, pick up the pieces, and actively rebuild and transform their own lives.',
      'This personal foundation is backed by years of proven industry and business leadership. Darrell has spent years designing, launching, and operating some of the most innovative and highly respected recovery housing programs in the country, setting national standards for peer-led care. Complementing this operational blueprint, Chad is a highly successful entrepreneur who has spent years building and leading organizations run entirely on the foundational principles of recovery. By actively hiring and mentoring individuals in recovery within his own ventures, Chad has demonstrated the real-world power of purpose-driven leadership and community re-entry.',
      'Phoenix Recovery Network is the culmination of their life’s work. By merging their personal recovery milestones with elite operational and entrepreneurial expertise, Chad and Darrell continue to awaken possibilities, create lasting hope, and inspire profound community change in the markets they serve.'
    ],
    // House pages show this one sentence from the story, then link to the full section on the homepage.
    excerpt: 'Co-Founders Chad Edmonson and Darrell Mitchell joined forces with a singular vision: to establish a stable, supportive environment where individuals recovering from substance use disorders can rebuild their lives from the ground up.',
    people: [
      { name: 'Chad Edmonson', role: 'Co-founder', photo: 'founder-chad.jpg' },
      { name: 'Darrell Mitchell', role: 'Co-founder', photo: 'founder-darrell.jpg' }
    ]
  }
};

// Shared across every house page. {name} and {people} are filled in per home ("men" / "women" / "couples").
const homeDefaults = {
  lede: 'A calm, well-kept home close to meetings, work and transit, with house leadership and {people} who show up for each other.',
  insideTitle: 'Move in with a bag. The rest is here.',
  insideBody: 'Rooms are furnished and the house is stocked for everyday life, so you can focus on work, meetings and getting settled.',
  amenities: ['Furnished bedrooms', 'Full shared kitchen', 'Washer and dryer', 'Wi-Fi and utilities', 'Shared living room for meals and movie nights', 'Off-street parking', 'Outdoor space', 'Linens on move-in'],
  rhythm: [
    { when: 'Weekdays', title: 'Work, school or service', body: 'Residents head out to jobs, classes or volunteering, or job-search on an agreed plan.' },
    { when: 'Every week', title: 'Recovery meetings', body: 'Attend meetings and work a program of your choice. Several are within walking distance.' },
    { when: 'Weekly', title: 'House meetings', body: 'Everyone checks in, chores rotate, and problems get solved together.' },
    { when: 'Ongoing', title: 'Testing', body: 'Regular and random drug and alcohol testing keeps the home safe for everyone.' },
    { when: 'Nightly', title: 'Curfew', body: '11 pm Sunday through Thursday, and midnight on Friday and Saturday.' }
  ],
  faqs: [
    { q: 'Who is {name} for?', a: 'Adult {people} in recovery from drugs or alcohol who are ready to live by the house standards: sober, working a program, and contributing to the home.' },
    { q: 'Do I need to be in treatment?', a: 'No. Phoenix is a residence, not a treatment program. Many residents keep outpatient care, a counselor or a sponsor alongside living here.' },
    { q: 'Can I keep my job, my car, or have visitors?', a: 'Yes to work and transportation. Visitor guidelines are set by the house, and we’ll walk you through them on your tour.' },
    { q: 'How fast can I move in?', a: 'When a bed is open, most people go from first call to move-in within a few days of screening and a tour.' }
  ],
  applyLede: 'Applications go straight to our team and are kept confidential. Family members and referring professionals are welcome to call on someone’s behalf.',
  feesBody: 'Residents pay weekly, and we don’t bill insurance. Your fee covers a furnished room, utilities and Wi-Fi. Ask us about move-in costs and payment timing.',
  // (founders content lives in network.founders)
};

// One entry per home, in display order. `photos` are [file, caption] pairs under preview/assets/homes/<slug>/;
// the first is the front of the house. `nearby` distances are the client's estimates from the design handoff.
const homes = [
  { slug: 'julian-house', name: 'Julian House', city: 'Indianapolis', serves: 'Men', capacity: 14, bedsHouseId: '17258',
    area: 'A quiet residential street in Irvington, on Indianapolis’ east side.',
    nearby: [['AA meeting', '5 min walk'], ['NA meeting', '5 min drive'], ['Bus stop (IndyGo)', '15 min walk'], ['Grocery store', '5 min drive'], ['Public library', '5 min walk'], ['Park', '5 min walk'], ['Hospital', '5 min drive']],
    photos: [['front.jpg', 'Front of the house'], ['living.jpg', 'Living room with sectional seating'], ['bath.jpg', 'Bathroom with walk-in shower'], ['laundry.jpg', 'Laundry room with washer and dryer'], ['deck.jpg', 'Backyard with deck and garden bed']],
    video: 'walkthrough.mp4' },
  { slug: 'cornelius-house', name: 'Cornelius House', city: 'Indianapolis', serves: 'Men', capacity: 8, bedsHouseId: '17259',
    area: 'A quiet residential street in Mapleton, on Indianapolis’ north side.',
    nearby: [['AA meeting', '5 min drive'], ['NA meeting', '5 min drive'], ['Bus stop (IndyGo)', '15 min walk'], ['Grocery store', '10 min drive'], ['Public library', '5 min drive'], ['Park', '15 min walk']],
    photos: [['front.jpg', 'Front of the house'], ['hall.jpg', 'Front room and staircase'], ['kitchen.jpg', 'Kitchen'], ['bath.jpg', 'Bathroom'], ['laundry.jpg', 'Laundry and wash room']],
    video: 'walkthrough.mp4' },
  // front.jpg = Darrell's cleaned-up exterior (sent 2026-12-07; the autumn original is in PicturesThe Phoenix Recovery Network as "Rockwood exterior.jpg"'s predecessor in git history).
  // The walkthrough's opening clip was generated from the autumn photo and still shows it when the video plays.
  { slug: 'rookwood-house', name: 'Rookwood House', city: 'Indianapolis', serves: 'Men', capacity: 11, bedsHouseId: '17260',
    area: 'A quiet residential street in Mapleton, on Indianapolis’ north side.',
    nearby: [['AA meeting', '5 min drive'], ['NA meeting', '5 min drive'], ['Bus stop (IndyGo)', '15 min walk'], ['Grocery store', '5 min drive'], ['Public library', '5 min drive'], ['Park', '10 min walk']],
    photos: [['front.jpg', 'Front of the house'], ['kitchen.jpg', 'Kitchen'], ['hall.jpg', 'Upstairs hallway'], ['bath.jpg', 'Bathroom'], ['laundry.jpg', 'Laundry room']],
    video: 'walkthrough.mp4' },
  { slug: 'central-house', name: 'Central House', city: 'Anderson', serves: 'Men', capacity: 11, bedsHouseId: '17221', showBeds: false,
    area: 'A quiet residential street on Anderson’s near east side, close to downtown.',
    nearby: [['AA meeting', '10 min walk'], ['NA meeting', '10 min walk'], ['Bus stop', '5 min walk'], ['Grocery store', '5 min drive'], ['Public library', '10 min walk'], ['Park', '5 min walk'], ['Hospital', '5 min drive']],
    photos: [['front.jpg', 'Front of the house'], ['hall.jpg', 'Entry hall and staircase'], ['kitchen.jpg', 'Kitchen'], ['bath.jpg', 'Bathroom'], ['kitchen-2.jpg', 'Kitchen and pantry']],
    video: 'walkthrough.mp4' },
  { slug: 'central-house-ii', name: 'Central House II', city: 'Anderson', serves: 'Men', capacity: 9, bedsHouseId: '17253', showBeds: false,
    area: 'A quiet residential street on Anderson’s south side.',
    nearby: [['AA meeting', '10 min drive'], ['NA meeting', '5 min drive'], ['Bus stop', '10 min drive'], ['Grocery store', '5 min drive'], ['Park', '10 min walk'], ['Hospital', '10 min drive']],
    photos: [['front.jpg', 'Front of the house'], ['living.jpg', 'Living room'], ['kitchen.jpg', 'Kitchen'], ['bath.jpg', 'Bathroom'], ['backyard.jpg', 'Back yard']],
    video: 'walkthrough.mp4' },
  { slug: '8th-street-house', name: '8th Street House', city: 'Anderson', serves: 'Women', capacity: 9, bedsHouseId: '17255', showBeds: false,
    area: 'A quiet residential street on Anderson’s near east side, close to downtown.',
    nearby: [['AA meeting', '15 min walk'], ['NA meeting', '15 min walk'], ['Bus stop', '5 min walk'], ['Grocery store', '15 min walk'], ['Public library', '5 min drive'], ['Park', '10 min walk'], ['Hospital', '5 min drive']],
    photos: [['front.jpg', 'Front of the house'], ['living.jpg', 'Living room'], ['kitchen.jpg', 'Kitchen'], ['kitchen-2.jpg', 'Kitchen, sink and pantry'], ['dining.jpg', 'Dining room']],
    video: 'walkthrough.mp4' },
  // 9th Street House: purchase pending (2026-10-21). Photos + reel kept in Downloads…walkthrough-videos921-w-9th; add back here when the client confirms.
  { slug: '7th-street-house', name: '7th Street House', city: 'Anderson', serves: 'Men', capacity: 7, bedsHouseId: '17256', showBeds: false,
    area: 'A quiet residential street on Anderson’s west side, close to downtown.',
    nearby: [['AA meeting', '15 min walk'], ['NA meeting', '5 min walk'], ['Bus stop', '15 min walk'], ['Grocery store', '5 min drive'], ['Public library', '5 min drive'], ['Park', '5 min walk'], ['Hospital', '5 min drive']],
    photos: [['front.jpg', 'Front of the house'], ['living.jpg', 'Living room'], ['kitchen.jpg', 'Kitchen'], ['bath.jpg', 'Bathroom'], ['backyard.jpg', 'Back of the house and patio']],
    video: 'walkthrough.mp4' },
  // Added 2026-11-28 (Darrell): couples home, 4 residents total, 1921 W 9th St. Sobriety Hub house 17404 (found 2026-12-07; bed widget on like the other Anderson homes). Front photo = Darrell's Google Street View capture (green lawn), 2026-12-01.
  // Nearby distances verified 2026-12-01 (US Census geocoder + OSRM routing + OpenStreetMap): NA at Exodus House 1410 W 14th St 1.3 km;
  // AA at 927 W 5th St 1.6 km (F.R.O.G. Recovery 332 W 11th St 2.1 km); Needler's Fresh Market 2810 Nichol Ave 1.7 km; Anderson Public Library 2.6 km;
  // Riley Park ~0.6 km; Community Hospital 3.6 km / Ascension St. Vincent 3.9 km. Bus left off: CATS Route 5 (Jackson Park/Belmont) serves the
  // west side (timepoints 5th & Jackson, Nichol & Raible) but the nearest stop to the house could not be confirmed — ask Darrell or CATS 765-646-5747.
  { slug: '9th-street-house', name: '9th Street House', city: 'Anderson', serves: 'Couples', capacity: 4, bedsHouseId: '17404', showBeds: false,
    area: 'A quiet residential street on Anderson’s west side, a few blocks south of West 8th Street.',
    nearby: [['AA meeting', '20 min walk'], ['NA meeting', '15 min walk'], ['Grocery store', '5 min drive'], ['Public library', '5 min drive'], ['Park', '10 min walk'], ['Hospital', '10 min drive']],
    photos: [['front.jpg', 'Front of the house'], ['kitchen.jpg', 'Kitchen'], ['living.jpg', 'Living room'], ['bath.jpg', 'Bathroom'], ['kitchen-2.jpg', 'Kitchen sink and window']],
    video: 'walkthrough.mp4' },
  // Added 2026-12-02 (Darrell): men's home, 10 residents total, 815 E 6th St (46012), east side near Anderson University. Front photo =
  // Darrell's own phone photo "6th street preferred view.jpg" (sent 2026-12-02 "to use for now"; trimmed at the left edge, resized to 1600px).
  // His earlier Google Street View capture (parked SUV in front) is the fallback in PicturesThe Phoenix Recovery Network. No interior photos yet — with a single photo and no video
  // the generator shows one wide gallery tile and no "photo coming soon" boxes (hidden at Jessica's request), and uses the front photo as the dimmed hero background. Sobriety Hub house 17409 (found 2026-12-07; bed widget on).
  // NOTE: Sobriety Hub lists its capacity as 8 while Darrell's email said 10 residents — flagged 2026-12-07; the widget shows only beds available, not capacity.
  // Nearby verified 2026-12-02 (US Census geocoder + OSRM routing + OpenStreetMap + CATS route book): CATS Route 4 (Eastside/Mounds Mall) stops at
  // 8th & College and University & College, 0.3–0.4 km; Athletic Park 0.44 km / Edgewater Park 0.52 km; AA at House of Hope-Madison County 902 High St 0.76 km
  // (5th Chapter House 1408 Main St 1.66 km); NA at 415 Main St 1.09 km / CJC 123 E 10th St 1.23 km (Anderson Public Library 1.43 km);
  // Anderson Public Library 1.43 km; supermarket at 806 S Scatterfield Rd 1.63 km (OSM: Harvest Market; BBB: Kroger — name unconfirmed; Pay Less 1845 S Scatterfield 2.7 km);
  // Ascension St. Vincent Anderson 2.9 km / Community Hospital 4.0 km. Anderson University (Reardon Auditorium) is 0.46 km.
  { slug: '6th-street-house', name: '6th Street House', city: 'Anderson', serves: 'Men', capacity: 10, bedsHouseId: '17409', showBeds: false,
    area: 'A residential street on Anderson’s east side, a few blocks from Anderson University, with a city bus stop around the corner and downtown within walking distance.',
    nearby: [['AA meeting', '10 min walk'], ['NA meeting', '15 min walk'], ['Bus stop', '5 min walk'], ['Grocery store', '5 min drive'], ['Public library', '20 min walk'], ['Park', '5 min walk'], ['Hospital', '5 min drive']],
    photos: [['front.jpg', 'Front of the house']] }
];

module.exports = { PHONE, PHONE_TEL, EMAIL, APPLY_URL, BEDS_EMBED, SHOW_BEDS, SHOW_FOUNDERS, network, homeDefaults, homes };
