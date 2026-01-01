const message = `Dengan tulus aku tulis ini buat kamu, atas dasar kesalahan yang udah aca buat.\n\nI just want you to know, I still feel guilty about the mistakes I made..\n\nMaaf atas kesalahan yang ku perbuat, Maaf peran aku sebagai cowo masih kurang dari segala hal.. \n\nAku bakal terus berusaha buat jadi yang terbaik untuk kamu, dan buat kamu merasa disayangi punya aku..\n\nAku bersyukur serta beruntung punya kamu, makasi udah mau terus bersama aku. lovee u so muchh`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
