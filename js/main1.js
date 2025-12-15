document.addEventListener("DOMContentLoaded", () => {

  let button = document.getElementById("button");
  let ism = document.getElementById("inp-aaa");
  let parol = document.getElementById("inp-bbb");

  button.addEventListener("click", function () {
    if (ism.value === "yorqinbek" && parol.value === "zo'r") {
      location.href = "./ichki.html";
    } else {
      alert("Ism yoki parol noto'g'ri. Iltimos, qayta urinib ko'ring.");
      ism.value = "";
      parol.value = "";
    }
  });

});

// location.href = "./ichki.html"; 