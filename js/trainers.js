import { Trainer } from "./classes.js";

const trainers = [
  new Trainer("გიორგი", "ძალის ვარჯიში", 5),
  new Trainer("ანა", "კარდიო", 3),
  new Trainer("ნიკა", "იოგა", 4),
  new Trainer("მარიამი", "ძალის ვარჯიში", 6),
  new Trainer("ლუკა", "კარდიო", 2),
  new Trainer("თამარი", "იოგა", 5)
];

const trainerList = document.querySelector("#trainerList");
const specialtyFilter = document.querySelector("#specialtyFilter");
const trainerMessage = document.querySelector("#trainerMessage");


const trainerNames = trainers.map(trainer => trainer.name);
console.log("ტრენერების სახელები:", trainerNames);

function showTrainers(list) {
  trainerList.innerHTML = "";

  if (list.length === 0) {
    trainerMessage.textContent = "ამ სპეციალიზაციით ტრენერი ვერ მოიძებნა.";
    return;
  }

  trainerMessage.textContent = "";
  list.forEach(trainer => {
    
    const { name, specialty, experience } = trainer;
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${name}</h3>
      <p>სპეციალიზაცია: ${specialty}</p>
      <p>გამოცდილება: ${experience} წელი</p>
      <button class="button choose-trainer">არჩევა</button>
    `;
    trainerList.appendChild(card);
  });


  document.querySelectorAll(".choose-trainer").forEach((button, index) => {
    button.addEventListener("click", () => {
      
      const selectedTrainer = trainers.find(item => item.name === list[index].name);
      alert(selectedTrainer.getInfo());
    });
  });
}

function filterTrainers() {
  const specialty = specialtyFilter.value;

  const filtered = trainers.filter(trainer => {
    return specialty === "ყველა" || trainer.specialty === specialty;
  });

  showTrainers(filtered);
}

specialtyFilter.addEventListener("change", filterTrainers);
showTrainers(trainers);
