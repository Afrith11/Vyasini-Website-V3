export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "understanding-diabetes-care-tips",
    title: "Understanding Diabetes: Key Lifestyle and Diet Adjustments",
    excerpt: "Learn how minor lifestyle shifts, proper blood glucose tracking, and nutrition balances can help control diabetes effectively.",
    content: `
      <p>Diabetes is one of the most common lifestyle conditions in India, yet it remains widely misunderstood. Managing blood glucose levels isn't just about avoiding sugar—it is a comprehensive routine that involves diet, physical exercises, stress controls, and medication compliance.</p>
      
      <h3>1. Active Glucose Tracking</h3>
      <p>Consult with your physician and set up a routine testing schedule. Regular testing helps you identify what foods trigger glycemic spikes, allowing you to fine-tune your meals.</p>
      
      <h3>2. Fiber-Rich Nutrition</h3>
      <p>Include whole grains, green leafy vegetables, legumes, and nuts in your daily diet. Dietary fiber slows sugar absorption, helping maintain stable insulin activity.</p>
      
      <h3>3. Consistent Exercise</h3>
      <p>Engage in 30 minutes of aerobic exercise (like brisk walking or swimming) daily. Physical activity enhances cell sensitivity to insulin, allowing your muscles to utilize glucose for energy.</p>
      
      <h3>4. Medication Compliance</h3>
      <p>Never skip prescribed oral medications or insulin dosages. If you observe any continuous patterns of high or low levels, contact your doctor for adjustment recommendations.</p>
    `,
    category: "Diabetes Care",
    author: "Dr. V. Rajesh, MD",
    date: "June 12, 2026",
    readTime: "5 min read",
    image: "/images/doctor-male-1.png"
  },
  {
    slug: "maternal-health-counseling-essential-tips",
    title: "Maternal Health: Essential Guidelines for Expecting Mothers",
    excerpt: "Discover crucial guidelines on pregnancy nutrition, regular checkup schedules, and stress management for safe deliveries.",
    content: `
      <p>A healthy pregnancy begins with continuous care and monitoring. For expecting mothers, maintaining physical nutrition and emotional stability is critical for the fetus's growth and a risk-free childbirth process.</p>
      
      <h3>1. Prenatal Supplementation</h3>
      <p>Folic acid, iron, and calcium supplements are highly recommended under clinical supervision. Folic acid helps prevent neural tube defects in early gestational stages.</p>
      
      <h3>2. Hydration and Balanced Eating</h3>
      <p>Drink plenty of water and eat meals containing proteins, good fats, and essential minerals. Avoid raw meats, unpasteurized milk products, and excessive caffeine.</p>
      
      <h3>3. Diagnostic Screenings</h3>
      <p>Never miss your ultrasound appointments and laboratory blood tests. Periodic monitoring helps identify maternal conditions like gestational diabetes or preeclampsia early.</p>
      
      <h3>4. Mild Physical Exercises</h3>
      <p>Engaging in pregnancy yoga or slow walks keeps your cardiovascular system healthy and builds core strength for labor.</p>
    `,
    category: "Women Health",
    author: "Dr. S. Kausalya, DGO",
    date: "June 08, 2026",
    readTime: "6 min read",
    image: "/images/doctor-female-1.png"
  },
  {
    slug: "child-vaccination-schedule-guide",
    title: "The Ultimate Guide to Child Vaccination Schedules",
    excerpt: "An essential breakdown of immunization schedules for children, from birth to age 12, to protect against infectious diseases.",
    content: `
      <p>Immunization remains the most powerful defense against severe, infectious pediatric conditions. Ensuring your child gets their vaccines on time is the single most critical task for parental protection plans.</p>
      
      <h3>1. Birth to 6 Months</h3>
      <p>Initial critical doses include BCG (tuberculosis), Oral Polio Vaccine (OPV), Hepatitis B, and Rotavirus vaccines to prime the infant's immune barriers.</p>
      
      <h3>2. 6 Months to 2 Years</h3>
      <p>This period requires booster doses for DPT (Diphtheria, Pertussis, Tetanus), MMR (Measles, Mumps, Rubella), and Pneumococcal vaccines.</p>
      
      <h3>3. Catch-Up Immunizations</h3>
      <p>If your child missed a vaccine owing to travel or illnesses, contact a pediatrician immediately for a customized catch-up schedule.</p>
      
      <h3>4. Managing Mild Side Effects</h3>
      <p>Mild fever or tenderness at the injection site is normal. Apply a cool compress and consult your pediatrician before giving any pain-relievers.</p>
    `,
    category: "Child Health",
    author: "Dr. P. Nivetha, DCH",
    date: "May 28, 2026",
    readTime: "4 min read",
    image: "/images/doctor-female-1.png"
  },
  {
    slug: "what-to-do-during-cardiac-emergency",
    title: "Cardiac Emergency Response: Vital Steps to Save Lives",
    excerpt: "Essential steps to take if someone exhibits signs of a cardiac arrest or heart attack, including CPR instructions.",
    content: `
      <p>A cardiac emergency can happen anywhere, and acting quickly makes the difference between survival and fatal damage. Knowing what symptoms to spot and how to respond is a key life skill.</p>
      
      <h3>1. Recognize the Symptoms</h3>
      <p>Symptoms include crushing chest pain, pain radiating to the left arm or jaw, shortness of breath, sudden sweating, and lightheadedness.</p>
      
      <h3>2. Call for Emergency Aid Immediately</h3>
      <p>Dial our emergency trauma helpline <strong>04546-290123</strong> or search for ambulance services. Time is muscle during a heart attack.</p>
      
      <h3>3. Administer CPR if Unresponsive</h3>
      <p>If the patient falls unconscious and stops breathing, initiate chest compressions. Place your hands in the center of the chest and compress at a rate of 100-120 beats per minute.</p>
      
      <h3>4. Keep the Patient Comfortable</h3>
      <p>Loosen tight clothing, keep the patient sitting upright, and keep them calm. Do not give them anything to eat or drink.</p>
    `,
    category: "Emergency Care",
    author: "Emergency Response Desk",
    date: "May 15, 2026",
    readTime: "7 min read",
    image: "/images/hospital-building.png"
  },
  {
    slug: "healthy-lifestyle-habits-for-long-life",
    title: "5 Simple Lifestyle Habits for Preventative Healthcare",
    excerpt: "Explore five fundamental wellness routines that protect against chronic conditions and enhance overall longevity.",
    content: `
      <p>Modern lifestyle patterns often lead to hypertension, fat accumulation, and clinical stress. Emphasizing preventative routines protects you from recurring clinical visits.</p>
      
      <h3>1. Adequate Sleep Cycles</h3>
      <p>Prioritize 7 to 8 hours of uninterrupted sleep every night. Sleep helps rebuild muscle tissue, regulate hormones, and lower cardiovascular stress.</p>
      
      <h3>2. Daily Portion Control</h3>
      <p>Avoid processed fast food and replace them with natural fruits, green salads, and lean proteins. Eat smaller portions to maintain weight levels.</p>
      
      <h3>3. Physical Mobility</h3>
      <p>Avoid continuous sitting. Walk around for 5 minutes every hour and take stairs instead of lifts to improve circulation.</p>
      
      <h3>4. Hydration Goals</h3>
      <p>Drink at least 2.5 to 3 liters of water daily. Hydration keeps kidneys functioning well, flushes waste, and keeps your skin healthy.</p>
    `,
    category: "General Health",
    author: "Dr. V. Rajesh, MD",
    date: "April 30, 2026",
    readTime: "4 min read",
    image: "/images/doctor-male-1.png"
  }
];
