
// ==================================================
// CAREERPATH - SMART CAREER GUIDANCE PLATFORM
// Developed using HTML, CSS and JavaScript
// ==================================================


// ==================================================
// 1. LOCAL STORAGE HELPER
// ==================================================

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getData(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.error("Storage error:", error);
        return fallback;
    }
}


// ==================================================
// 2. CAREER DATABASE
// ==================================================

const careerDatabase = {

    web: {
        name: "Web Developer",
        icon: "💻",
        category: "Technology",
        description: "Develop websites, web applications and interactive digital experiences.",
        skills: ["HTML", "CSS", "JavaScript", "Git", "Communication"],
        roadmap: [
            ["HTML Fundamentals", "Learn website structure, elements, forms and semantic HTML."],
            ["CSS and Responsive Design", "Learn layouts, Flexbox, Grid, animations and media queries."],
            ["JavaScript", "Learn variables, functions, arrays, objects and DOM manipulation."],
            ["Git and Projects", "Build interactive projects and learn version control."],
            ["Portfolio Development", "Create a portfolio and prepare for interviews."]
        ]
    },

    software: {
        name: "Software Developer",
        icon: "⚙️",
        category: "Technology",
        description: "Design, develop, test and maintain software applications.",
        skills: ["Java", "Python", "SQL", "Git", "Communication"],
        roadmap: [
            ["Programming Fundamentals", "Understand variables, conditions, loops and functions."],
            ["Object-Oriented Programming", "Learn classes, objects, inheritance and polymorphism."],
            ["Data Structures", "Practice arrays, stacks, queues and linked lists."],
            ["Database Development", "Learn SQL and database management."],
            ["Build Applications", "Develop projects and prepare for technical interviews."]
        ]
    },

    data: {
        name: "Data Analyst",
        icon: "📊",
        category: "Technology",
        description: "Transform data into useful information through analysis and visualization.",
        skills: ["Python", "SQL", "Excel", "Communication"],
        roadmap: [
            ["Excel Fundamentals", "Learn spreadsheets, formulas and data organization."],
            ["Statistics", "Understand averages, probability and data interpretation."],
            ["SQL", "Learn how to retrieve and organize database information."],
            ["Python", "Practice data analysis and visualization."],
            ["Build a Portfolio", "Create projects using sample datasets."]
        ]
    },

    ui: {
        name: "UI/UX Designer",
        icon: "🎨",
        category: "Design",
        description: "Create attractive, accessible and user-friendly digital interfaces.",
        skills: ["Figma", "HTML", "CSS", "Communication"],
        roadmap: [
            ["Design Fundamentals", "Understand colors, typography and spacing."],
            ["UI Design", "Learn interface layouts and reusable components."],
            ["Figma", "Practice wireframes, prototypes and design systems."],
            ["UX Research", "Understand user needs and usability testing."],
            ["Portfolio", "Showcase your design projects."]
        ]
    },

    ai: {
        name: "AI Developer",
        icon: "🤖",
        category: "Technology",
        description: "Build applications that use artificial intelligence and machine learning.",
        skills: ["Python", "SQL", "Communication"],
        roadmap: [
            ["Python Programming", "Learn programming basics and data structures."],
            ["Mathematics", "Study statistics, probability and linear algebra."],
            ["Data Handling", "Understand data collection and preparation."],
            ["AI Fundamentals", "Explore machine learning concepts."],
            ["AI Projects", "Build educational AI demonstrations and applications."]
        ]
    },

    marketing: {
        name: "Digital Marketer",
        icon: "📈",
        category: "Business",
        description: "Promote products and services using digital platforms.",
        skills: ["Communication", "Excel", "HTML"],
        roadmap: [
            ["Marketing Fundamentals", "Understand audiences and marketing concepts."],
            ["Content Creation", "Practice writing and digital content."],
            ["SEO", "Learn search engine optimization."],
            ["Social Media", "Understand digital campaign planning."],
            ["Analytics", "Evaluate campaign performance."]
        ]
    },

    business: {
        name: "Business Analyst",
        icon: "💼",
        category: "Business",
        description: "Understand business requirements and help improve organizational processes.",
        skills: ["Excel", "SQL", "Communication"],
        roadmap: [
            ["Business Fundamentals", "Understand business models and processes."],
            ["Excel", "Learn data organization and analysis."],
            ["SQL", "Understand databases and querying."],
            ["Documentation", "Practice requirement gathering and reporting."],
            ["Case Studies", "Analyze practical business scenarios."]
        ]
    },

    research: {
        name: "Research Scientist",
        icon: "🔬",
        category: "Science",
        description: "Explore research questions and develop scientific knowledge.",
        skills: ["Python", "Communication", "Excel"],
        roadmap: [
            ["Subject Fundamentals", "Build knowledge in your chosen science field."],
            ["Research Methods", "Understand research questions and methodology."],
            ["Data Collection", "Learn responsible data gathering."],
            ["Data Analysis", "Study scientific data interpretation."],
            ["Research Projects", "Complete a guided research project."]
        ]
    },

    mobile: {
        name: "Mobile App Designer",
        icon: "📱",
        category: "Design",
        description: "Design intuitive mobile application screens and user experiences.",
        skills: ["Figma", "HTML", "CSS", "Communication"],
        roadmap: [
            ["Mobile Design Basics", "Understand mobile layouts and navigation."],
            ["Visual Design", "Practice typography, icons and colors."],
            ["Figma", "Create mobile wireframes and prototypes."],
            ["User Testing", "Improve designs using user feedback."],
            ["Portfolio", "Showcase mobile application designs."]
        ]
    },

    cyber: {
        name: "Cybersecurity Analyst",
        icon: "🔐",
        category: "Technology",
        description: "Help organizations protect information systems and digital assets.",
        skills: ["Python", "Java", "Communication"],
        roadmap: [
            ["Computer Fundamentals", "Understand operating systems and computing basics."],
            ["Networking", "Learn network concepts and protocols."],
            ["Security Fundamentals", "Understand defensive security principles."],
            ["Linux", "Practice basic system administration."],
            ["Security Projects", "Create safe, authorized security learning projects."]
        ]
    }

};


