const header = document.getElementById("header");
const username = localStorage.getItem("username");

// 헤더 렌더링 함수
function renderHeader() {
  const currentUser = localStorage.getItem("username");
  if (currentUser) {
    header.innerHTML = `
      <span>${currentUser}님 환영합니다</span>
      <button id="logoutBtn">로그아웃</button>
    `;
    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.removeItem("username");
      renderHeader(); // 헤더만 다시 렌더링
    });
  } else {
    header.innerHTML = `
      <button onclick="location.href='login.html'">로그인</button>
      <button onclick="location.href='signup.html'">회원가입</button>
    `;
  }
}

// 초기 렌더링
renderHeader();
