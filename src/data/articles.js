import { img } from '../assets'

// SAMPLE ARTICLES — replace titles, dates and body copy with real stories. `body` is an array of paragraphs.
export const categories = ['All', 'Events', 'Programs', 'Culture', 'Announcements']

export const articles = [
  { slug: 'annual-convention-2026', category: 'Events', title: 'Annual Izhi Diaspora Convention 2026', date: '2026-08-15', dateLabel: 'Aug 15 - 17, 2026', image: img.news.event, readTime: 4, home: true,
    excerpt: 'Sons and daughters of Izhi gather from every continent for three days of fellowship, culture and planning.',
    body: ['The Annual Izhi Diaspora Convention brings chapters from across the world together under one roof. It is a time to reconnect with family, meet new friends and review the work we do together.', 'Over three days, delegates take part in plenary sessions, chapter meetings, youth and women forums, and an evening of cultural performances.', 'Chapter presidents present their yearly reports, and members vote on priorities for the coming year, from scholarships to homeland development projects.', 'Registration details and the full programme will be shared with chapter leaders and posted in the News & Updates section.'] },
  { slug: 'education-support-initiative', category: 'Programs', title: 'Education Support Initiative Launched', date: '2026-05-10', dateLabel: 'May 10, 2026', image: img.programs.education, readTime: 3, home: true,
    excerpt: 'A new scholarship and mentorship drive to help students at every level stay in school and thrive.',
    body: ['Education sits at the heart of our mission. The new Education Support Initiative pairs scholarships with mentorship from professionals in our diaspora chapters.', 'Students can apply for support with school fees, learning materials and exam costs, while mentors help with career guidance and skills development.', 'Chapters are invited to nominate mentors and to raise local scholarship funds that are matched across the network.', 'Applications and guidelines will be published here and shared through chapter leaders.'] },
  { slug: 'ojiji-cultural-celebration', category: 'Culture', title: 'Ojiji Cultural Celebration 2026', date: '2026-06-21', dateLabel: 'Jun 21, 2026', image: img.news.culture, readTime: 3, home: true,
    excerpt: 'Music, dance, food and language come together in a celebration of who we are.',
    body: ['The Ojiji Cultural Celebration is a day for our language, music, dress and food. Families dress in their best and children perform songs and dances they have learned in chapter culture classes.', 'Elders share stories and proverbs, reminding the younger generation where we come from and what we stand for.', 'Chapters around the world are encouraged to host their own gatherings and share photos with the wider network.'] },
  { slug: 'chapter-leaders-summit', category: 'Announcements', title: 'Chapter Leaders Summit Announced', date: '2026-10-02', dateLabel: 'Oct 2, 2026', image: img.gathering, readTime: 2,
    excerpt: 'Presidents and secretaries from all chapters will meet online to align plans and share best practice.',
    body: ['Chapter presidents and secretaries are invited to an online summit to align plans for the year ahead.', 'The agenda covers membership growth, welfare support, scholarship matching and how chapters can better support homeland projects.', 'A recording and summary will be shared with all chapters afterwards.'] },
  { slug: 'welfare-outreach-drive', category: 'Programs', title: 'Health and Welfare Outreach Drive', date: '2026-09-12', dateLabel: 'Sep 12, 2026', image: img.programs.health, readTime: 3,
    excerpt: 'Volunteers join forces to support families with health screenings, supplies and counselling.',
    body: ['Our Health & Welfare programme focuses on practical help for families: screenings, medical supplies and guidance on where to find care.', 'Volunteer nurses, doctors and pharmacists from our chapters give their time, and donations help us reach more communities.', 'If you work in healthcare and would like to volunteer, reach out through the Contact page.'] },
  { slug: 'community-livelihood-projects', category: 'Programs', title: 'Community Livelihood Projects Take Shape', date: '2026-07-04', dateLabel: 'Jul 4, 2026', image: img.programs.community, readTime: 4,
    excerpt: 'Small grants and training are helping families build stable incomes and stronger communities.',
    body: ['Community Development is about building infrastructure and improving livelihoods. This season we are focusing on skills training and small business support.', 'Projects are chosen with local leaders so that they meet real needs and can be sustained by the community.', 'Updates on each project will be posted here, along with ways to contribute.'] },
  { slug: 'language-and-heritage-classes', category: 'Culture', title: 'Language and Heritage Classes for Young People', date: '2026-04-18', dateLabel: 'Apr 18, 2026', image: img.programs.culture, readTime: 3,
    excerpt: 'Weekly online classes help children and teens in the diaspora learn Izhi language and traditions.',
    body: ['Many young people growing up abroad want to connect with their roots. Our language and heritage classes bring them together with teachers and elders.', 'Lessons cover greetings, songs, proverbs, history and the meaning behind our traditions.', 'Parents can register children through their chapter or by contacting the team.'] },
  { slug: 'new-chapter-welcome', category: 'Announcements', title: 'Welcoming New Chapters to the Network', date: '2026-03-01', dateLabel: 'Mar 1, 2026', image: img.networkPeople, readTime: 2,
    excerpt: 'More cities have joined the network. Find a chapter near you or start one.',
    body: ['The network keeps growing as new groups of Izhi sons and daughters organise in their cities.', 'Visit the Diaspora Network page to find a chapter, see who is in it and send a request to join.', 'Do not see your city? Contact us and we will help you start one.'] },
]

export const upcoming = [
  { title: 'Chapter Leaders Summit (online)', date: 'Early 2027', tag: 'Announcement' },
  { title: 'Youth Mentorship Webinar', date: 'Early 2027', tag: 'Program' },
  { title: 'Annual Izhi Diaspora Convention 2027', date: 'Mid 2027', tag: 'Event' },
]
