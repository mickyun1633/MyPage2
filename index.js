// index 페이지에서 특별한 로직은 필요 없지만,
// 추후 로그인 상태에 따라 버튼을 다르게 표시할 수 있습니다.

const username = localStorage.getItem("username");
if (username) {
  document.querySelector("section").innerHTML = `
    <h2>${username}님, 환영합니다!</h2>
    <p>바로 메인 페이지로 이동할 수 있습니다.</p>
    <button onclick="location.href='main.html'">메인으로 이동</button>
    <button onclick="location.href='login.html'">로그아웃</button>
  `;
}
