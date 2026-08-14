/* ==========================================
   ELEMENTS
========================================== */

const questionContainer =
document.getElementById(
"questionContainer"
);

const questionPalette =
document.getElementById(
"questionPalette"
);

const omrContainer =
document.getElementById(
"omrContainer"
);

const progressFill =
document.getElementById(
"progressFill"
);

const progressCount =
document.getElementById(
"progressCount"
);

const timer =
document.getElementById(
"timer"
);

const instructionModal =
document.getElementById(
"instructionModal"
);

const startExamBtn =
document.getElementById(
"startExamBtn"
);

const submitBtn =
document.getElementById(
"submitBtn"
);

/* ==========================================
   LOAD QUESTIONS
========================================== */

const examQuestions2 = [

    ...level1Questions2

];

/* ==========================================
   START EXAM
========================================== */

startExamBtn.onclick = ()=>{

    instructionModal.style.display =
    "none";

    startTimer();

};

/* ==========================================
   RENDER QUESTIONS
========================================== */

function loadQuestions2(){

    questionContainer.innerHTML =
    "";

    examQuestions2.forEach(
    (q,index)=>{

        const div =
        document.createElement(
        "div"
        );

        div.className =
        "question-box";

        div.id =
        `question-${index}`;

        let imageHTML = "";

        if(q.imageQuestion){

            imageHTML = `

            <img
            src="${q.imageQuestion}"
            class="question-image"

            onerror="
            this.style.border='3px solid red'
            "

            >

            `;
        }

        div.innerHTML = `

        <h3>

        ${index+1}.
        ${q.question}

        </h3>

        ${imageHTML}

        <div class="options-wrapper">

        ${q.options.map(

        option => `

        <div
        class="option-card">

        ${option}

        </div>

        `

        ).join("")}

        </div>

        `;

        questionContainer
        .appendChild(div);

    });

}

loadQuestions2();

/* ==========================================
   QUESTION PALETTE
========================================== */

function loadPalette(){

    questionPalette.innerHTML =
    "";

    examQuestions2.forEach(
    (q,index)=>{

        const btn =
        document.createElement(
        "button"
        );

        btn.className =
        "palette-btn";

        btn.innerText =
        index + 1;

        btn.onclick = ()=>{

            document
            .getElementById(
            `question-${index}`
            )
            .scrollIntoView({

                behavior:"smooth",

                block:"start"

            });

        };

        questionPalette
        .appendChild(btn);

    });

}

loadPalette();

/* ==========================================
   LOAD OMR
========================================== */

function loadOMR(){

    omrContainer.innerHTML =
    "";

    examQuestions2.forEach(
    (q,index)=>{

        const row =
        document.createElement(
        "div"
        );

        row.className =
        "omr-row";

        row.innerHTML = `

        <div class="q-number">

        Q${index+1}

        </div>

        <div class="omr-options">

            <input
            type="radio"
            name="omr${index}"
            id="q${index}A">

            <label
            class="bubble"
            for="q${index}A">

            A

            </label>

            <input
            type="radio"
            name="omr${index}"
            id="q${index}B">

            <label
            class="bubble"
            for="q${index}B">

            B

            </label>

            <input
            type="radio"
            name="omr${index}"
            id="q${index}C">

            <label
            class="bubble"
            for="q${index}C">

            C

            </label>

            <input
            type="radio"
            name="omr${index}"
            id="q${index}D">

            <label
            class="bubble"
            for="q${index}D">

            D

            </label>

        </div>

        `;

        omrContainer
        .appendChild(row);

    });

}

loadOMR();
/* ==========================================
   OPTION EVENTS
========================================== */

function attachQuestionEvents(){

    const allQuestions2 =
    document.querySelectorAll(
    ".question-box"
    );

    allQuestions2.forEach(
    (question,index)=>{

        const options =
        question.querySelectorAll(
        ".option-card"
        );

        options.forEach(
        option=>{

            option.addEventListener(
            "click",

            ()=>{

                options.forEach(
                o=>o.classList.remove(
                "selected"
                )
                );

                option.classList.add(
                "selected"
                );

                const optionIndex =
                [...options]
                .indexOf(option);

                const letters =
                ["A","B","C","D"];

                const radio =
                document.getElementById(

                `q${index}${letters[optionIndex]}`

                );

                if(radio){

                    radio.checked = true;

                }

                updatePalette(
                index
                );

                updateProgress();

                saveAnswers();

            }

            );

        });

    });

}

