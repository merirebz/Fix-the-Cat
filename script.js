const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const img = new Image();
img.src =  "https://en.bcdn.biz/Images/2014/2/20/2d572872-a8da-40b3-9dcc-378200fcaf71.jpg";

const SLICE_COUNT = 8;
let slices = [];
let selected = null;

img.onload = () => {
  canvas.width = img.width;
  canvas.height = img.height;

  const sliceWidth = img.width / SLICE_COUNT;

  for (let i = 0; i < SLICE_COUNT; i++) {
    slices.push({
      index: i, 
    });
  }

  shuffle(slices);
  draw();
};

function draw() {
  const sliceWidth = img.width / SLICE_COUNT;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  slices.forEach((slice, i) => {
    ctx.drawImage(
      img,
      slice.index * sliceWidth,
      0,
      sliceWidth,
      img.height,
      i * sliceWidth,
      0,
      sliceWidth,
      img.height
    );

    
    if (i === selected) {
      ctx.strokeStyle = "red";
      ctx.lineWidth = 4;
      ctx.strokeRect(i * sliceWidth, 0, sliceWidth, img.height);
    }
  });
}


function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}


canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const sliceWidth = img.width / SLICE_COUNT;

  const clickedIndex = Math.floor(x / sliceWidth);

  if (selected === null) {
    selected = clickedIndex;
  } else {
   
    [slices[selected], slices[clickedIndex]] =
      [slices[clickedIndex], slices[selected]];

    selected = null;
  }

  draw();
  checkWin();
});


function checkWin() {
  for (let i = 0; i < slices.length; i++) {
    if (slices[i].index !== i) return;
  }

  setTimeout(() => {
    alert(" You fixed the cat!");
  }, 100);
}