// ==================================================
// 3. STUDENT PROFILE MANAGEMENT
// ==================================================

const profileForm = document.getElementById("profileForm");

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const profile = {
        name: document.getElementById("studentName").value.trim(),
        email: document.getElementById("studentEmail").value.trim(),
        education: document.getElementById("education").value,
        department: document.getElementById("department").value.trim(),
        year: document.getElementById("studyYear").value,
        interest: document.getElementById("studentInterest").value
    };

    saveData("careerProfile", profile);

    document.getElementById("profileMessage").textContent =
        "✓ Your student profile has been saved successfully!";

    updateDashboard();

    alert("Welcome to CareerPath, " + profile.name + "!");
});


function loadProfile() {

    const profile = getData("careerProfile", null);

    if (!profile) return;

    document.getElementById("studentName").value = profile.name || "";
    document.getElementById("studentEmail").value = profile.email || "";
    document.getElementById("education").value = profile.education || "";
    document.getElementById("department").value = profile.department || "";
    document.getElementById("studyYear").value = profile.year || "";
    document.getElementById("studentInterest").value = profile.interest || "";

}


function openProfile() {

    const profile = getData("careerProfile", null);

    const modal = document.getElementById("profileModal");

    const details = document.getElementById("modalProfileDetails");

    if (!profile) {
        details.innerHTML = "<p>No profile found. Please create your profile first.</p>";
    } else {

        details.replaceChildren();

        const fields = [
            ["Name", profile.name],
            ["Email", profile.email],
            ["Education", profile.education],
            ["Department", profile.department],
            ["Year", profile.year],
            ["Interest", profile.interest]
        ];

        fields.forEach(([label, value]) => {
            const p = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = label + ": ";
            p.append(strong, document.createTextNode(value || "Not provided"));

            details.appendChild(p);
        });
    }

    modal.hidden = false;
}


