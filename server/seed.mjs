export const categories = ['Technology & Engineering','Data & Analytics','Healthcare & Medicine','Psychology & Counselling','Physiotherapy & Rehabilitation','Business & Management','Finance & Accounting','Design & Creative','Marketing & Communications','Law & Policy','Education & Training','Science & Research','Human Resources','Hospitality & Tourism','Social Impact','Media & Journalism','Operations & Logistics','Agriculture & Environment'];
const samples = [
['Frontend Developer Intern','Technology & Engineering','Internship','Chennai','Hybrid','₹15,000–20,000/month','React, JavaScript, UI development','3 months'],
['Junior Software Engineer','Technology & Engineering','Full-time','Bengaluru','On-site','₹4–6 LPA','Java, SQL, REST APIs',''],
['Clinical Psychology Intern','Psychology & Counselling','Internship','Chennai','On-site','Stipend discussed','Psychology, assessment, communication','3 months'],
['Physiotherapy Assistant','Physiotherapy & Rehabilitation','Full-time','Coimbatore','On-site','₹18,000–25,000/month','Rehabilitation, patient care',''],
['Public Health Research Intern','Healthcare & Medicine','Internship','Hyderabad','Hybrid','₹10,000/month','Public health, research, Excel','4 months'],
['Junior Data Analyst','Data & Analytics','Full-time','Pune','Hybrid','₹4–6 LPA','SQL, Excel, Power BI',''],
['Marketing & Brand Intern','Marketing & Communications','Internship','Mumbai','Remote','₹8,000–12,000/month','Canva, marketing, writing','2 months'],
['Finance Analyst Trainee','Finance & Accounting','Full-time','Delhi NCR','On-site','₹3.6–5 LPA','Accounting, Excel, analysis',''],
['Visual Design Intern','Design & Creative','Internship','Bengaluru','Remote','₹12,000–18,000/month','Figma, visual design, branding','3 months'],
['Teaching & Learning Intern','Education & Training','Internship','Chennai','Hybrid','₹8,000/month','Teaching, lesson planning','3 months'],
['Legal Research Associate','Law & Policy','Full-time','Delhi NCR','Hybrid','₹3–5 LPA','Legal research, drafting',''],
['Human Resources Intern','Human Resources','Internship','Pune','Hybrid','₹10,000–15,000/month','Recruitment, communication','3 months'],
['Operations Coordinator','Operations & Logistics','Full-time','Chennai','On-site','₹3–4 LPA','Operations, Excel, logistics',''],
['Lab Research Intern','Science & Research','Internship','Hyderabad','On-site','Stipend discussed','Biology, lab documentation','4 months'],
['Sustainability Analyst Intern','Agriculture & Environment','Internship','Remote','Remote','₹10,000/month','Environment, documentation, research','3 months'],
['Guest Relations Executive','Hospitality & Tourism','Full-time','Goa','On-site','₹2.8–4 LPA','Hospitality, communication',''],
['Social Impact Programme Intern','Social Impact','Internship','Chennai','Hybrid','₹7,000–10,000/month','Community engagement, research','3 months'],
['Editorial & Content Intern','Media & Journalism','Internship','Mumbai','Remote','₹10,000/month','Writing, editing, research','3 months'],
['Business Development Associate','Business & Management','Full-time','Bengaluru','Hybrid','₹4–5.5 LPA','Sales, CRM, communication',''],
['Counselling Support Intern','Psychology & Counselling','Internship','Bengaluru','Hybrid','Stipend discussed','Counselling fundamentals, empathy','4 months'],
['Sports Rehabilitation Intern','Physiotherapy & Rehabilitation','Internship','Chennai','On-site','Stipend discussed','Anatomy, physiotherapy, rehabilitation','3 months'],
['Healthcare Administration Trainee','Healthcare & Medicine','Full-time','Chennai','On-site','₹3–4.5 LPA','Healthcare operations, Excel',''],
['Product Management Intern','Business & Management','Internship','Remote','Remote','₹15,000/month','Product research, strategy','4 months'],
['Environmental Research Assistant','Agriculture & Environment','Full-time','Coimbatore','Hybrid','₹3–4.2 LPA','Environmental science, reporting',''],
['Recruitment Associate','Human Resources','Full-time','Bengaluru','Hybrid','₹3–4 LPA','Recruitment, HR, coordination',''],
['Financial Planning Intern','Finance & Accounting','Internship','Remote','Remote','₹12,000/month','Finance, Excel, research','3 months'],
['Community Engagement Coordinator','Social Impact','Full-time','Chennai','On-site','₹3–4 LPA','Community engagement, planning',''],
['Content Strategist','Media & Journalism','Full-time','Remote','Remote','₹3.5–5 LPA','Writing, editorial strategy',''],
['UX Research Intern','Design & Creative','Internship','Bengaluru','Hybrid','₹15,000/month','Research, interviews, usability','4 months'],
['Educational Programme Associate','Education & Training','Full-time','Chennai','Hybrid','₹3–4.5 LPA','Education, coordination',''],
];
export function seedOpportunities() {
  return samples.map((item, i) => {
    const [title,category,type,location,mode,compensation,skills,duration]=item;
    const m=String(1+Math.floor(i/6)).padStart(2,'0');
    return {id:`demo-${String(i+1).padStart(2,'0')}`,title,company:'AAPJMORA Preview Studio',category,type,location,mode,compensation,skills,duration,experience:i%4===1?'0–2 years':'Fresher / Student',deadline:`2027-${m}-${String(15+i%12).padStart(2,'0')}`,startDate:`2027-${m}-28`,description:`This is a demonstration ${type.toLowerCase()} showing how a ${title.toLowerCase()} opportunity would appear in AAPJMORA. Explore the requirements and try the sample application workflow. This is not an actual employer vacancy.`,requirements:`Relevant education or interest in ${category.toLowerCase()}, strong communication and willingness to learn. Familiarity with ${skills}.`,source:'Demo',sourceUrl:'',active:1,featured:i<8?1:0};
  });
}

