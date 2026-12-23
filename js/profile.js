import { WorkoutCounter } from "./workout.js";

const registerForm = document.querySelector("#registerForm");
const formMessage = document.querySelector("#formMessage");
const savedProfile = document.querySelector("#savedProfile");
const workoutCountText = document.querySelector("#workoutCount");
const workoutMessage = document.querySelector("#workoutMessage");

const counter = new WorkoutCounter();

function showSavedProfile() {
  const savedUser = localStorage.getItem("fitnessUser");

  if (savedUser) {
    const user = JSON.parse(savedUser);
    savedProfile.textContent = "სახელი: " + user.name + " | ელფოსტა: " + user.email + " | ასაკი: " + user.age;
  }
}

function showWorkoutCount() {
  workoutCountText.textContent = counter.getCount();
}


$(document).ready(function () {
  $("#registerForm").validate({
    rules: {
      userName: { required: true, minlength: 2 },
      userEmail: { required: true, email: true },
      userAge: { required: true, number: true, min: 14, max: 100 }
    },
    messages: {
      userName: "შეიყვანე მინიმუმ 2 სიმბოლო.",
      userEmail: "შეიყვანე სწორი ელფოსტა.",
      userAge: "ასაკი უნდა იყოს 14-დან 100 წლამდე."
    },
    submitHandler: function (form) {
      const user = {
        name: $("#userName").val().trim(),
        email: $("#userEmail").val().trim(),
        age: Number($("#userAge").val())
      };

      localStorage.setItem("fitnessUser", JSON.stringify(user));
      formMessage.textContent = "მონაცემები წარმატებით შეინახა.";
      showSavedProfile();

      
      $("#formMessage").hide().fadeIn(500);
      return false;
    }
  });
});

document.querySelector("#addWorkout").addEventListener("click", () => {
  counter.addWorkout();
  showWorkoutCount();
  workoutMessage.textContent = "ვარჯიში ჩაითვალა!";
});

document.querySelector("#resetWorkout").addEventListener("click", () => {
  counter.reset();
  showWorkoutCount();
  workoutMessage.textContent = "მთვლელი განულდა.";
});


$(".form-card h2").on("click", function () {
  $(this).next().slideToggle(300);
});

showSavedProfile();
showWorkoutCount();
