const vocab=[
 {ko:"안녕하세요",pron:"[안녕하세요]",zh:"你好",ex:"안녕하세요? 저는 학생이에요.",exzh:"你好，我是学生。"},
 {ko:"감사합니다",pron:"[감사함니다]",zh:"谢谢",ex:"도와주셔서 감사합니다.",exzh:"谢谢你的帮助。"},
 {ko:"학교",pron:"[학꾜]",zh:"学校",ex:"저는 학교에 가요.",exzh:"我去学校。"},
 {ko:"친구",pron:"[친구]",zh:"朋友",ex:"친구를 만나요.",exzh:"我见朋友。"},
 {ko:"공부하다",pron:"[공부하다]",zh:"学习",ex:"한국어를 공부해요.",exzh:"我学习韩语。"}
];
let current=0, minutes=Number(localStorage.getItem("sk_minutes")||0), mistakes=JSON.parse(localStorage.getItem("sk_mistakes")||"[]");
const $=id=>document.getElementById(id);
function renderWord(){let w=vocab[current];$("wordCount").textContent=`${current+1} / ${vocab.length}`;$("koreanWord").textContent=w.ko;$("pronunciation").textContent=w.pron;$("meaning").textContent=w.zh;$("example").innerHTML=`${w.ex}<br><small>${w.exzh}</small>`;$("dots").innerHTML=vocab.map((_,i)=>`<i class="${i===current?'on':''}"></i>`).join("")}
function renderProgress(){$("progressLabel").textContent=`${minutes} / 15 分钟`;$("progressBar").style.width=Math.min(100,minutes/15*100)+"%";$("progressHint").textContent=minutes>=15?"今日目标完成，太棒了！🍓":minutes?`还差 ${15-minutes} 分钟完成目标`:"今天还没开始，加油！";localStorage.setItem("sk_minutes",minutes)}
function renderMistakes(){$("mistakeCount").textContent=mistakes.length;$("mistakeList").innerHTML=mistakes.length?mistakes.map(x=>`<div>• ${x}</div>`).join(""):"目前没有错题，继续保持！🌷";localStorage.setItem("sk_mistakes",JSON.stringify(mistakes))}
function showTab(tab){document.querySelectorAll(".study-panel").forEach(x=>x.classList.toggle("hidden",x.id!==tab));document.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("selected",x.dataset.tab===tab));document.querySelectorAll(".task").forEach(x=>x.classList.toggle("active",x.dataset.tab===tab))}
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
$("flip").onclick=()=>{current=(current+1)%vocab.length;renderWord();minutes=Math.min(15,minutes+1);renderProgress()};
$("speak").onclick=()=>{if(!("speechSynthesis"in window)){alert("当前浏览器暂不支持语音朗读");return}let u=new SpeechSynthesisUtterance(vocab[current].ko);u.lang="ko-KR";speechSynthesis.speak(u)};
$("addMinute").onclick=()=>{minutes=Math.min(15,minutes+1);renderProgress()};
$("grammarDone").onclick=()=>{minutes=Math.min(15,minutes+4);renderProgress();alert("语法学习已完成！继续加油 🍓")};
$("answers").addEventListener("click",e=>{let b=e.target.closest("button[data-answer]");if(!b)return;document.querySelectorAll("#answers button").forEach(x=>x.disabled=true);if(b.dataset.answer==="B"){b.classList.add("correct");$("quizFeedback").textContent="回答正确！학교 = 学校。🎉"}else{b.classList.add("wrong");document.querySelector('#answers button[data-answer="B"]').classList.add("correct");$("quizFeedback").textContent="再记一下：학교 是“学校”。已加入复习本。";mistakes.push("학교 = 学校");renderMistakes()}minutes=Math.min(15,minutes+2);renderProgress()});
$("nextQuestion").onclick=()=>{document.querySelectorAll("#answers button").forEach(x=>{x.disabled=false;x.classList.remove("correct","wrong")});$("quizFeedback").textContent="选一个答案试试看吧！";};
renderWord();renderProgress();renderMistakes();showTab("words");
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));