function closeProfile() {
    document.getElementById("profileModal").hidden = true;
}


// ==================================================
// 4. DASHBOARD MANAGEMENT
// ==================================================

function updateDashboard() {

    const profile = getData("careerProfile", null);
    const result = getData("careerResult", null);
    const saved = getData("savedCareers", []);
    const skills = getData("mySkills", []);

    const completed = getData("roadmapProgress", []);

    const progress = Math.round((completed.length / 5) * 100);

    document.getElementById("welcomeName").textContent =
        profile ? "Welcome, " + profile.name + " 👋" : "Welcome, Student 👋";

    document.getElementById("welcomeEducation").textContent =
        profile
            ? profile.education + " | " + (profile.department || "Student")
            : "Create your profile to personalize your dashboard.";

    document.getElementById("dashboardCareer").textContent =
        result ? result.name : "Not completed";

    document.getElementById("dashboardProgress").textContent =
        progress + "%";

    document.getElementById("dashboardSaved").textContent =
        saved.length;

    document.getElementById("dashboardSkills").textContent =
        skills.length;
}


// ==================================================
// 5. CAREER EXPLORER SEARCH AND FILTER
// ==================================================

const careerSearch = document.getElementById("careerSearch");
const careerCategory = document.getElementById("careerCategory");

function filterCareers() {

    const search = careerSearch.value.toLowerCase().trim();
    const category = careerCategory.value;

    document.querySelectorAll(".career-card").forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();

        const cardCategory = card.dataset.category;

        const matchesSearch =
            title.includes(search) || description.includes(search);

        const matchesCategory =
            category === "all" || cardCategory === category;

        card.style.display =
            matchesSearch && matchesCategory ? "block" : "none";

    });

}

careerSearch.addEventListener("input", filterCareers);
careerCategory.addEventListener("change", filterCareers);


// ==================================================
// 6. CAREER DETAILS
// ==================================================

