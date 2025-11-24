export interface ScholarshipData {
  academic_level_flags: string[];
  amount_high: number;
  amount_low: number;
  application_requirements: string[];
  award_type: string[];
  categories: string[];
  categories_expanded: CategoryExpanded[];
  contact: Contact;
  demographic_flags: DemographicFlags;
  description_text: string;
  eligibility_fields: EligibilityFields;
  id: number;
  institution_level_flags: string[];
  military_flags: string[];
  name: string;
  restrictions: Restrictions;
  sponsor: Sponsor;
  sponsor_text: string;
  // Added fields to match usage in component
  deadline_date?: string;
  deadline_month?: number;
  deadline_day?: number;
  number_of_awards?: number;
  is_renewable?: boolean;
  renewable_period?: string;
  application_method?: string;
  application_fee?: number;
  selection_criteria?: string;
  notification_date?: string;
  faqs?: FAQ[];
}

export interface FAQ {
  question: string;
  answer: string;
  disbursement_date?: string;
  timeline_events?: { date: string; event: string; }[];
}

export interface CategoryExpanded {
  code: string;
  description: string;
  label: string;
}

export interface Contact {
  application_email: string;
  application_online_url: string;
  program_url: string;
  sponsor_url: string;
  // Added fields to match usage in component
  contact_name?: string;
  contact_email?: string;
  contact_phone?: string;
  address_street?: string;
  address_city?: string;
  address_state?: string;
  address_zip?: string;
}

export interface DemographicFlags {
  disability: boolean;
  first_gen: boolean;
  lgbtq: boolean;
  merit_based: boolean;
  military: boolean;
  minorities: boolean;
  need_based: boolean;
  single_parent: boolean;
}

export interface EligibilityFields {
  act_required: boolean;
  citizenship: string;
  essay_required: boolean;
  financial_need: boolean;
  gpa_required: boolean;
  sat_required: boolean;
  states: string[];
}

export interface Restrictions {
  age_from: number | null;
  age_to: number | null;
  counties: string[];
  gender: string;
  institutions: string[];
}

export interface Sponsor {
  description: string;
  name: string;
  year_last_surveyed: number;
}

export const scholarshipData: ScholarshipData = {
  academic_level_flags: ["JUNIOR", "SENIOR"],
  amount_high: 0.0,
  amount_low: 6000.0,
  application_requirements: ["Essay", "Resume", "Transcript", "Interview"],
  award_type: ["FELLOWSHIP"],
  categories: ["AP", "CG", "CI", "IN"],
  categories_expanded: [
    {
      code: "AP",
      description: "Applied physics, instrumentation, and applied research.",
      label: "Applied Physics"
    },
    {
      code: "CG",
      description: "Graphics, visualization, animation, and game development.",
      label: "Computer Graphics & Game Design"
    },
    {
      code: "CI",
      description: "",
      label: "CI"
    },
    {
      code: "IN",
      description: "Information systems, networking, cybersecurity, and IT.",
      label: "Information & Networking"
    }
  ],
  contact: {
    application_email: "dgarzon@abfn.org",
    application_online_url: "https://american-bar-foundation.breezy.hr/p/0cdeae4165af-summer-undergraduate-research-fellow-2025?state=published",
    program_url: "https://www.americanbarfoundation.org/program/abf-summer-undergraduate-research-fellowship-program/",
    sponsor_url: "https://www.americanbarfoundation.org/"
  },
  demographic_flags: {
    disability: false,
    first_gen: true,
    lgbtq: false,
    merit_based: false,
    military: false,
    minorities: true,
    need_based: true,
    single_parent: false
  },
  description_text: "Summer Undergraduate Research Fellowship Program The ABF Summer Undergraduate Research Fellowship (SURF) program allows undergraduate students from diverse backgrounds who are considering careers in the field of law or social science to gain a hands-on learning experience for eight weeks during the summer. Students with a keen interest in pursuing post-graduate research or advancing toward a PhD are especially encouraged to apply. Preference will be given to candidates from groups that are underrepresented in the fields of law and social science, including but not limited to first-generation and low-income students and students of color. All Fellows will participate in the program 35 hours a week in our Chicago, IL, office on a hybrid schedule. Applications will be considered only from students currently enrolled at colleges and universities in the United States. Students must have completed at least two years of their undergraduate program and must not have received a bachelor's degree by the time the fellowship begins. Please visit the award's website for more information. The American Bar Foundation (ABF) is a research institute committed to the principle that a deep understanding of the law is vital to a more just, equitable world. ABF is a nonprofit organization and receives primary funding from the American Bar Endowment (ABE) and the Fellows of the American Bar Foundation, a network of legal professionals whose careers have demonstrated dedication to the highest principles of the profession and the welfare of their communities. The ABF also receives generous grants for individual research projects from national agencies such as the National Science Foundation, the JPB Foundation, the AccessLex Institute, the National Endowment for the Humanities, and the Law School Admissions Council.",
  eligibility_fields: {
    act_required: false,
    citizenship: "ANY",
    essay_required: true,
    financial_need: true,
    gpa_required: false,
    sat_required: false,
    states: []
  },
  id: 152125,
  institution_level_flags: ["FOURYR", "UNIV"],
  military_flags: [],
  name: "Summer Undergraduate Research Fellowship Program",
  restrictions: {
    age_from: null,
    age_to: null,
    counties: [],
    gender: "ANY",
    institutions: []
  },
  sponsor: {
    description: "The American Bar Foundation (ABF) is a research institute committed to the principle that a deep understanding of the law is vital to a more just, equitable world. ABF is a nonprofit organization and receives primary funding from the American Bar Endowment (ABE) and the Fellows of the American Bar Foundation, a network of legal professionals whose careers have demonstrated dedication to the highest principles of the profession and the welfare of their communities. The ABF also receives generous grants for individual research projects from national agencies such as the National Science Foundation, the JPB Foundation, the AccessLex Institute, the National Endowment for the Humanities, and the Law School Admissions Council.",
    name: "American Bar Foundation",
    year_last_surveyed: 2025
  },
  sponsor_text: "American Bar Foundation",
  faqs: [
    {
      question: "How do students describe the academic rigor and teaching style?",
      answer: "The academic environment is both challenging and rewarding. Professors are experts in their fields and often engage students with interactive lessons and constructive feedback. Students appreciate the opportunity to explore topics deeply and enjoy the intellectual rigor."
    },
    {
      question: "What do students say about housing and residential life?",
      answer: "Residential life is a core part of the experience, with most students living on campus. The housing system fosters a strong sense of community, though some note that older buildings could use renovations."
    },
    {
      question: "How do students describe the campus environment?",
      answer: "The campus is described as historic and beautiful, located conveniently near urban amenities while maintaining a distinct collegiate atmosphere. Green spaces are popular for studying and socializing."
    },
    {
      question: "What is the social and community atmosphere like?",
      answer: "The community is diverse and driven. There are countless clubs and organizations, making it easy to find your niche. The atmosphere can be competitive, but students generally support one another's ambitions."
    },
    {
      question: "What do students say about dining and food options?",
      answer: "Dining options are varied, with a focus on sustainable and healthy choices. While the dining halls are social hubs, some students wish for more late-night options and greater variety in rotating menus."
    }
  ]
};

