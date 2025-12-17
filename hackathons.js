const hackathons = [
  {
    name:"Smart India Hackathon",
    date:"March 2025",
    location:"India",
    mode:"Hybrid",
    link:"https://www.sih.gov.in"
  },
  {
    name:"HackCBS",
    date:"April 2025",
    location:"Delhi",
    mode:"Offline",
    link:"#"
  },
  {
    name:"Global Hack Week",
    date:"Online",
    location:"Worldwide",
    mode:"Online",
    link:"#"
  }
];

const container = document.getElementById("hackathonList");

hackathons.forEach(h => {
  container.innerHTML += `
    <div class="card">
      <h3>${h.name}</h3>
      <p>Date: ${h.date}</p>
      <p>Location: ${h.location}</p>
      <p>Mode: ${h.mode}</p>
      <a href="${h.link}" target="_blank">Register</a>
    </div>
  `;
});
