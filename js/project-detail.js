const projects = {
  1: {
    title: "PengaduanMahasiswa",
    subtitle: "Website dan Integrasi Database",
    image: "assets/images/project-1.png",
    description:
      "Layanan Pengaduan Mahasiswa adalah sistem yang disediakan kampus untuk memudahkan mahasiswa dalam menyampaikan keluhan terkait fasilitas, akademik, administrasi, keamanan, maupun pelayanan kampus lainnya. Seluruh laporan akan ditangani oleh pihak admin atau unit terkait.",
    tasks: [
      "Membangun struktur website",
      "Membangun rancangan awal database",
      "Membuat tampilan website",
      "Mengelola akun admin mahasiswa"
    ],
    tech: ["Laravel12", "PHP", "Mysql", "Tailwind", "Laragon", "Laravel Breeze"],
    client: "Sarc***",
    category: "Website",
    duration: "1 Minggu",
    role: "Web Developer"
  },

  2: {
    title: "To Do List",
    subtitle: "Website Mencatat Kegiatan",
    image: "assets/images/project-2.png",
    description:
    "Website to-do list adalah aplikasi berbasis web yang berfungsi sebagai alat bantu digital untuk mengelola, melacak, dan memprioritaskan tugas atau aktivitas yang perlu diselesaikan. Tujuannya adalah untuk membantu pengguna menjadi lebih terorganisir, meningkatkan produktivitas, dan mengurangi risiko lupa akan tugas-tugas penting.",
    tasks: [
      "Membangun Website dari awal",
      "Integrasi Database",
      "Mengelola akun user"
    ],
    tech: ["Laravel 12", "PHP", "Mysql", "Bootstrap"],
    client: "Azz***",
    category: "Website Kegiatan",
    duration: "1 Minggu",
    role: "Web Developer"
  },

  3: {
    title: "KeuanganKu",
    subtitle: "Website Catat Kuangan",
    image: "assets/images/project-3.png",
    description:
    "Website pencatatan keuangan adalah platform digital berbasis web yang membantu individu atau bisnis untuk mendokumentasikan, melacak, dan mengelola transaksi keuangan secara sistematis dan efisien. Tujuannya adalah untuk memberikan gambaran yang akurat tentang kondisi finansial dan membantu dalam pengambilan keputusan yang lebih baik.",
    tasks: [
      "Menerapkan tata letak UI modern",
      "Menjaga konsistensi antarmuka pengguna",
      "Mengoptimalkan kinerja aplikasi"
    ],
    tech: ["Typescript", "PHP", "React"],
    client: "InDorse",
    category: "Website Keuangan",
    duration: "3 Hari",
    role: "Web Developer"
  }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const project = projects[id];

if (!project) {
  document.body.innerHTML = "<h2 style='color:white'>Project not found</h2>";
  throw new Error("Invalid project ID");
}

document.getElementById("projectTitle").textContent = project.title;
document.getElementById("projectSubtitle").textContent = project.subtitle;
document.getElementById("projectImage").src = project.image;
document.getElementById("projectDescription").textContent = project.description;

const taskList = document.getElementById("projectTasks");
project.tasks.forEach(task => {
  const li = document.createElement("li");
  li.textContent = task;
  taskList.appendChild(li);
});

const techWrap = document.getElementById("projectTech");
project.tech.forEach(t => {
  const span = document.createElement("span");
  span.textContent = t;
  techWrap.appendChild(span);
});

document.getElementById("projectClient").textContent = project.client;
document.getElementById("projectCategory").textContent = project.category;
document.getElementById("projectDuration").textContent = project.duration;
document.getElementById("projectRole").textContent = project.role;
