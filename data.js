const REALISTIC_JOBS = [
    {
        id: 1,
        title: "SDE Intern",
        company: "Razorpay",
        location: "Bangalore, India",
        mode: "Onsite",
        experience: "Fresher",
        skills: ["Java", "Spring Boot", "MySQL"],
        source: "LinkedIn",
        postedDaysAgo: 2,
        salaryRange: "₹25k/month",
        applyUrl: "https://razorpay.com/jobs",
        description: "Join our payments team to build scalable systems. You will work on backend services processing millions of transactions daily. Great opportunity to learn microservices architecture."
    },
    {
        id: 2,
        title: "Frontend Developer",
        company: "CRED",
        location: "Bangalore, India",
        mode: "Hybrid",
        experience: "1-3 Years",
        skills: ["React", "Redux", "Tailwind"],
        source: "Naukri",
        postedDaysAgo: 1,
        salaryRange: "12-18 LPA",
        applyUrl: "https://cred.club/careers",
        description: "We are looking for a UI perfectionist. You will be responsible for building pixel-perfect, buttery smooth interfaces for our high-net-worth members."
    },
    {
        id: 3,
        title: "Data Analyst Intern",
        company: "Swiggy",
        location: "Remote",
        mode: "Remote",
        experience: "Fresher",
        skills: ["Python", "SQL", "Tableau"],
        source: "Indeed",
        postedDaysAgo: 5,
        salaryRange: "₹20k/month",
        applyUrl: "https://careers.swiggy.com",
        description: "Analyze delivery trends and customer behavior. Requires strong SQL skills and ability to visualize data insights for the product team."
    },
    {
        id: 4,
        title: "Java Developer",
        company: "TCS",
        location: "Pune, India",
        mode: "Onsite",
        experience: "0-1 Years",
        skills: ["Java", "J2EE", "Oracle"],
        source: "Naukri",
        postedDaysAgo: 3,
        salaryRange: "3.5-5 LPA",
        applyUrl: "https://www.tcs.com/careers",
        description: "Entry-level developer role for enterprise banking projects. Training provided on core banking solutions and secure coding practices."
    },
    {
        id: 5,
        title: "Product Engineer",
        company: "Juspay",
        location: "Bangalore, India",
        mode: "Onsite",
        experience: "Fresher",
        skills: ["Haskell", "Functional Programming", "React"],
        source: "LinkedIn",
        postedDaysAgo: 0,
        salaryRange: "8-12 LPA",
        applyUrl: "https://juspay.in/careers",
        description: "Solve complex payments reliability problems using functional programming. We value deep tech understanding and first-principles thinking."
    },
    {
        id: 6,
        title: "SDE-1",
        company: "Amazon",
        location: "Hyderabad, India",
        mode: "Hybrid",
        experience: "1-3 Years",
        skills: ["AWS", "Java", "DynamoDB"],
        source: "LinkedIn",
        postedDaysAgo: 4,
        salaryRange: "18-25 LPA",
        applyUrl: "https://amazon.jobs",
        description: "Work on Amazon's core logistics platform. Experience with distributed systems and AWS services is highly preferred."
    },
    {
        id: 7,
        title: "QA Intern",
        company: "PhonePe",
        location: "Bangalore, India",
        mode: "Onsite",
        experience: "Fresher",
        skills: ["Selenium", "Java", "Manual Testing"],
        source: "Indeed",
        postedDaysAgo: 6,
        salaryRange: "₹30k/month",
        applyUrl: "https://phonepe.com/careers",
        description: "Ensure the quality of India's largest UPI app. You will write automated test scripts and perform manual testing on new features."
    },
    {
        id: 8,
        title: "Backend Engineer",
        company: "Zomato",
        location: "Gurgaon, India",
        mode: "Hybrid",
        experience: "1-3 Years",
        skills: ["Node.js", "PostgreSQL", "Redis"],
        source: "LinkedIn",
        postedDaysAgo: 2,
        salaryRange: "15-22 LPA",
        applyUrl: "https://zomato.com/careers",
        description: "Scale our order management system to handle thousands of requests per second. optimizing latency and throughput is key."
    },
    {
        id: 9,
        title: "Associate Software Engineer",
        company: "Accenture",
        location: "Mumbai, India",
        mode: "Onsite",
        experience: "0-1 Years",
        skills: ["C#", ".NET", "Azure"],
        source: "Naukri",
        postedDaysAgo: 7,
        salaryRange: "4.5-6 LPA",
        applyUrl: "https://accenture.com/careers",
        description: "Join our cloud transformation team. You will work on migrating legacy applications to Azure cloud infrastructure."
    },
    {
        id: 10,
        title: "Frontend Intern",
        company: "Groww",
        location: "Bangalore, India",
        mode: "Onsite",
        experience: "Fresher",
        skills: ["React Native", "JavaScript", "CSS"],
        source: "Indeed",
        postedDaysAgo: 1,
        salaryRange: "₹25k/month",
        applyUrl: "https://groww.in/careers",
        description: "Build financial tools for millions of Indians. Work on our mobile app using React Native and ensure smooth stock trading experience."
    },
    // ... Extending to 60 via procedural generation for variety
];

// Procedural Generation Helper to fill remaining 50 slots
const companies = ["Infosys", "Wipro", "Capgemini", "Cognizant", "IBM", "Oracle", "SAP", "Dell", "Flipkart", "Zoho", "Freshworks", "Paytm", "Myntra", "Uber", "Microsoft", "Google", "Adobe", "Intuit", "Cisco", "Intel"];
const roles = ["SDE Intern", "Software Engineer", "Systems Engineer", "React Developer", "Python Developer", "Data Scientist", "DevOps Engineer", "Cloud Architect", "UI/UX Designer", "Product Manager"];
const locations = ["Bangalore, India", "Pune, India", "Hyderabad, India", "Chennai, India", "Gurgaon, India", "Noida, India", "Mumbai, India", "Remote", "Delhi/NCR"];
const skillsList = ["Java", "Python", "React", "Node.js", "AWS", "SQL", "Docker", "Kubernetes", "C++", "Angular", "Machine Learning", "Go", "Rust", "TypeScript"];
const sources = ["LinkedIn", "Naukri", "Indeed", "Instahyre", "Hirist"];

for (let i = 11; i <= 60; i++) {
    const company = companies[Math.floor(Math.random() * companies.length)];
    const role = roles[Math.floor(Math.random() * roles.length)];
    const loc = locations[Math.floor(Math.random() * locations.length)];
    const exp = Math.random() > 0.7 ? "1-3 Years" : (Math.random() > 0.4 ? "0-1 Years" : "Fresher");
    const mode = loc === "Remote" ? "Remote" : (Math.random() > 0.6 ? "Hybrid" : "Onsite");
    const sal = exp === "Fresher" ? "3-5 LPA" : (exp === "0-1 Years" ? "4-8 LPA" : "8-16 LPA");

    REALISTIC_JOBS.push({
        id: i,
        title: role,
        company: company,
        location: loc,
        mode: mode,
        experience: exp,
        skills: [skillsList[Math.floor(Math.random() * skillsList.length)], skillsList[Math.floor(Math.random() * skillsList.length)], skillsList[Math.floor(Math.random() * skillsList.length)]],
        source: sources[Math.floor(Math.random() * sources.length)],
        postedDaysAgo: Math.floor(Math.random() * 10),
        salaryRange: sal,
        applyUrl: "#",
        description: `Exciting opportunity at ${company} for a ${role}. We are looking for passionate individuals with experience in relevant technologies. Join us to make an impact.`
    });
}
