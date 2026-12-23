import { showProgramCard } from "./utils.js";

const programList = document.querySelector("#programList");
const searchInput = document.querySelector("#searchInput");
const levelFilter = document.querySelector("#levelFilter");
const goalFilter = document.querySelector("#goalFilter");
const programCount = document.querySelector("#programCount");
const programMessage = document.querySelector("#programMessage");

let programs = [];

async function loadPrograms() {
  try {
    const response = await fetch("data/programs.json");
    if (!response.ok) {
      throw new Error("JSON ფაილის ჩატვირთვა ვერ მოხერხდა.");
    }
    programs = await response.json();
    showPrograms(programs);
  } catch (error) {
    programMessage.textContent = "მონაცემების ჩატვირთვისას მოხდა შეცდომა. გაუშვი პროექტი Live Server-ით.";
    console.log(error);
  }
}

function showPrograms(list) {
  programList.innerHTML = "";
  programCount.textContent = "ნაპოვნია პროგრამა: " + list.length;

  if (list.length === 0) {
    programMessage.textContent = "შესაბამისი პროგრამა ვერ მოიძებნა.";
    return;
  }

  programMessage.textContent = "";
  list.forEach(program => {
    showProgramCard(program, programList);
  });
}

function filterPrograms() {
  const searchText = searchInput.value.toLowerCase();
  const selectedLevel = levelFilter.value;
  const selectedGoal = goalFilter.value;

  const filteredPrograms = programs.filter(program => {
    const matchesName = program.name.toLowerCase().includes(searchText);
    const matchesLevel = selectedLevel === "ყველა" || program.level === selectedLevel;
    const matchesGoal = selectedGoal === "ყველა" || program.goal === selectedGoal;
    return matchesName && matchesLevel && matchesGoal;
  });

  showPrograms(filteredPrograms);
}

searchInput.addEventListener("input", filterPrograms);
levelFilter.addEventListener("change", filterPrograms);
goalFilter.addEventListener("change", filterPrograms);

loadPrograms();
