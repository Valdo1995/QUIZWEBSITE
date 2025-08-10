const questions = [
    {
        question: "Apa Kepanjangan dari HTML?",
        options: ["Hyper Text Markup Language", "Hyper Text Markup Link", "Hyper Text Markup Live", "Hyper Type Make Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Apa Kepanjangan Dari SQL",
        options: ["Structured Quick Language", "Structured Question Language", "Structured Query Language", "Structured Quick Link"],
        answer: "Structured Query Language"
    },
    {
        question: "Dibawah ini bahasa pemrograman apa yang sering dipakai oleh Backend",
        options: ["CSS", "HTML", "C++", "PHP", "C"],
        answer: "PHP"
    },
    {
        question: "Framework dari PHP Apa>",
        options: ["React", "Vue", "Laravel", "Angular", "Bootstrap"],
        answer: "Laravel"
    },
    {
        question: "T-SQL Biasanya digunakan di Database Apa?",
        options: ["Microsoft SQL Server", "Oracle", "MySQL", "MariaDB","PostgreSQL"],
        answer: "Microsoft SQL Server"
    },
    {
        question: "Bahasa Pemrograman Apa Yang Digunakan Membuat Website Dinamis?",
        options: ["Javascript", "C++", "Java", "Python", "Shell"],
        answer: "Javascript"
    },
    {
        question: "C++ Termasuk Bahasa Pemrograman Apa?",
        options: ["Object Oriented Programming", "Functional Programming", "Procedural Programming", "Declarative Programming"],
        answer: "Object Oriented Programming"
    },
    {
        question: "C++ Termasuk dalam tingkat bahasa pemrograman apa?",
        options: ["High Level", "Middle Level", "Low Level", "Machine Level"],
        answer: "Middle Level"
    },
    {
        question: "Apa itu API?",
        options: ["Application Programming Interface", "Application Programming Internet", "Application Programming Interchange", "Application Programming Integration"],
        answer: "Application Programming Interface"
    },
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");


function showQuestion() {
    let q = questions[currentQuestion];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";
    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => checkAnswer(option);
        optionsEl.appendChild(btn);
    });
}

function checkAnswer(selected) {
    let correct = questions[currentQuestion].answer;
    if(selected === correct) {
        score++;
    }
    currentQuestion++;
    if(currentQuestion < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    questionEl.innerHTML = "";
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";
    scoreEl.innerText = `Skor Anda: ${score} dari ${questions.length}`;
}

nextBtn.onclick = () => {
    showQuestion();
    nextBtn.style.display = "none";
};

showQuestion();

// FORM CONTACT 

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

if (nameInput.value.trim() === '') {
    nameError.textContent = "Enter Your Name Here";
    nameError.style.display = "block";
    let isValid = false;

} else {
    nameError.style.display = "none";
}

if (messageInput.value.trim() === '') {
    messageError.textContent = "Enter Your Message Here";
    messageError.style.display = "block";
    let isValid = false;
} else {
    messageError.style.display = "none";
}

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Email is required';
            emailError.style.display = 'block';
            isValid = false;
        } else if (!emailRegex.test(emailInput.value)) {
            emailError.textContent = 'Please enter a valid email';
            emailError.style.display = 'block';
            isValid = false;
        } else {
            emailError.style.display = 'none';
        }

        if (isValid) {
            alert("Terima Kasih Sudah Mengisi Formulir Tersebut");
        }
    });