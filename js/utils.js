
export function showProgramCard(program, parent) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <h3>${program.name}</h3>
    <p>${program.description}</p>
    <p><strong>მიზანი:</strong> ${program.goal}</p>
    <p><strong>დონე:</strong> ${program.level}</p>
    <p><strong>ხანგრძლივობა:</strong> ${program.duration} წუთი</p>
  `;
  parent.appendChild(card);
}