function showCareer(careerId) {

    const career = careerDatabase[careerId];

    if (!career) return;

    const detail = document.getElementById("careerDetail");

    detail.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = career.icon + " " + career.name;

    const category = document.createElement("p");
    category.textContent = "Category: " + career.category;

    const description = document.createElement("p");
    description.textContent = career.description;

    const skills = document.createElement("p");
    skills.textContent = "Required skills: " + career.skills.join(", ");

    const button = document.createElement("button");
    button.className = "btn btn-primary";
    button.textContent = "Create Learning Roadmap";

    button.addEventListener("click", () => {
        buildRoadmap(careerId);
        document.getElementById("roadmap").scrollIntoView({
            behavior: "smooth"
        });
    });

    detail.append(heading, category, description, skills, button);

    detail.hidden = false;

    detail.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// ==================================================
// 7. SAVE AND REMOVE FAVORITE CAREERS
// ==================================================

function renderSavedCareers() {

    const saved = getData("savedCareers", []);

    const container = document.getElementById("savedCareers");

    container.replaceChildren();

    if (saved.length === 0) {

        const message = document.createElement("p");
        message.textContent =
            "No careers saved yet. Explore careers and click ☆ to save them.";

        container.appendChild(message);

        return;
    }

    saved.forEach(name => {

        const item = document.createElement("div");
        item.className = "saved-item";

        const info = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = "⭐ " + name;

        const description = document.createElement("p");
        description.textContent = "Saved career option";

        info.append(title, description);

        const remove = document.createElement("button");
        remove.className = "remove-save";
        remove.textContent = "Remove";

        remove.addEventListener("click", () => {
            removeSavedCareer(name);
        });

        item.append(info, remove);

        container.appendChild(item);

    });

}


function toggleSavedCareer(name) {

    let saved = getData("savedCareers", []);

    if (saved.includes(name)) {

        saved = saved.filter(item => item !== name);

    } else {

        saved.push(name);

    }

    saveData("savedCareers", saved);

    renderSavedCareers();
    updateSaveButtons();
    updateDashboard();

}


function removeSavedCareer(name) {

    const saved = getData("savedCareers", []);

    saveData(
        "savedCareers",
        saved.filter(item => item !== name)
    );

    renderSavedCareers();
    updateSaveButtons();
    updateDashboard();

}


function updateSaveButtons() {

    const saved = getData("savedCareers", []);

    document.querySelectorAll(".save-btn").forEach(button => {

        const isSaved = saved.includes(button.dataset.career);

        button.classList.toggle("saved", isSaved);

        button.textContent = isSaved ? "★" : "☆";

    });

}


document.querySelectorAll(".save-btn").forEach(button => {

    button.addEventListener("click", function() {
        toggleSavedCareer(this.dataset.career);
    });

});


// ==================================================
// 8. CAREER ASSESSMENT QUESTIONS
// ==================================================

const questions = [

    {
        question: "What activity do you enjoy most?",
        answers: [
            ["Coding and developing applications", "technology"],
            ["Creating attractive designs", "design"],
            ["Planning business activities", "business"],
            ["Scientific experiments", "science"]
        ]
    },

    {
        question: "Which subject interests you most?",
        answers: [
            ["Computer Science", "technology"],
            ["Arts and Design", "design"],
            ["Business Studies", "business"],
            ["Physics and Chemistry", "science"]
        ]
    },

    {
        question: "What is your strongest ability?",
        answers: [
            ["Logical problem solving", "technology"],
            ["Creativity and imagination", "design"],
            ["Leadership and management", "business"],
            ["Observation and analysis", "science"]
        ]
    },

    {
        question: "Which project would you prefer?",
        answers: [
            ["Building a website", "technology"],
            ["Designing a mobile interface", "design"],
            ["Starting an online business", "business"],
            ["Developing a research model", "science"]
        ]
    },

    {
        question: "How do you approach problems?",
        answers: [
            ["Find a technical solution", "technology"],
            ["Think of creative ideas", "design"],
            ["Plan and organize", "business"],
            ["Study evidence and data", "science"]
        ]
    },

    {
        question: "Which tool would you like to explore?",
        answers: [
            ["Programming software", "technology"],
            ["Design software", "design"],
            ["Business management tools", "business"],
            ["Scientific research tools", "science"]
        ]
    },

    {
        question: "What kind of work do you enjoy?",
        answers: [
            ["Developing digital products", "technology"],
            ["Creating visual experiences", "design"],
            ["Managing projects", "business"],
            ["Conducting research", "science"]
        ]
    },

    {
        question: "What motivates you?",
        answers: [
            ["Solving technical challenges", "technology"],
            ["Making beautiful things", "design"],
            ["Achieving business goals", "business"],
            ["Discovering new knowledge", "science"]
        ]
    },

    {
        question: "Which team role suits you?",
        answers: [
            ["Technical developer", "technology"],
            ["Creative designer", "design"],
            ["Team leader", "business"],
            ["Research analyst", "science"]
        ]
    },

    {
        question: "What would you like to become?",
        answers: [
            ["Software or AI professional", "technology"],
            ["UI/UX or graphic designer", "design"],
            ["Entrepreneur or manager", "business"],
            ["Research or science professional", "science"]
        ]
    }

];

let currentQuestion = 0;

let userAnswers = Array(questions.length).fill(null);

let quizCompleted = false;


function displayQuestion() {

    if (quizCompleted) return;

    const question = questions[currentQuestion];

    document.getElementById("questionText").textContent =
        question.question;

    document.getElementById("questionCounter").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    const percentage =
        Math.round(((currentQuestion + 1) / questions.length) * 100);

    document.getElementById("quizPercentage").textContent =
        percentage + "%";

    document.getElementById("quizProgress").style.width =
        percentage + "%";

    const container = document.getElementById("answerOptions");

    container.replaceChildren();

    question.answers.forEach((answer, index) => {

        const option = document.createElement("div");

        option.className = "answer-option";

        option.textContent = answer[0];

        if (userAnswers[currentQuestion] === answer[1]) {
            option.classList.add("selected");
        }

        option.addEventListener("click", () => {

            userAnswers[currentQuestion] = answer[1];

            displayQuestion();

        });

        container.appendChild(option);

    });

    document.getElementById("previousQuestion").disabled =
        currentQuestion === 0;

    document.getElementById("nextQuestion").textContent =
        currentQuestion === questions.length - 1
            ? "View My Results"
            : "Next Question →";

}


document.getElementById("nextQuestion").addEventListener("click", () => {

    if (userAnswers[currentQuestion] === null) {
        alert("Please select an answer first!");
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        displayQuestion();

    } else {

        calculateCareerResult();

    }

});


document.getElementById("previousQuestion").addEventListener("click", () => {

    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }

});


