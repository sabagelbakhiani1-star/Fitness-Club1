
export function WorkoutCounter() {
  let count = Number(localStorage.getItem("workoutCount")) || 0;

  this.addWorkout = function () {
    count = count + 1;
    localStorage.setItem("workoutCount", count);
  };

  this.getCount = function () {
    return count;
  };

  this.reset = function () {
    count = 0;
    localStorage.setItem("workoutCount", count);
  };
}
