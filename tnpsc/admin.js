document
.getElementById(
"questionCount"
)
.innerHTML =
level1Questions.length;

let customQuestions =

JSON.parse(
localStorage.getItem(
"customQuestions"
)
) || [];

document
.getElementById(
"saveQuestion"
)
.onclick = ()=>{

const q = {

question:

questionInput.value,

options:[

option1.value,
option2.value,
option3.value,
option4.value

],

answer:

answerInput.value

};

customQuestions.push(q);

localStorage.setItem(

"customQuestions",

JSON.stringify(
customQuestions
)

);

alert(
"Question Added"
);

};

const list =
document.getElementById(
"questionList"
);

customQuestions.forEach(
(q,index)=>{

list.innerHTML +=

`
<div class="q-card">

<h3>
${index+1}.
${q.question}
</h3>

</div>
`;

});

function deleteQuestion(index){

customQuestions.splice(
index,
1
);

localStorage.setItem(

"customQuestions",

JSON.stringify(
customQuestions
)

);

location.reload();

}

function exportQuestions(){

const data =

JSON.stringify(
customQuestions,
null,
2
);

const blob =

new Blob(
[data],
{
type:
"application/json"
}
);

const link =
document.createElement(
"a"
);

link.href =
URL.createObjectURL(
blob
);

link.download =
"questions.json";

link.click();

}

localStorage.setItem(
"examResults",
JSON.stringify(
results
)
);

const results =

JSON.parse(
localStorage.getItem(
"examResults"
)
) || [];

const highest =

Math.max(
...results.map(
r=>r.score
)
);

const password =

prompt(
"Admin Password"
);

if(
password !==
"TNPSC2026"
){

document.body.innerHTML =
"Access Denied";

}