function calculateCareerResult() {

    const scores = {
        technology: 0,
        design: 0,
        business: 0,
        science: 0
    };

    userAnswers.forEach(answer => {
        scores[answer]++;
    });

    const maxScore = Math.max(...Object.values(scores));

    const winners = Object.keys(scores).filter(
        key => scores[key] === maxScore
    );

    const descriptions = {
        technology: "You enjoy coding, logic and solving technical challenges.",
        design: "You enjoy creativity, visual thinking and user experiences.",
        business: "You enjoy leadership, planning and business activities.",
        science: "You enjoy scientific exploration and analytical thinking."
    };

    const careerExamples = {
        technology: "Web Developer, Software Developer, AI Developer, Data Analyst",
        design: "UI/UX Designer, Mobile App Designer",
        business: "Business Analyst, Digital Marketer",
        science: "Research Scientist, Data Analyst"
    };

    const result = {
        category: winners.join(", "),
        name: winners.length === 1
            ? winners[0].charAt(0).toUpperCase() + winners[0].slice(1)
            : "Multiple Career Interests",
        score: Math.round(maxScore / questions.length * 100),
        description: winners.map(w => descriptions[w]).join(" "),
        careers: winners.map(w => careerExamples[w]).join(" | ")
    };

    saveData("careerResult", result);

    quizCompleted = true;

    const resultBox = document.getElementById("quizResult");

    resultBox.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "🎉 Your Career Assessment Result";

    const category = document.createElement("p");
    category.textContent = "Strongest interest: " + result.name;

    const description = document.createElement("p");
    description.textContent = result.description;

    const careers = document.createElement("p");
    careers.textContent = "Career options: " + result.careers;

    const score = document.createElement("p");
    score.textContent =
        "Answer match: " + result.score + "%";

    const button = document.createElement("button");
    button.className = "btn btn-primary";
    button.textContent = "Analyze My Skills →";

    button.addEventListener("click", () => {

        const categoryMap = {
            technology: "web",
            design: "ui",
            business: "business",
            science: "research"
        };

        document.getElementById("dreamCareer").value =
            categoryMap[winners[0]];

        document.getElementById("analyzer").scrollIntoView({
            behavior: "smooth"
        });

    });

    resultBox.append(
        heading,
        category,
        description,
        careers,
        score,
        button
    );

    resultBox.hidden = false;

    document.getElementById("nextQuestion").hidden = true;
    document.getElementById("previousQuestion").hidden = true;

    updateDashboard();

}


function restartAssessment() {

    currentQuestion = 0;

    userAnswers = Array(questions.length).fill(null);

    quizCompleted = false;

    document.getElementById("quizResult").hidden = true;

    document.getElementById("nextQuestion").hidden = false;
    document.getElementById("previousQuestion").hidden = false;

    displayQuestion();

}


// ==================================================
// 9. SKILL ANALYZER
// ==================================================

const allSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "Java",
    "SQL",
    "Git",
    "Figma",
    "Communication",
    "Excel"
];

const skillContainer = document.getElementById("skillOptions");


function createSkillOptions() {

    skillContainer.replaceChildren();

    const selectedSkills = getData("mySkills", []);

    allSkills.forEach(skill => {

        const label = document.createElement("label");

        label.className = "skill-choice";

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.value = skill;
        checkbox.checked = selectedSkills.includes(skill);

        checkbox.addEventListener("change", saveSelectedSkills);

        const span = document.createElement("span");

        span.textContent = skill;

        label.append(checkbox, span);

        skillContainer.appendChild(label);

    });

}


