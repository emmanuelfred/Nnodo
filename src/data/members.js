import { chapters } from './chapters'

// SAMPLE DIRECTORY — fictional names generated for layout only. Replace with real, consented member data.
const first = ['Chinedu', 'Ngozi', 'Emeka', 'Adaobi', 'Obinna', 'Chioma', 'Ifeanyi', 'Nkechi', 'Uchenna', 'Amaka', 'Kelechi', 'Oluchi', 'Chukwuma', 'Ebere', 'Nnamdi', 'Ijeoma', 'Somto', 'Ugochi', 'Tochukwu', 'Ada']
const last = ['Okoro', 'Nwankwo', 'Eze', 'Ogbu', 'Nwafor', 'Orji', 'Ugwu', 'Ezeh', 'Agwu', 'Nweke', 'Odo', 'Aja', 'Nwoba', 'Igwe', 'Ominyi', 'Egwu']
const jobs = ['Software Engineer', 'Nurse', 'Civil Engineer', 'Teacher', 'Accountant', 'Medical Doctor', 'Entrepreneur', 'Lawyer', 'Pharmacist', 'Data Analyst', 'Architect', 'Student', 'Journalist', 'Project Manager']
const roles = ['Member', 'Member', 'Member', 'Member', 'Volunteer', 'Committee']

export const members = Array.from({ length: 72 }, (_, i) => {
  const c = chapters[(i * 5 + 3) % chapters.length]
  return {
    id: `m${i + 1}`,
    name: `${first[(i * 7) % first.length]} ${last[(i * 11 + 3) % last.length]}`,
    profession: jobs[(i * 3 + 1) % jobs.length],
    chapter: c.id,
    role: roles[i % roles.length],
    joined: 2019 + (i % 7),
  }
})
