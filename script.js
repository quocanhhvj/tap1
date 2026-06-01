const answers = {
q1:"B",
q2:"A",
q3:"B",
q4:"A",
q5:"A",
q6:"C",
q7:"D",
q8:"B",
q9:"C",
q10:"C",
q11:"C",
q12:"B",
q13:"D",
q14:"C",
q15:"B",
q16:"C",
q17:"B",
q18:"A",
q19:"B",
q20:"C"
};

const questionTitles = {
q1:"Mục đích phổ biến nhất của nhà đầu tư",
q2:"Điều nhà đầu tư mới thường bỏ qua",
q3:"Mục đích của thị trường chứng khoán",
q4:"Mục đích đầu tiên của TTCK",
q5:"Yếu tố tác động mạnh đến giá cổ phiếu",
q6:"Mua cổ phiếu trở thành gì",
q7:"Nhóm không được nhắc đến",
q8:"Khái niệm tự doanh",
q9:"Nhóm nên theo dõi",
q10:"Khái niệm cổ phiếu",
q11:"Khái niệm trái phiếu",
q12:"Chứng chỉ quỹ phù hợp ai",
q13:"Loại rủi ro cao nhất",
q14:"Số giai đoạn chu kỳ cổ phiếu",
q15:"Thứ tự chu kỳ cổ phiếu",
q16:"Đặc điểm tích lũy",
q17:"Đặc điểm phân phối",
q18:"Giai đoạn nên ưu tiên tham gia",
q19:"Câu vận dụng 1",
q20:"Câu vận dụng 2"
};

function submitQuiz(){

let score = 0;

let resultHTML = "";

for(let key in answers){

const selected = document.querySelector(
`input[name="${key}"]:checked`
);

if(selected){

if(selected.value === answers[key]){

score++;

resultHTML += `
<div class="correct">
✅ ${questionTitles[key]}
<br>
Đáp án của bạn: ${selected.value}
</div>
`;

}
else{

resultHTML += `
<div class="wrong">
❌ ${questionTitles[key]}
<br>
Bạn chọn: ${selected.value}
<br>
Đáp án đúng: ${answers[key]}
</div>
`;

}

}
else{

resultHTML += `
<div class="wrong">
⚠️ ${questionTitles[key]}
<br>
Bạn chưa trả lời
<br>
Đáp án đúng: ${answers[key]}
</div>
`;

}

}

let rank = "";

if(score <= 8){

rank = "🌱 F0 Mới Tham Gia";

}
else if(score <= 14){

rank = "📚 Có Nền Tảng Cơ Bản";

}
else if(score <= 18){

rank = "📈 Hiểu Khá Tốt Về Thị Trường";

}
else{

rank = "🏆 Nhà Đầu Tư Tiềm Năng";

}

const bestScore =
localStorage.getItem("bestScore") || 0;

if(score > bestScore){

localStorage.setItem(
"bestScore",
score
);

}

document.getElementById("scoreBox").innerHTML = `
<h2>Điểm của bạn: ${score}/20</h2>

<p>
Xếp loại:
<strong>${rank}</strong>
</p>

<p>
Điểm cao nhất:
<strong>
${localStorage.getItem("bestScore")}
</strong>
</p>
`;

document.getElementById("answerBox").innerHTML =
resultHTML;

document.getElementById("result")
.scrollIntoView({
behavior:"smooth"
});

}

/* Progress Bar */

window.addEventListener("change",()=>{

const total = 20;

let answered = 0;

for(let i=1;i<=20;i++){

const checked =
document.querySelector(
`input[name="q${i}"]:checked`
);

if(checked){

answered++;

}

}

const progress =
(document.getElementById("progress"));

if(progress){

progress.style.width =
(answered/total)*100 + "%";

}

});

/* Dark mode animation */

document.addEventListener(
"DOMContentLoaded",
()=>{

console.log(
"Góc Nhỏ Tài Chính Academy Loaded"
);

}
);