function saveSelectedSkills() {

    const selected = Array.from(
        document.querySelectorAll("#skillOptions input:checked")
    ).map(input => input.value);

    saveData("mySkills", selected);

    updateDashboard();

}


document.getElementById("analyzeButton").addEventListener("click", () => {

    const careerId = document.getElementById("dreamCareer").value;

    if (!careerId) {
        alert("Please select your dream career.");
        return;
    }

    const career = careerDatabase[careerId];

    const selected = Array.from(
        document.querySelectorAll("#skillOptions input:checked")
    ).map(input => input.value);

    const matching = career.skills.filter(skill =>
        selected.includes(skill)
    );

    const missing = career.skills.filter(skill =>
        !selected.includes(skill)
    );

    const percentage = Math.round(
        matching.length / career.skills.length * 100
    );

    const result = document.getElementById("analysisResult");

    result.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = career.icon + " " + career.name + " Analysis";

    const score = document.createElement("h2");
    score.textContent = percentage + "% Skill Match";
    score.style.color = "#38bdf8";

    const matchText = document.createElement("p");
    matchText.textContent =
        "Skills you already know: " +
        (matching.join(", ") || "No matching skills selected.");

    const missingText = document.createElement("p");
    missingText.textContent =
        "Skills to develop: " +
        (missing.join(", ") || "All listed skills selected!");

    const progress = document.createElement("div");
    progress.className = "progress-track";

    const fill = document.createElement("div");
    fill.className = "progress-fill";
    fill.style.width = percentage + "%";

    progress.appendChild(fill);

    const note = document.createElement("p");
    note.textContent =
        "This is a learning guide based on your selected skills, not a professional qualification assessment.";

    const roadmapButton = document.createElement("button");
    roadmapButton.className = "btn btn-primary";
    roadmapButton.textContent = "Generate Learning Roadmap";

    roadmapButton.addEventListener("click", () => {

        buildRoadmap(careerId);

        document.getElementById("roadmap").scrollIntoView({
            behavior: "smooth"
        });

    });

    result.append(
        heading,
        score,
        progress,
        matchText,
        missingText,
        note,
        roadmapButton
    );

    result.hidden = false;

    saveData("mySkills", selected);

    updateDashboard();

});


// ==================================================
// 10. PERSONALIZED LEARNING ROADMAP
// ==================================================

let activeRoadmap = "web";


function buildRoadmap(careerId) {

    const career = careerDatabase[careerId];

    if (!career) return;

    activeRoadmap = careerId;

    saveData("activeRoadmap", careerId);

    document.getElementById("roadmapTitle").textContent =
        career.name + " Roadmap";

    document.getElementById("roadmapSubtitle").textContent =
        "Your step-by-step learning journey.";

    renderRoadmap();

}


function renderRoadmap() {

    const career = careerDatabase[activeRoadmap];

    const container = document.getElementById("roadmapSteps");

    const completed = getData("roadmapProgress", []);

    container.replaceChildren();

    career.roadmap.forEach((step, index) => {

        const row = document.createElement("div");

        row.className = "roadmap-step";

        const number = document.createElement("div");

        number.className = "step-icon";
        number.textContent = completed.includes(index) ? "✓" : index + 1;

        const content = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = step[0];

        const description = document.createElement("p");
        description.textContent = step[1];

        const label = document.createElement("label");

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "step-check";
        checkbox.checked = completed.includes(index);

        checkbox.addEventListener("change", () => {

            let current = getData("roadmapProgress", []);

            if (checkbox.checked) {
                current.push(index);
            } else {
                current = current.filter(item => item !== index);
            }

            saveData(
                "roadmapProgress",
                [...new Set(current)]
            );

            renderRoadmap();
            updateDashboard();

        });

        label.append(checkbox, document.createTextNode(" Mark completed"));

        content.append(title, description, label);

        row.append(number, content);

        container.appendChild(row);

    });

    updateRoadmapProgress();

}


