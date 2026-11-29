
// ボタンを取得
const button = document.getElementById("messageButton");

// メッセージを表示する場所を取得
const message = document.getElementById("message");

// ボタンをクリックしたときの処理
button.addEventListener("click", function() {

    message.textContent =
        "Welcome to my profile! Thank you for visiting.";

});

// 今日の日付を取得
const today = new Date();

// 日付を表示
document.getElementById("today").textContent =
    "TODAY : " + today.getFullYear() + "/" +
    (today.getMonth() + 1) + "/" +
    today.getDate();
