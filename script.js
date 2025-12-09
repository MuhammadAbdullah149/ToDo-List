//container
const container = document.querySelector(".container");
//loading
const loading = document.querySelector(".loading-container");
//nav
const navbar = document.querySelector(".nav");
//searchbtn
const searchbtn = document.querySelector(".searchbtn");
//search
const search = document.querySelector(".search");
//home cont
const mainhome = document.querySelector(".home");
//add main btn on home
const addbtn = document.querySelector(".add");
//theme btn
const theme = document.querySelector(".theme");
//add cont
const mainaddcont = document.querySelector(".addcontainer");
//close btn
const close = document.querySelector(".cancelbtn");
//add btn
const add = document.querySelector(".addbtn");
// title input
const title = document.querySelector(".titleinput");
// task input
const task = document.querySelector(".taskinput");

//setion storage________(theme)_______________________________________________________

//set item
function setSetionTheme(themesaved) {
  sessionStorage.setItem("theme", JSON.stringify(themesaved));
  // sessionStorage.clear()
}
//get item
function getSetionTheme() {
  const getstoredTheme = JSON.parse(sessionStorage.getItem("theme"));

  const one = `"${getstoredTheme[0]}"`;
  const two = `"${getstoredTheme[1]}"`;
  const three = `"${getstoredTheme[2]}"`;
  const four = `"${getstoredTheme[3]}"`;
  const five = `"${getstoredTheme[4]}"`;

  savedtheme(one, two, three, four, five);
}
// ________________________(list items)_______________________________________________

//set item
function setSetionli() {
  todotitle = [];
  document.querySelectorAll("h3").forEach((title) => {
    todotitle.push(title.textContent);
  });
  todotask = [];
  document.querySelectorAll("p").forEach((task) => {
    todotask.push(task.textContent);
  });

  localStorage.setItem("title", JSON.stringify(todotitle));
  localStorage.setItem("task", JSON.stringify(todotask));

  //   localStorage.clear()
}
//get item
function getSetionLi() {
  const titles = JSON.parse(localStorage.getItem("title")) || [];
  const tasks = JSON.parse(localStorage.getItem("task")) || [];

  for (let i = 0; i < titles.length; i++) {
    creatLi(titles[i], tasks[i]);
  }
}

// ___________________________________________________________________________________

theme.addEventListener("click", changetheme);
addbtn.addEventListener("click", addbtnfn);
close.addEventListener("click", closefn);
add.addEventListener("click", creatLifn);
search.addEventListener("input", searchli);
searchbtn.addEventListener("click", searchli);

// ___________________________________________________________________________________

setTimeout(() => {
  loading.style.display = "none";
}, 5000);

function savedtheme(one, two, three, four, five) {
  theme.className = `${JSON.parse(one)}`;
  container.className = `${JSON.parse(two)}`;
  navbar.className = `${JSON.parse(three)}`;
  mainhome.className = `${JSON.parse(four)}`;
  mainaddcont.className = `${JSON.parse(five)}`;
}
function changetheme() {
  theme.classList.toggle("light");
  container.classList.toggle("contlight");
  navbar.classList.toggle("bglight");
  mainhome.classList.toggle("bglight");
  mainaddcont.classList.toggle("bglight");

  const themesaved = [];
  themesaved.push(theme.className);
  themesaved.push(container.className);
  themesaved.push(navbar.className);
  themesaved.push(mainhome.className);
  themesaved.push(mainaddcont.className);

  setSetionTheme(themesaved);
}

//----------------------------------------------
function addbtnfn() {
  mainaddcont.style.display = "flex";
}
function closefn() {
  mainaddcont.style.display = "none";
}
//----------------------------------------------

function creatLifn() {
  const titleinputtxt = title.value;
  const taskinputtxt = task.value;
  if(taskinputtxt!="" && titleinputtxt!=""){
    creatLi(titleinputtxt, taskinputtxt);
    setSetionli();
  }
  title.value = "";
  task.value = "";
  mainaddcont.style.display = "none";
}
function creatLi(titleinput, taskinput) {
  const li = document.createElement("li");
  const color = [
    "#c897ff8e",
    "#fff5978e",
    "#5df3698e",
    "#514fdf8e",
    "#f35d6a8e",
  ];

  const randomcolorIndex = Math.floor(Math.random() * 5);
  li.style.backgroundColor = color[randomcolorIndex];
  li.classList.add("task");
  li.innerHTML = `
   <h3>${titleinput}</h3> 
   <div class="border"></div>
   <p>${taskinput}</p>
   <div class="btn-box">
    <button class="btn check"><img src="img/check.svg" alt="check"></button>
    <button class="btn edit"><img src="img/edit.svg" alt="edit"></button>
    <button class="btn del"><img src="img/del.svg" alt="delete" ></button>
   </div>
   `;
  mainhome.appendChild(li);

  const checkBtn = li.querySelector(".check");
  checkBtn.addEventListener("click", () => {
    li.classList.toggle("done");
    setSetionli();
  });

  //.......................................................................
  //edit button ...........................................................
  const editContainer = document.querySelector(".edit-container");
  const editButton = document.querySelector(".edit-button");
  const editBtn = li.querySelector(".edit");
  const closeedit = document.querySelector(".close-edit");

  // open
  editBtn.addEventListener("click", () => {
    editContainer.style.display = "flex";
    edit();
  });

  //edit
  function edit() {
    editButton.addEventListener("click", () => {
      const texttitle = document.getElementById("newtitle");
      const texttask = document.getElementById("newtask");
      if (texttitle.value !== null && texttitle.value.trim() !== "") {
        li.querySelector("h3").textContent = texttitle.value;
        setSetionli();
      }
      if (texttask.value !== null && texttask.value.trim() !== "") {
        li.querySelector("p").textContent = texttask.value;
        setSetionli();
      }
      editContainer.style.display = "none";
    });
  }

  // close
  closeedit.addEventListener("click", () => {
    editContainer.style.display = "none";
  });

  //.......................................................................
  //delete button .........................................................

  const delContainer = document.querySelector(".del-container");
  const delButton = document.querySelector(".del-button");
  const closedel = document.querySelector(".close-del");
  const delBtn = li.querySelector(".del");

  // open
  delBtn.addEventListener("click", () => {
    delContainer.style.display = "flex";
    del();
  });

  //delete
  function del() {
    delButton.addEventListener("click", () => {
      li.remove();
      setSetionli();
      delContainer.style.display = "none";
    });
  }

  // close
  closedel.addEventListener("click", () => {
    delContainer.style.display = "none";
    console.log("hi");
  });
}
// ---------------------------------------------
function searchli() {
  // search.value
  const headingsearch = document.querySelectorAll("h3");
  const li = document.querySelectorAll("li");

  const searchinp = `${search.value.trim().toLowerCase()}`;

  for (let index = 0; index < headingsearch.length; index++) {
    const searchedtxt = headingsearch[index].innerHTML.toLowerCase();
    if (searchedtxt.includes(searchinp)) {
      li[index].style.display = "flex";
    } else {
      li[index].style.display = "none";
    }
  }
}

getSetionLi();
getSetionTheme();
