const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');
function addTask () {
    if (inputBox.value === '') {
        alert("စာအရင် ရေးပါ!"); 
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;

        listContainer.appendChild(li);

        // ဖျက်ဖို့ အတွက် ' x ' ခလုပ် ထည့်မယ်။
        let span = document.createElement("span");

        span.innerHTML = "/u00d7";
         li.appendChild(span);
    }
    inputBox.value = "";

    // ရေးပြီးရင် input box ရှင်း ထုတ်ပစ်မယ်။
}

// task ကို နှိပ်ရင် ပြီးကြောင်း ခြစ်တာ သို့မဟုတ် ဖျက်တာ လုပ်ဖို့။

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
    } else if (e.target.tagName === SPAN) {
        e.target.parentElement.remove();
    }
    }, false);