// Helper functions
export const formatAmount = (data: ScholarshipData): string => {
  if (data.amount_high > 0) {
    return `$${data.amount_low.toLocaleString()} - $${data.amount_high.toLocaleString()}`;
  }
  return `Up to $${data.amount_low.toLocaleString()}`;
};

export const getSummary = (text: string, sentences: number = 2): string => {
  const sentenceArray = text.match(/[^.!?]+[.!?]+/g) || [];
  return sentenceArray.slice(0, sentences).join(' ');
};

export const getDemographicPreferences = (flags: DemographicFlags): string[] => {
  const preferences: string[] = [];
  if (flags.first_gen) preferences.push("First-generation");
  if (flags.need_based) preferences.push("Low-income");
  if (flags.minorities) preferences.push("Students of color");
  if (flags.disability) preferences.push("Students with disabilities");
  if (flags.lgbtq) preferences.push("LGBTQ+ students");
  if (flags.military) preferences.push("Military/Veterans");
  if (flags.single_parent) preferences.push("Single parents");
  return preferences;
};

export const getEligibilityRequirements = (data: ScholarshipData): { label: string; value: string; met: boolean }[] => {
  return [
    {
      label: "Academic Level",
      value: data.academic_level_flags.join(" or "),
      met: true
    },
    {
      label: "GPA Requirement",
      value: data.eligibility_fields.gpa_required ? "Required" : "Not Required",
      met: !data.eligibility_fields.gpa_required
    },
    {
      label: "SAT/ACT",
      value: data.eligibility_fields.sat_required || data.eligibility_fields.act_required ? "Required" : "Not Required",
      met: !data.eligibility_fields.sat_required && !data.eligibility_fields.act_required
    },
    {
      label: "Essay",
      value: data.eligibility_fields.essay_required ? "Required" : "Not Required",
      met: true
    },
    {
      label: "Financial Need",
      value: data.eligibility_fields.financial_need ? "Required" : "Not Required",
      met: data.eligibility_fields.financial_need
    },
    {
      label: "Citizenship",
      value: data.eligibility_fields.citizenship === "ANY" ? "Any" : data.eligibility_fields.citizenship,
      met: true
    }
  ];
};
