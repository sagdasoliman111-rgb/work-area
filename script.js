
const jobs = [
  {
    title: "Frontend Developer",
    company: "Tech Solutions",
    location: "Alexandria",
    salary: "15,000 EGP",
    type: "Full-time",
    skills: "HTML, CSS, JavaScript",
    description: "Build responsive and modern websites and work with a creative development team."
  },
  {
    title: "Sales Representative",
    company: "Global Company",
    location: "Cairo",
    salary: "10,000 EGP",
    type: "Full-time",
    skills: "Communication, Negotiation, Sales",
    description: "Connect with customers, present products, and help the company grow."
  },
  {
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Alexandria",
    salary: "12,000 EGP",
    type: "Full-time",
    skills: "Figma, UI Design, UX Research",
    description: "Create user-friendly interfaces and improve the experience of digital products."
  },
  {
    title: "Digital Marketing Specialist",
    company: "Marketing Pro",
    location: "Remote",
    salary: "14,000 EGP",
    type: "Remote",
    skills: "Social Media, SEO, Content Marketing",
    description: "Plan digital campaigns, manage social media, and analyze marketing performance."
  }
];

function displayJobs(data) {
  const jobList = document.getElementById("jobList");

  jobList.innerHTML = data.map(job => {
    const index = jobs.indexOf(job);

    return `
      <div class="job-card">
        <h3>${job.title}</h3>
        <p>🏢 ${job.company}</p>
        <p>📍 ${job.location}</p>
        <p>💰 ${job.salary}</p>
        <p>💼 ${job.type}</p>
        <button onclick="viewDetails(${index})">View Details</button>
        <button onclick="applyJob(${index})">Apply Now</button>
      </div>
    `;
  }).join("");
}

function searchJobs() {
  const keyword = document
    .getElementById("search").value.toLowerCase();

  const location = document
    .getElementById("location").value.toLowerCase();

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(keyword) &&
    job.location.toLowerCase().includes(location)
  );

  displayJobs(filtered);
}

function viewDetails(index) {
  const job = jobs[index];

  alert(
    "JOB DETAILS\n\n" +
    "Position: " + job.title + "\n" +
    "Company: " + job.company + "\n" +
    "Location: " + job.location + "\n" +
    "Salary: " + job.salary + "\n" +
    "Type: " + job.type + "\n" +
    "Required Skills: " + job.skills + "\n\n" +
    "Description: " + job.description
  );
}

function applyJob(index) {
  alert(
    "Thanks for your interest in " +
    jobs[index].title +
    "! Please contact the company to apply."
  );
}

displayJobs(jobs);

