const users = [
  {
    name: "Alice",
    skills: ["React", "UI/UX"],
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Bob",
    skills: ["Node", "Backend"],
    img: "https://randomuser.me/api/portraits/men/46.jpg"
  },
  {
    name: "Charlie",
    skills: ["Python", "ML"],
    img: "https://randomuser.me/api/portraits/men/52.jpg"
  }
];

let index = 0;
const mySkills = ["React", "JavaScript", "UI/UX"];

function calculateMatchScore(otherSkills){
  const common = otherSkills.filter(s => mySkills.includes(s));
  return Math.floor((common.length / mySkills.length) * 100);
}

function render(){
  const card = document.getElementById("card");
  if(!card) return;

  if(index >= users.length){
    card.innerHTML = "<h3>No more profiles</h3>";
    return;
  }

  const u = users[index];
  const score = calculateMatchScore(u.skills);

  card.innerHTML = `
    <div class="profile-row">
      <img src="${u.img}" class="profile-img">
      <div class="profile-info">
        <h3>${u.name}</h3>
        <p class="skills-text">${u.skills.join(" • ")}</p>
        <p class="match">Match Score: ${score}%</p>
      </div>
    </div>
  `;
}

function swipe(like){
  const card = document.getElementById("card");
  if(!card) return;

  card.classList.add(like ? "swipe-right" : "swipe-left");

  setTimeout(() => {
    if(like){
      const u = users[index];
      const score = calculateMatchScore(u.skills);
      const matches = JSON.parse(localStorage.getItem("matches")) || [];
      matches.push({ ...u, matchScore: score });
      localStorage.setItem("matches", JSON.stringify(matches));
    }

    index++;              // 🔥 MOVE TO NEXT USER
    card.className = "card"; // 🔥 RESET CARD STATE
    render();              // 🔥 LOAD NEXT PROFILE
  }, 300);
}

document.addEventListener("DOMContentLoaded", render);
