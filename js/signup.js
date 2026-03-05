// 비밀번호 토글 기능
function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// 약관 전체 선택 기능
const agreeAll = document.getElementById("agreeAll");
const agreeBoxes = document.querySelectorAll(".agree");

agreeAll.addEventListener("change", () => {
  agreeBoxes.forEach(box => box.checked = agreeAll.checked);
});

agreeBoxes.forEach(box => {
  box.addEventListener("change", () => {
    agreeAll.checked = [...agreeBoxes].every(b => b.checked);
  });
});
