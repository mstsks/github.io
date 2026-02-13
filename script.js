const images = [
  "https://i.pinimg.com/736x/c9/d0/26/c9d02638aac4f13aa630db43ea9b5422.jpg?auto=compress&cs=tinysrgb&w=600", //รถ
  "https://i.pinimg.com/1200x/7f/54/99/7f54998afaf7dc16070795070363bdfc.jpg?auto=compress&cs=tinysrgb&w=600", //บ้าน
 
"https://i.pinimg.com/1200x/4d/58/91/4d5891a4c9a25059d2a4740b8c2f3513.jpg? v=1683103483&width=1445", // นาฬิกาใหม่
  "https://i.pinimg.com/1200x/5f/3c/3e/5f3c3ebbb54524fb6f5730e9f5f72684.jpg?auto=compress&cs=tinysrgb&w=600" //กาแฟ
];

const forcedImage = images[3];
const otherImages = images.slice(0, 3);
const titleText = document.getElementById("titleText");
const subText = document.getElementById("subText");

let opened = false;
let clickedIndex = null;
let finalArrangement = [];

const cards = document.querySelectorAll(".card");
const revealBtn = document.getElementById("revealBtn");
const resetBtn = document.getElementById("resetBtn");

// preload รูป
images.forEach(src => {
  const img = new Image();
  img.src = src;
});

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// กดการ์ด
cards.forEach(card => {

  card.addEventListener("click", () => {

    if (opened) return;

    opened = true;
    clickedIndex = parseInt(card.dataset.index);

    finalArrangement = new Array(4);
    finalArrangement[clickedIndex] = forcedImage;

    const shuffledOthers = shuffle([...otherImages]);

    let j = 0;
    for (let i = 0; i < 4; i++) {
      if (i !== clickedIndex) {
        finalArrangement[i] = shuffledOthers[j];
        j++;
      }
    }

    card.querySelector("img").src = forcedImage;
    card.classList.add("open");
    card.classList.add("highlight");

    fireConfetti();
    
    titleText.innerText = "🎉 รอรับได้เลย เย่ะ 🎉";
    subText.innerText = "";
    titleText.classList.add("win");

    revealBtn.style.display = "inline-block";
  });

});

// เปิดทุกป้าย
revealBtn.addEventListener("click", () => {

  cards.forEach((card, index) => {

    if (index !== clickedIndex) {

      card.querySelector("img").src = finalArrangement[index];

      setTimeout(() => {
        card.classList.add("open");
      }, 250 * index);

    }

  });

  revealBtn.style.display = "none";
  resetBtn.style.display = "inline-block";
});

// รีเซ็ตเกม
resetBtn.addEventListener("click", () => {

  opened = false;
  clickedIndex = null;
  finalArrangement = [];

  cards.forEach(card => {
    card.classList.remove("open");
    card.classList.remove("highlight");
    card.querySelector("img").src = "";
  });

  revealBtn.style.display = "none";
  resetBtn.style.display = "none";
  
  titleText.innerHTML = `
Happy Valentine's Day<br>
ลองอีกรอบนะ 💖
`;

subText.innerText = "เลือกได้ 1 ป้าย";


  titleText.classList.remove("win");

});

function fireConfetti() {
  const duration = 2000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 70,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 6,
      angle: 120,
      spread: 70,
      origin: { x: 1 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}