attachQuestionEvents();

/* ==========================================
   OMR EVENTS
========================================== */

function attachOMREvents(){

    const omrRows =
    document.querySelectorAll(
    ".omr-row"
    );

    omrRows.forEach(
    (row,index)=>{

        const radios =
        row.querySelectorAll(
        "input"
        );

        radios.forEach(
        (radio,optionIndex)=>{

            radio.addEventListener(
            "change",

            ()=>{

                const question =
                document.querySelectorAll(
                ".question-box"
                )[index];

                const options =
                question.querySelectorAll(
                ".option-card"
                );

                options.forEach(
                o=>o.classList.remove(
                "selected"
                )
                );

                options[
                optionIndex
                ].classList.add(
                "selected"
                );

                updatePalette(
                index
                );

                updateProgress();

                saveAnswers();

            }

            );

        });

    });

}

attachOMREvents();

/* ==========================================
   UPDATE PALETTE
========================================== */

function updatePalette(index){

    const buttons =
    document.querySelectorAll(
    ".palette-btn"
    );

    buttons[index]
    .classList.add(
    "answered"
    );

}

/* ==========================================
   UPDATE PROGRESS
========================================== */

function updateProgress(){

    const answered =

    document.querySelectorAll(
    ".option-card.selected"
    ).length;

    const total =
    examQuestions2.length;

    const percent =

    Math.floor(

    answered /
    total *
    100

    );

    progressFill.style.width =

    percent + "%";

    progressCount.innerText =

    percent + "%";

}

/* ==========================================
   SAVE ANSWERS
========================================== */

function saveAnswers(){

    const answers = {};

    document
    .querySelectorAll(
    ".question-box"
    )
    .forEach(
    (question,index)=>{

        const selected =

        question.querySelector(
        ".option-card.selected"
        );

        if(selected){

            answers[
            `q${index}`
            ] =

            selected.innerText;

        }

    });

    localStorage.setItem(

    "savedAnswers2",

    JSON.stringify(
    answers
    )

    );

}

/* ==========================================
   RESTORE ANSWERS
========================================== */

function restoreAnswers(){

    const saved =

    JSON.parse(

    localStorage.getItem(
    "savedAnswers2"
    )

    );

    if(!saved) return;

    document
    .querySelectorAll(
    ".question-box"
    )
    .forEach(
    (question,index)=>{

        const value =
        saved[`q${index}`];

        if(!value) return;

        const options =
        question.querySelectorAll(
        ".option-card"
        );

        options.forEach(
        (option,optIndex)=>{

            if(
            option.innerText ===
            value
            ){

                option.classList.add(
                "selected"
                );

                const letters =
                ["A","B","C","D"];

                const radio =
                document.getElementById(

                `q${index}${letters[optIndex]}`

                );

                if(radio){

                    radio.checked =
                    true;

                }

                updatePalette(
                index
                );

            }

        });

    });

    updateProgress();

}

restoreAnswers();
/* ==========================================
   EXAM TIMER
========================================== */

let totalSeconds =

3 * 60 * 60;

function startTimer(){

    const interval =

    setInterval(()=>{

        totalSeconds--;

        const hours =

        Math.floor(
        totalSeconds / 3600
        );

        const minutes =

        Math.floor(
        (totalSeconds % 3600)
        / 60
        );

        const seconds =

        totalSeconds % 60;

        timer.innerText =

        `${String(hours).padStart(2,"0")}:` +

        `${String(minutes).padStart(2,"0")}:` +

        `${String(seconds).padStart(2,"0")}`;

        if(totalSeconds <= 0){

            clearInterval(
            interval
            );

            submitExam();

        }

    },1000);

}

/* ==========================================
   SUBMIT BUTTON
========================================== */

submitBtn.addEventListener(
"click",

()=>{

    const ok = confirm(

    "Are you sure want to submit exam?"

    );

    if(ok){

        submitExam();

    }

});
    