function updateRoadmapProgress() {

    const completed = getData("roadmapProgress", []);

    const percentage = Math.round(
        completed.length / 5 * 100
    );

    document.getElementById("roadmapProgress").style.width =
        percentage + "%";

    document.getElementById("roadmapPercent").textContent =
        percentage + "%";

}


document.getElementById("resetRoadmap").addEventListener("click", () => {

    if (confirm("Are you sure you want to reset your roadmap progress?")) {

        saveData("roadmapProgress", []);

        renderRoadmap();

        updateDashboard();

    }

});


// ==================================================
// 11. RESUME BUILDER
// ==================================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


document.getElementById("generateResume").addEventListener("click", () => {

    const name = document.getElementById("resumeName").value.trim();
    const email = document.getElementById("resumeEmail").value.trim();
    const phone = document.getElementById("resumePhone").value.trim();
    const education = document.getElementById("resumeEducation").value.trim();
    const skills = document.getElementById("resumeSkills").value.trim();
    const projects = document.getElementById("resumeProjects").value.trim();
    const objective = document.getElementById("resumeObjective").value.trim();

    if (!name || !email || !education) {
        alert("Please enter your name, email and education.");
        return;
    }

    const output = document.getElementById("resumeOutput");

    output.innerHTML = `
        <h2>${escapeHTML(name)}</h2>

        <p>Email: ${escapeHTML(email)}</p>
        <p>Phone: ${escapeHTML(phone || "Not provided")}</p>

        <h3>Career Objective</h3>
        <p>${escapeHTML(objective || "Motivated student seeking opportunities to learn and develop professional skills.")}</p>

        <h3>Education</h3>
        <p>${escapeHTML(education)}</p>

        <h3>Technical Skills</h3>
        <p>${escapeHTML(skills || "Not provided")}</p>

        <h3>Projects</h3>
        <p>${escapeHTML(projects || "Not provided")}</p>

        <button class="btn btn-primary resume-print"
            onclick="window.print()">
            Print / Save as PDF
        </button>
    `;

    output.hidden = false;

    output.scrollIntoView({
        behavior: "smooth"
    });

});


// ==================================================
// 12. DARK AND LIGHT THEME
// ==================================================

const themeButton = document.getElementById("themeButton");

function setTheme(theme) {

    document.body.classList.toggle(
        "light-theme",
        theme === "light"
    );

    themeButton.textContent =
        theme === "light" ? "🌙" : "☀️";

    localStorage.setItem("careerTheme", theme);

}

themeButton.addEventListener("click", () => {

    const isLight =
        document.body.classList.contains("light-theme");

    setTheme(isLight ? "dark" : "light");

});


// ==================================================
// 13. MOBILE NAVIGATION
// ==================================================

const menuButton = document.getElementById("menuButton");

const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    menuButton.textContent =
        navLinks.classList.contains("show") ? "✕" : "☰";

});


navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuButton.textContent = "☰";

    });

});


// ==================================================
// 14. RESUME AUTO-FILL FROM PROFILE
// ==================================================

function fillResumeFromProfile() {

    const profile = getData("careerProfile", null);

    if (!profile) return;

    document.getElementById("resumeName").value =
        profile.name || "";

    document.getElementById("resumeEmail").value =
        profile.email || "";

    document.getElementById("resumeEducation").value =
        profile.education || "";

}


// ==================================================
// 15. INITIALIZE APPLICATION
// ==================================================

function initializeCareerPath() {

    const theme = localStorage.getItem("careerTheme") || "dark";

    setTheme(theme);

    loadProfile();

    fillResumeFromProfile();

    createSkillOptions();

    renderSavedCareers();

    updateSaveButtons();

    const savedRoadmap = getData("activeRoadmap", "web");

    activeRoadmap = careerDatabase[savedRoadmap]
        ? savedRoadmap
        : "web";

    renderRoadmap();

    displayQuestion();

    updateDashboard();

    console.log("CareerPath application initialized successfully!");

}

initializeCareerPath();
