let red = 20;
let inupt = document.querySelector("#in");
let h1 = document.querySelector("h1");
let h2 = document.querySelector("h2");
let button = document.querySelector(".hello");
let butto = document.querySelector(".helo");
function hello() {
  let randomNum = Math.floor(Math.random() * red) + 1;
  console.log(randomNum);
  if (parseInt(inupt.value) === Math.floor(Math.random() * red) + 1) {
    inupt.classList.add("hide");
    h1.classList.add("hide");
    h2.classList.add("hid");
    button.classList.add("hide");
    butto.classList.add("hid");
    console.log("hello");
  } else {
    alert("wrong");
  }

  inupt.value = "";
}
inupt.addEventListener("keydown", (e) => {
  if (e.code === "Enter") {
    let randomNum = Math.floor(Math.random() * red) + 1;
    console.log(randomNum);

    if (parseInt(inupt.value) === Math.floor(Math.random() * red) + 1) {
      inupt.classList.add("hide");
      h1.classList.add("hide");
      h2.classList.add("hid");
      button.classList.add("hide");
      butto.classList.add("hid");

      console.log("hello");
    } else {
      alert("wrong");
    }

    inupt.value = "";
  }
  
});