/* ==========================================
   SUBMIT EXAM
========================================== */

function submitExam(){

    let correct = 0;

    let wrong = 0;

    let notAnswered = 0;

    examQuestions2.forEach(
    (q,index)=>{

        const question =

        document.querySelectorAll(
        ".question-box"
        )[index];

        const selected =

        question.querySelector(
        ".option-card.selected"
        );

        if(!selected){

            notAnswered++;

            return;
        }

        const userAnswer =

        selected.innerText.trim();

        const correctAnswer =

        q.answer.trim();

        if(
        userAnswer ===
        correctAnswer
        ){

            correct++;

        }

        else{

            wrong++;

        }

    });

    const score =

    correct -
    (wrong * 0.5) -
    (notAnswered * 2);

    const accuracy =

    ((correct /
    examQuestions2.length)
    *100)
    .toFixed(2);

    showResult(

    score,
    correct,
    wrong,
    notAnswered,
    accuracy

    );

}

/* ==========================================
   SHOW RESULT
========================================== */

function showResult(

score,
correct,
wrong,
notAnswered,
accuracy

){

    const resultModal =

    document.getElementById(
    "resultModal"
    );

    const scoreText =
    document.getElementById(
    "scoreText"
    );

    const correctText =
    document.getElementById(
    "correctText"
    );

    const wrongText =
    document.getElementById(
    "wrongText"
    );

    const notAttendText =
    document.getElementById(
    "notAttendText"
    );

    const accuracyText =
    document.getElementById(
    "accuracyText"
    );

    const statusText =
    document.getElementById(
    "statusText"
    );

    scoreText.innerHTML =

    `🏆 Score : ${score}`;

    correctText.innerHTML =

    `✅ Correct : ${correct}`;

    wrongText.innerHTML =

    `❌ Wrong : ${wrong}`;

    notAttendText.innerHTML =

    `⚪ Not Answered : ${notAnswered}`;

    accuracyText.innerHTML =

    `📊 Accuracy : ${accuracy}%`;

    if(score >= 80){

        statusText.innerHTML =

        "🎉 PASS";

        statusText.style.color =

        "#00ff88";

        unlockNextLevel();

    }

    else{

        statusText.innerHTML =

        "❌ FAIL";

        statusText.style.color =

        "red";

    }

    resultModal.style.display =

    "flex";

}

/* ==========================================
   CLOSE RESULT
========================================== */

document
.getElementById(
"closeResult"
)
.onclick = ()=>{

    document
    .getElementById(
    "resultModal"
    )
    .style.display =

    "none";

};

/* ==========================================
   RESTART EXAM
========================================== */

document
.getElementById(
"restartExam"
)
.onclick = ()=>{

    localStorage.removeItem(
    "savedAnswers2"
    );

    location.reload();

};

/* ==========================================
   LEVEL UNLOCK
========================================== */

function unlockNextLevel(){

    const unlockModal =

    document.getElementById(
    "unlockModal"
    );

    const unlockText =

    document.getElementById(
    "unlockText"
    );

    const currentLevel =

    Number(

    localStorage.getItem(
    "level"
    ) || 1

    );

    const nextLevel =

    currentLevel + 1;

    localStorage.setItem(

    "level",

    nextLevel

    );

    unlockText.innerHTML =

    `Level ${nextLevel}
    Unlocked Successfully`;

    unlockModal.style.display =

    "flex";

}

/* ==========================================
   NEXT LEVEL BUTTON
========================================== */

const nextLevelBtn =

document.getElementById(
"nextLevelBtn"
);

if(nextLevelBtn){

    nextLevelBtn.onclick = ()=>{

        location.reload();

    };

}

/* ==========================================
   IMAGE CHECK
========================================== */

console.log(

"Questions2 Loaded :",

examQuestions2.length

);

console.log(

"Image Questions2 :",

examQuestions2.filter(
q=>q.imageQuestion
)

);

/* ==========================================
   INITIALIZE
========================================== */

updateProgress();

restoreAnswers();

console.log(
"Ezhuthukol BrainLab LOADED"
);

