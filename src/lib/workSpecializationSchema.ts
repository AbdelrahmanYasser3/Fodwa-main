// TypeScript interfaces for the Work, Specialization, and Skills selection system

export interface SkillOrService {
  name: string;
  type: 'skill' | 'service';
}

export interface Specialization {
  name: string;
  type: 'individual' | 'company' | 'both';
  skillsOrServices: SkillOrService[];
}

export interface Domain {
  name: string;
  specializations: Specialization[];
}

export interface WorkSpecializationSchema {
  domains: Domain[];
}

// Example JSON dataset
export const workSpecializationData: WorkSpecializationSchema = {
  domains: [
    {
      name: 'Politics & Government',
      specializations: [
        { name: 'Head of State', type: 'individual', skillsOrServices: [ { name: 'Leadership', type: 'skill' }, { name: 'Diplomacy', type: 'skill' } ] },
        { name: 'Vice President', type: 'individual', skillsOrServices: [ { name: 'Policy Analysis', type: 'skill' } ] },
        { name: 'Department Director', type: 'individual', skillsOrServices: [ { name: 'Department Management', type: 'skill' } ] },
        { name: 'Politician', type: 'individual', skillsOrServices: [ { name: 'Public Speaking', type: 'skill' } ] },
        { name: 'Diplomat', type: 'individual', skillsOrServices: [ { name: 'International Relations', type: 'skill' } ] },
        { name: 'Member of Parliament', type: 'individual', skillsOrServices: [ { name: 'Legislation', type: 'skill' } ] },
        { name: 'Governor', type: 'individual', skillsOrServices: [ { name: 'Regional Management', type: 'skill' } ] },
        { name: 'Other', type: 'individual', skillsOrServices: [] },
      ],
    },
    {
      name: 'Security & Defense',
      specializations: [
        { name: 'Military Officer', type: 'individual', skillsOrServices: [ { name: 'Strategy', type: 'skill' } ] },
        { name: 'Civil Defense Officer', type: 'individual', skillsOrServices: [ { name: 'Emergency Response', type: 'skill' } ] },
        { name: 'Police Officer', type: 'individual', skillsOrServices: [ { name: 'Law Enforcement', type: 'skill' } ] },
        { name: 'Retired Officer', type: 'individual', skillsOrServices: [ { name: 'Mentoring', type: 'skill' } ] },
        { name: 'Intelligence Agent', type: 'individual', skillsOrServices: [ { name: 'Surveillance', type: 'skill' } ] },
        { name: 'Private Security', type: 'company', skillsOrServices: [ { name: 'Security Services', type: 'service' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Sciences (Academic & Applied)',
      specializations: [
        { name: 'Astronaut', type: 'individual', skillsOrServices: [ { name: 'Spacewalk', type: 'skill' } ] },
        { name: 'Astronomer', type: 'individual', skillsOrServices: [ { name: 'Astrophysics', type: 'skill' } ] },
        { name: 'Aerospace Engineer', type: 'individual', skillsOrServices: [ { name: 'Rocket Design', type: 'skill' } ] },
        { name: 'Chemist', type: 'individual', skillsOrServices: [ { name: 'Analytical Chemistry', type: 'skill' } ] },
        { name: 'Lab Researcher', type: 'individual', skillsOrServices: [ { name: 'Lab Techniques', type: 'skill' } ] },
        { name: 'Pharmacologist', type: 'individual', skillsOrServices: [ { name: 'Drug Development', type: 'skill' } ] },
        { name: 'Theoretical Physicist', type: 'individual', skillsOrServices: [ { name: 'Quantum Theory', type: 'skill' } ] },
        { name: 'Nuclear Physicist', type: 'individual', skillsOrServices: [ { name: 'Nuclear Safety', type: 'skill' } ] },
        { name: 'Strategic Analyst', type: 'individual', skillsOrServices: [ { name: 'Military Strategy', type: 'skill' } ] },
        { name: 'Ballistics Expert', type: 'individual', skillsOrServices: [ { name: 'Ballistics', type: 'skill' } ] },
        { name: 'Software Engineer', type: 'individual', skillsOrServices: [ { name: 'Programming', type: 'skill' }, { name: 'System Design', type: 'skill' } ] },
        { name: 'Data Scientist', type: 'individual', skillsOrServices: [ { name: 'Data Analysis', type: 'skill' } ] },
        { name: 'AI Specialist', type: 'individual', skillsOrServices: [ { name: 'Machine Learning', type: 'skill' } ] },
        { name: 'Network Admin', type: 'individual', skillsOrServices: [ { name: 'Network Security', type: 'skill' } ] },
        { name: 'Translator', type: 'individual', skillsOrServices: [ { name: 'Translation', type: 'skill' } ] },
        { name: 'Interpreter', type: 'individual', skillsOrServices: [ { name: 'Simultaneous Interpretation', type: 'skill' } ] },
        { name: 'Linguist', type: 'individual', skillsOrServices: [ { name: 'Linguistics', type: 'skill' } ] },
        { name: 'Philologist', type: 'individual', skillsOrServices: [ { name: 'Philology', type: 'skill' } ] },
        { name: 'Historian', type: 'individual', skillsOrServices: [ { name: 'Historical Research', type: 'skill' } ] },
        { name: 'Archaeologist', type: 'individual', skillsOrServices: [ { name: 'Excavation', type: 'skill' } ] },
        { name: 'Geologist', type: 'individual', skillsOrServices: [ { name: 'Geological Survey', type: 'skill' } ] },
        { name: 'Cartographer', type: 'individual', skillsOrServices: [ { name: 'Map Making', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Healthcare & Medicine',
      specializations: [
        { name: 'General Practitioner', type: 'individual', skillsOrServices: [ { name: 'Diagnosis', type: 'skill' } ] },
        { name: 'Surgeon', type: 'individual', skillsOrServices: [ { name: 'Surgery', type: 'skill' } ] },
        { name: 'Nurse', type: 'individual', skillsOrServices: [ { name: 'Patient Care', type: 'skill' } ] },
        { name: 'Dentist', type: 'individual', skillsOrServices: [ { name: 'Dental Surgery', type: 'skill' } ] },
        { name: 'Pharmacist', type: 'individual', skillsOrServices: [ { name: 'Pharmacy', type: 'skill' } ] },
        { name: 'Psychiatrist', type: 'individual', skillsOrServices: [ { name: 'Mental Health', type: 'skill' } ] },
        { name: 'Other', type: 'individual', skillsOrServices: [] },
      ],
    },
    {
      name: 'Consulting',
      specializations: [
        { name: 'Legal Consultant', type: 'individual', skillsOrServices: [ { name: 'Legal Advice', type: 'skill' } ] },
        { name: 'Financial Advisor', type: 'individual', skillsOrServices: [ { name: 'Financial Planning', type: 'skill' } ] },
        { name: 'Management Consultant', type: 'individual', skillsOrServices: [ { name: 'Business Strategy', type: 'skill' } ] },
        { name: 'HR Consultant', type: 'individual', skillsOrServices: [ { name: 'HR Management', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Religious Studies (Abrahamic Faiths & Others)',
      specializations: [
        { name: 'Imam', type: 'individual', skillsOrServices: [ { name: 'Quran Recitation', type: 'skill' } ] },
        { name: 'Islamic Scholar', type: 'individual', skillsOrServices: [ { name: 'Islamic Jurisprudence', type: 'skill' } ] },
        { name: 'Mufti', type: 'individual', skillsOrServices: [ { name: 'Fatwa Issuance', type: 'skill' } ] },
        { name: 'Priest', type: 'individual', skillsOrServices: [ { name: 'Pastoral Care', type: 'skill' } ] },
        { name: 'Bishop', type: 'individual', skillsOrServices: [ { name: 'Church Leadership', type: 'skill' } ] },
        { name: 'Theologian', type: 'individual', skillsOrServices: [ { name: 'Theology', type: 'skill' } ] },
        { name: 'Rabbi', type: 'individual', skillsOrServices: [ { name: 'Talmudic Studies', type: 'skill' } ] },
        { name: 'Religious Educator', type: 'individual', skillsOrServices: [ { name: 'Religious Teaching', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Investment & Entrepreneurship (Business World)',
      specializations: [
        { name: 'Entrepreneur', type: 'individual', skillsOrServices: [ { name: 'Startup Creation', type: 'skill' } ] },
        { name: 'Angel Investor', type: 'individual', skillsOrServices: [ { name: 'Investment', type: 'skill' } ] },
        { name: 'CEO', type: 'individual', skillsOrServices: [ { name: 'Leadership', type: 'skill' } ] },
        { name: 'Board Member', type: 'individual', skillsOrServices: [ { name: 'Governance', type: 'skill' } ] },
        { name: 'Company Employee', type: 'individual', skillsOrServices: [ { name: 'Teamwork', type: 'skill' } ] },
        { name: 'Freelancer', type: 'individual', skillsOrServices: [ { name: 'Freelancing', type: 'skill' } ] },
        { name: 'Venture Capital Fund', type: 'company', skillsOrServices: [ { name: 'Venture Funding', type: 'service' } ] },
        { name: 'Private Equity Firm', type: 'company', skillsOrServices: [ { name: 'Equity Investment', type: 'service' } ] },
        { name: 'Startup', type: 'company', skillsOrServices: [ { name: 'Innovation', type: 'service' } ] },
        { name: 'Holding Company', type: 'company', skillsOrServices: [ { name: 'Holding Services', type: 'service' } ] },
        { name: 'SME', type: 'company', skillsOrServices: [ { name: 'Small Business Services', type: 'service' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Manual Trades & Craftsmanship',
      specializations: [
        { name: 'Painter', type: 'individual', skillsOrServices: [ { name: 'Painting', type: 'skill' } ] },
        { name: 'Builder/Construction Worker', type: 'individual', skillsOrServices: [ { name: 'Construction', type: 'skill' } ] },
        { name: 'Electrician', type: 'individual', skillsOrServices: [ { name: 'Electrical Work', type: 'skill' } ] },
        { name: 'Plumber', type: 'individual', skillsOrServices: [ { name: 'Plumbing', type: 'skill' } ] },
        { name: 'Carpenter', type: 'individual', skillsOrServices: [ { name: 'Carpentry', type: 'skill' } ] },
        { name: 'Welder', type: 'individual', skillsOrServices: [ { name: 'Welding', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Service Industry',
      specializations: [
        { name: 'Cleaner', type: 'individual', skillsOrServices: [ { name: 'Cleaning', type: 'skill' } ] },
        { name: 'Housekeeper', type: 'individual', skillsOrServices: [ { name: 'Housekeeping', type: 'skill' } ] },
        { name: 'Driver', type: 'individual', skillsOrServices: [ { name: 'Driving', type: 'skill' } ] },
        { name: 'Chef', type: 'individual', skillsOrServices: [ { name: 'Cooking', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'General/Unskilled',
      specializations: [
        { name: 'Student', type: 'individual', skillsOrServices: [ { name: 'Studying', type: 'skill' } ] },
        { name: 'Fresh Graduate', type: 'individual', skillsOrServices: [ { name: 'Entry Level', type: 'skill' } ] },
        { name: 'Unemployed/Job Seeker', type: 'individual', skillsOrServices: [ { name: 'Job Seeking', type: 'skill' } ] },
        { name: 'Retired Civilian', type: 'individual', skillsOrServices: [ { name: 'Retirement', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    // --- Added major global work fields below ---
    {
      name: 'Arts & Entertainment',
      specializations: [
        { name: 'Musician', type: 'individual', skillsOrServices: [ { name: 'Performance', type: 'skill' } ] },
        { name: 'Actor', type: 'individual', skillsOrServices: [ { name: 'Acting', type: 'skill' } ] },
        { name: 'Painter', type: 'individual', skillsOrServices: [ { name: 'Painting', type: 'skill' } ] },
        { name: 'Dancer', type: 'individual', skillsOrServices: [ { name: 'Dance', type: 'skill' } ] },
        { name: 'Film Director', type: 'individual', skillsOrServices: [ { name: 'Directing', type: 'skill' } ] },
        { name: 'Photographer', type: 'individual', skillsOrServices: [ { name: 'Photography', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Education',
      specializations: [
        { name: 'Teacher', type: 'individual', skillsOrServices: [ { name: 'Teaching', type: 'skill' } ] },
        { name: 'Professor', type: 'individual', skillsOrServices: [ { name: 'Research', type: 'skill' } ] },
        { name: 'School Principal', type: 'individual', skillsOrServices: [ { name: 'School Management', type: 'skill' } ] },
        { name: 'Tutor', type: 'individual', skillsOrServices: [ { name: 'Tutoring', type: 'skill' } ] },
        { name: 'Education Consultant', type: 'individual', skillsOrServices: [ { name: 'Curriculum Design', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Sports & Athletics',
      specializations: [
        { name: 'Athlete', type: 'individual', skillsOrServices: [ { name: 'Competition', type: 'skill' } ] },
        { name: 'Coach', type: 'individual', skillsOrServices: [ { name: 'Coaching', type: 'skill' } ] },
        { name: 'Referee', type: 'individual', skillsOrServices: [ { name: 'Officiating', type: 'skill' } ] },
        { name: 'Sports Manager', type: 'individual', skillsOrServices: [ { name: 'Team Management', type: 'skill' } ] },
        { name: 'Fitness Trainer', type: 'individual', skillsOrServices: [ { name: 'Personal Training', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Information Technology',
      specializations: [
        { name: 'Web Developer', type: 'individual', skillsOrServices: [ { name: 'Web Development', type: 'skill' } ] },
        { name: 'Mobile Developer', type: 'individual', skillsOrServices: [ { name: 'Mobile Apps', type: 'skill' } ] },
        { name: 'IT Support', type: 'individual', skillsOrServices: [ { name: 'Technical Support', type: 'skill' } ] },
        { name: 'Cloud Engineer', type: 'individual', skillsOrServices: [ { name: 'Cloud Computing', type: 'skill' } ] },
        { name: 'Cybersecurity Specialist', type: 'individual', skillsOrServices: [ { name: 'Cybersecurity', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Engineering',
      specializations: [
        { name: 'Civil Engineer', type: 'individual', skillsOrServices: [ { name: 'Structural Design', type: 'skill' } ] },
        { name: 'Mechanical Engineer', type: 'individual', skillsOrServices: [ { name: 'Mechanical Design', type: 'skill' } ] },
        { name: 'Electrical Engineer', type: 'individual', skillsOrServices: [ { name: 'Electrical Systems', type: 'skill' } ] },
        { name: 'Chemical Engineer', type: 'individual', skillsOrServices: [ { name: 'Chemical Processes', type: 'skill' } ] },
        { name: 'Environmental Engineer', type: 'individual', skillsOrServices: [ { name: 'Environmental Engineering', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Law & Legal Services',
      specializations: [
        { name: 'Lawyer', type: 'individual', skillsOrServices: [ { name: 'Legal Representation', type: 'skill' } ] },
        { name: 'Judge', type: 'individual', skillsOrServices: [ { name: 'Judicial Decisions', type: 'skill' } ] },
        { name: 'Paralegal', type: 'individual', skillsOrServices: [ { name: 'Legal Research', type: 'skill' } ] },
        { name: 'Notary', type: 'individual', skillsOrServices: [ { name: 'Notarization', type: 'skill' } ] },
        { name: 'Legal Secretary', type: 'individual', skillsOrServices: [ { name: 'Legal Administration', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Finance & Banking',
      specializations: [
        { name: 'Accountant', type: 'individual', skillsOrServices: [ { name: 'Accounting', type: 'skill' } ] },
        { name: 'Banker', type: 'individual', skillsOrServices: [ { name: 'Banking', type: 'skill' } ] },
        { name: 'Auditor', type: 'individual', skillsOrServices: [ { name: 'Auditing', type: 'skill' } ] },
        { name: 'Financial Analyst', type: 'individual', skillsOrServices: [ { name: 'Financial Analysis', type: 'skill' } ] },
        { name: 'Investment Banker', type: 'individual', skillsOrServices: [ { name: 'Investments', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Marketing & Advertising',
      specializations: [
        { name: 'Marketing Manager', type: 'individual', skillsOrServices: [ { name: 'Marketing Strategy', type: 'skill' } ] },
        { name: 'Content Creator', type: 'individual', skillsOrServices: [ { name: 'Content Creation', type: 'skill' } ] },
        { name: 'SEO Specialist', type: 'individual', skillsOrServices: [ { name: 'SEO', type: 'skill' } ] },
        { name: 'Brand Manager', type: 'individual', skillsOrServices: [ { name: 'Branding', type: 'skill' } ] },
        { name: 'Copywriter', type: 'individual', skillsOrServices: [ { name: 'Copywriting', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Media & Journalism',
      specializations: [
        { name: 'Journalist', type: 'individual', skillsOrServices: [ { name: 'Reporting', type: 'skill' } ] },
        { name: 'Editor', type: 'individual', skillsOrServices: [ { name: 'Editing', type: 'skill' } ] },
        { name: 'TV Presenter', type: 'individual', skillsOrServices: [ { name: 'Presenting', type: 'skill' } ] },
        { name: 'Radio Host', type: 'individual', skillsOrServices: [ { name: 'Broadcasting', type: 'skill' } ] },
        { name: 'Photojournalist', type: 'individual', skillsOrServices: [ { name: 'Photojournalism', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Agriculture & Farming',
      specializations: [
        { name: 'Farmer', type: 'individual', skillsOrServices: [ { name: 'Crop Production', type: 'skill' } ] },
        { name: 'Agronomist', type: 'individual', skillsOrServices: [ { name: 'Agronomy', type: 'skill' } ] },
        { name: 'Rancher', type: 'individual', skillsOrServices: [ { name: 'Animal Husbandry', type: 'skill' } ] },
        { name: 'Agricultural Engineer', type: 'individual', skillsOrServices: [ { name: 'Agri Engineering', type: 'skill' } ] },
        { name: 'Fisher', type: 'individual', skillsOrServices: [ { name: 'Fishing', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Transportation & Logistics',
      specializations: [
        { name: 'Logistics Manager', type: 'individual', skillsOrServices: [ { name: 'Logistics', type: 'skill' } ] },
        { name: 'Truck Driver', type: 'individual', skillsOrServices: [ { name: 'Truck Driving', type: 'skill' } ] },
        { name: 'Pilot', type: 'individual', skillsOrServices: [ { name: 'Flying', type: 'skill' } ] },
        { name: 'Ship Captain', type: 'individual', skillsOrServices: [ { name: 'Navigation', type: 'skill' } ] },
        { name: 'Warehouse Worker', type: 'individual', skillsOrServices: [ { name: 'Warehousing', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Hospitality & Tourism',
      specializations: [
        { name: 'Hotel Manager', type: 'individual', skillsOrServices: [ { name: 'Hotel Management', type: 'skill' } ] },
        { name: 'Tour Guide', type: 'individual', skillsOrServices: [ { name: 'Guiding', type: 'skill' } ] },
        { name: 'Travel Agent', type: 'individual', skillsOrServices: [ { name: 'Travel Planning', type: 'skill' } ] },
        { name: 'Chef', type: 'individual', skillsOrServices: [ { name: 'Cooking', type: 'skill' } ] },
        { name: 'Event Planner', type: 'individual', skillsOrServices: [ { name: 'Event Planning', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Retail & Sales',
      specializations: [
        { name: 'Salesperson', type: 'individual', skillsOrServices: [ { name: 'Sales', type: 'skill' } ] },
        { name: 'Store Manager', type: 'individual', skillsOrServices: [ { name: 'Store Management', type: 'skill' } ] },
        { name: 'Cashier', type: 'individual', skillsOrServices: [ { name: 'Cash Handling', type: 'skill' } ] },
        { name: 'Merchandiser', type: 'individual', skillsOrServices: [ { name: 'Merchandising', type: 'skill' } ] },
        { name: 'Customer Service Rep', type: 'individual', skillsOrServices: [ { name: 'Customer Service', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Manufacturing & Production',
      specializations: [
        { name: 'Factory Worker', type: 'individual', skillsOrServices: [ { name: 'Assembly', type: 'skill' } ] },
        { name: 'Production Manager', type: 'individual', skillsOrServices: [ { name: 'Production Management', type: 'skill' } ] },
        { name: 'Quality Inspector', type: 'individual', skillsOrServices: [ { name: 'Quality Control', type: 'skill' } ] },
        { name: 'Machine Operator', type: 'individual', skillsOrServices: [ { name: 'Machine Operation', type: 'skill' } ] },
        { name: 'Maintenance Technician', type: 'individual', skillsOrServices: [ { name: 'Maintenance', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Social Services & Nonprofit',
      specializations: [
        { name: 'Social Worker', type: 'individual', skillsOrServices: [ { name: 'Social Work', type: 'skill' } ] },
        { name: 'NGO Manager', type: 'individual', skillsOrServices: [ { name: 'NGO Management', type: 'skill' } ] },
        { name: 'Volunteer', type: 'individual', skillsOrServices: [ { name: 'Volunteering', type: 'skill' } ] },
        { name: 'Fundraiser', type: 'individual', skillsOrServices: [ { name: 'Fundraising', type: 'skill' } ] },
        { name: 'Community Organizer', type: 'individual', skillsOrServices: [ { name: 'Community Organizing', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Environment & Sustainability',
      specializations: [
        { name: 'Environmental Scientist', type: 'individual', skillsOrServices: [ { name: 'Environmental Science', type: 'skill' } ] },
        { name: 'Ecologist', type: 'individual', skillsOrServices: [ { name: 'Ecology', type: 'skill' } ] },
        { name: 'Sustainability Consultant', type: 'individual', skillsOrServices: [ { name: 'Sustainability', type: 'skill' } ] },
        { name: 'Renewable Energy Engineer', type: 'individual', skillsOrServices: [ { name: 'Renewable Energy', type: 'skill' } ] },
        { name: 'Conservationist', type: 'individual', skillsOrServices: [ { name: 'Conservation', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Real Estate & Property',
      specializations: [
        { name: 'Real Estate Agent', type: 'individual', skillsOrServices: [ { name: 'Property Sales', type: 'skill' } ] },
        { name: 'Property Manager', type: 'individual', skillsOrServices: [ { name: 'Property Management', type: 'skill' } ] },
        { name: 'Appraiser', type: 'individual', skillsOrServices: [ { name: 'Appraisal', type: 'skill' } ] },
        { name: 'Leasing Agent', type: 'individual', skillsOrServices: [ { name: 'Leasing', type: 'skill' } ] },
        { name: 'Mortgage Broker', type: 'individual', skillsOrServices: [ { name: 'Mortgages', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
    {
      name: 'Fashion & Design',
      specializations: [
        { name: 'Fashion Designer', type: 'individual', skillsOrServices: [ { name: 'Fashion Design', type: 'skill' } ] },
        { name: 'Textile Designer', type: 'individual', skillsOrServices: [ { name: 'Textile Design', type: 'skill' } ] },
        { name: 'Interior Designer', type: 'individual', skillsOrServices: [ { name: 'Interior Design', type: 'skill' } ] },
        { name: 'Graphic Designer', type: 'individual', skillsOrServices: [ { name: 'Graphic Design', type: 'skill' } ] },
        { name: 'Jewelry Designer', type: 'individual', skillsOrServices: [ { name: 'Jewelry Design', type: 'skill' } ] },
        { name: 'Other', type: 'both', skillsOrServices: [] },
      ],
    },
  ],
};

// --- React/TypeScript logic for handling "Other" option ---

/**
 * Example usage in a React component:
 *
 * const [selectedDomain, setSelectedDomain] = useState<string>('');
 * const [selectedSpecializations, setSelectedSpecializations] = useState<string[]>([]);
 * const [customInput, setCustomInput] = useState<string>('');
 *
 * // When user selects "Other" in the UI:
 * if (selectedSpecializations.includes('Other')) {
 *   // Show a text input for custom entry
 *   <input value={customInput} onChange={e => setCustomInput(e.target.value)} placeholder="Enter your profession/domain" />
 * }
 *
 * // On submit, if customInput is not empty, flag it for review/addition
 */
