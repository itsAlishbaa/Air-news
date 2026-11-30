require("dotenv").config();
const mongoose = require("mongoose");
const Post = require("./models/Post");

const campusDemoPosts = [
    {
        id: 1,
        type: "news",
        heading: "Fall 2026 Mid-Term Examination Datesheet Announced",
        subHeading: "Official Mid-Term Exam Schedule Released for CS, SE, BBA, and Engineering Departments",
        description: "The Controller of Examinations has officially released the Fall 2026 Mid-Term Examination datesheet for all undergraduate programs.\n\nExams will commence from Monday, December 14, 2026, in two shifts: Morning (09:00 AM – 11:00 AM) and Afternoon (01:30 PM – 03:30 PM). Students are strictly advised to clear all pending semester dues and download their digital Admit Cards from the student portal before December 10.\n\nNo student will be allowed inside the examination hall without a valid University ID card and printed Admit Card.",
        image: "/images/1784201256700-675701091.jpeg",
        category: "education",
        isTrending: true,
        isLocal: true,
        likes: 24,
        comments: ["Finally datesheet aa gayi!", "Admit card portal par kab upload hoga?"],
        uploadedDate: "2026-12-01",
        uploadedTime: "10:00",
        day: "Tuesday",
        status: "active"
    },
    {
        id: 2,
        type: "news",
        heading: "HEC Need-Based & Merit Scholarship Applications Open",
        subHeading: "Financial Aid Office Invites Applications for 2026-27 Academic Session",
        description: "The Student Financial Aid Office has opened applications for the HEC Need-Based and University Merit Scholarships for deserving students.\n\nInterested candidates must submit the online application form along with attested copies of parent/guardian income certificates, latest utility bills, and previous semester transcripts at the Admin Block (Room 104) by December 18, 2026.\n\nShortlisted applicants will be called for an interview during the last week of December.",
        image: "/images/1784201331122-311954659.jpeg",
        category: "education",
        isTrending: true,
        isLocal: true,
        likes: 41,
        comments: [],
        uploadedDate: "2026-12-01",
        uploadedTime: "11:15",
        day: "Tuesday",
        status: "active"
    },
    {
        id: 3,
        type: "blog",
        heading: "Annual TechFest & Coding Hackathon 2026 Registrations Live",
        subHeading: "Computer Science Society Announces 24-Hour Hackathon, Speed Programming & UI/UX Battle",
        description: "Get ready for the biggest tech event of the semester! The Computer Science & Software Engineering Society is hosting TechFest 2026 on December 22–23 at the Main Auditorium.\n\nCompetitions include:\n- 24-Hour Full-Stack Web & AI Hackathon\n- Competitive Speed Programming\n- UI/UX Design Challenge\n- E-Gaming Tournament\n\nCash prizes worth PKR 150,000 and internship interviews with top software houses await the winners. Register your team of up to 3 members before December 15.",
        image: "/images/1784201709383-25154004.jpeg",
        category: "technology",
        isTrending: true,
        isLocal: true,
        likes: 58,
        comments: ["Team ready hai!"],
        uploadedDate: "2026-11-30",
        uploadedTime: "14:20",
        day: "Monday",
        status: "active"
    },
    {
        id: 4,
        type: "news",
        heading: "Updated University Shuttle & Bus Route Timings",
        subHeading: "Transport Office Revises Morning and Evening Pick-Up Schedules Due to Winter Fog",
        description: "Due to dense winter fog conditions, the University Transport Office has revised morning and evening shuttle timings effective immediately.\n\nMorning buses will depart 15 minutes earlier from all main city stops to ensure students reach campus before the 08:30 AM lecture. Evening routes will depart strictly at 04:15 PM from Gate No. 2.\n\nStudents can check updated route numbers and driver contact details on the Transport Notice Board.",
        image: "/images/1784201589488-605199499.jpeg",
        category: "local",
        isTrending: true,
        isLocal: true,
        likes: 19,
        comments: [],
        uploadedDate: "2026-11-29",
        uploadedTime: "09:00",
        day: "Sunday",
        status: "active"
    },
    {
        id: 5,
        type: "blog",
        heading: "Inter-Departmental Sports Gala Trials Starting This Friday",
        subHeading: "Cricket, Football, Badminton, and Table Tennis Trials at University Sports Complex",
        description: "The Directorate of Student Affairs is organizing the Inter-Departmental Sports Gala 2026. Trials for departmental teams in Cricket, Football, Basketball, Badminton, and Table Tennis will begin this Friday at 02:00 PM at the Main Sports Complex.\n\nAll students are encouraged to participate and register their names with their respective Department Sports Coordinators.",
        image: "/images/1784202676375-674442552.jpeg",
        category: "sports",
        isTrending: false,
        isLocal: true,
        likes: 32,
        comments: [],
        uploadedDate: "2026-11-28",
        uploadedTime: "16:10",
        day: "Saturday",
        status: "active"
    },
    {
        id: 6,
        type: "news",
        heading: "Central Library Extended Hours During Exam Weeks",
        subHeading: "Main Digital & Reference Library Will Remain Open Until 10:00 PM",
        description: "To facilitate students preparing for upcoming Mid-Term examinations, the Central Library management has announced extended operational hours.\n\nStarting December 7 through December 21, the reading halls and digital research lab will remain open from 08:00 AM to 10:00 PM (Monday to Saturday). Students must present their valid library membership cards at the entrance desk.",
        image: "/images/1784202922012-463978393.jpeg",
        category: "education",
        isTrending: false,
        isLocal: true,
        likes: 47,
        comments: [],
        uploadedDate: "2026-11-27",
        uploadedTime: "12:45",
        day: "Friday",
        status: "active"
    }
];

async function seedDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        await Post.deleteMany({});
        await Post.insertMany(campusDemoPosts);
        console.log("✅ University Demo Data successfully seeded into MongoDB!");
        process.exit();
    } catch (err) {
        console.error("❌ Error seeding database:", err);
        process.exit(1);
    }
}

seedDB();