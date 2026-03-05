// 비밀번호 토글 기능
function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// 로그인 폼 제출 이벤트
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("로그인 시도 중...");
  // 실제 로그인 로직은 서버와 연결 필요
});
