let users = JSON.parse(localStorage.getItem("users")) || [];

/* =========================
   REGISTER SISWA
========================= */
function registerSiswa(){

  let nama = document.getElementById("nama").value;
  let email = document.getElementById("email").value;
  let kelas = document.getElementById("kelas").value;
  let sekolah = document.getElementById("sekolah").value;
  let password = document.getElementById("password").value;
  let confirm = document.getElementById("confirm").value;

  if(password !== confirm){
    alert("Password tidak sama!");
    return;
  }

  let exists = users.find(u => u.email === email);

  if(exists){
    alert("Email sudah terdaftar!");
    return;
  }

  users.push({
    nama,
    email,
    kelas,
    sekolah,
    password,
    role: "siswa"
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Registrasi siswa berhasil");

  window.location.href = "../login/login-siswa.html";
}

/* =========================
   REGISTER KONSELOR
========================= */
function registerKonselor(){

  let nama = document.getElementById("nama").value;
  let sekolah = document.getElementById("sekolah").value;
  let alamat = document.getElementById("alamat").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirm = document.getElementById("confirm").value;

  if(password !== confirm){
    alert("Password tidak sama!");
    return;
  }

  let exists = users.find(u => u.email === email);

  if(exists){
    alert("Email sudah terdaftar!");
    return;
  }

  users.push({
    nama,
    sekolah,
    alamat,
    email,
    password,
    role: "konselor"
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Registrasi konselor berhasil");

  window.location.href = "../login/login-konselor.html";
}

/* =========================
   LOGIN SISWA
========================= */
function loginSiswa(){

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = users.find(u =>
    u.email === email &&
    u.password === password &&
    u.role === "siswa"
  );

  if(!user){
    alert("Login siswa gagal!");
    return;
  }

  localStorage.setItem("login", JSON.stringify(user));

  window.location.href = "../dashboard/dashboard-siswa.html";
}

/* =========================
   LOGIN KONSELOR
========================= */
function loginKonselor(){

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = users.find(u =>
    u.email === email &&
    u.password === password &&
    u.role === "konselor"
  );

  if(!user){
    alert("Login konselor gagal!");
    return;
  }

  localStorage.setItem("login", JSON.stringify(user));

  window.location.href = "../dashboard/dashboard-konselor.html";
}

/* =========================
   LOGOUT
========================= */
function logout(){
  localStorage.removeItem("login");
  window.location.href = "../index.html";
}