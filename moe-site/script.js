function openLightbox() {
  document.getElementById("lightbox").classList.add("active");
}
function closeLightbox() {
  lightbox.classList.remove("active");
}

function openLightbox2() {
  document.getElementById("lightbox2").classList.add("active");
}
function closeLightbox2() {
  document.getElementById("lightbox2").classList.remove("active");
}

document.getElementById("contact-form").addEventListener("submit", function (event) {
  // 入力値を取得
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // エラー要素
  const errorName = document.getElementById("error-name");
  const errorEmail = document.getElementById("error-email");
  const errorMessage = document.getElementById("error-message");

  // フォーム送信を止めるためのフラグ
  let hasError = false;

  // 名前チェック
  if (name === "") {
    errorName.textContent = "お名前を入力してください";
    errorName.style.display = "block";
    hasError = true;
  } else {
    errorName.style.display = "none";
  }

  // メールチェック
  if (email === "") {
    errorEmail.textContent = "メールアドレスを入力してください";
    errorEmail.style.display = "block";
    hasError = true;
  } else {
    errorEmail.style.display = "none";
  }

  // メッセージチェック
  if (message === "") {
    errorMessage.textContent = "メッセージを入力してください";
    errorMessage.style.display = "block";
    hasError = true;
  } else {
    errorMessage.style.display = "none";
  }

  // エラーがある場合はフォーム送信をキャンセル
  if (hasError) {
    event.preventDefault();
  }
});