// --- LOGIKA NAMA ---
const tampilkanNama = () => {
    const nama = document.getElementById("namaInput").value.trim();
    if (nama === "") {
        alert("Nama tidak boleh kosong!");
        return;
    }
    document.getElementById("hasilNama").innerHTML = `Halo, ${nama}! Selamat datang ✨`;
};

// --- LOGIKA HOBI (LOCAL STORAGE - HARI 13[cite: 1]) ---
let daftarHobi = JSON.parse(localStorage.getItem("hobi")) || [];

const tambahHobi = () => {
    const input = document.getElementById("hobiInput");
    const hobi = input.value.trim();
    if (hobi === "") return alert("Hobi tidak boleh kosong!");

    daftarHobi.push(hobi);
    localStorage.setItem("hobi", JSON.stringify(daftarHobi));
    renderHobi();
    input.value = "";
};

const renderHobi = () => {
    const list = document.getElementById("listHobi");
    list.innerHTML = "";
    daftarHobi.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = item;
        li.onclick = () => {
            daftarHobi.splice(index, 1);
            localStorage.setItem("hobi", JSON.stringify(daftarHobi));
            renderHobi();
        };
        list.appendChild(li);
    });
};

const hapusSemuaHobi = () => {
    if(confirm("Hapus semua hobi?")) {
        localStorage.removeItem("hobi");
        daftarHobi = [];
        renderHobi();
    }
};

// --- LOGIKA API ---
let semuaUser = [];
const ambilData = async () => {
    const loading = document.getElementById("loading");
    const list = document.getElementById("dataUser");
    loading.style.display = "block";
    list.innerHTML = "";
    try {
        const response = await fetch("https://dummyjson.com/users");
        const data = await response.json();
        semuaUser = data.users;
        loading.style.display = "none";
        renderUser(semuaUser);
    } catch (error) {
        loading.style.display = "none";
        document.getElementById("error").innerHTML = "Gagal mengambil data.";
    }
};

const renderUser = (users) => {
    const list = document.getElementById("dataUser");
    list.innerHTML = "";
    users.forEach(user => {
        const li = document.createElement("li");
        li.style.cursor = "default";
        li.textContent = `${user.firstName} ${user.lastName} (${user.email})`;
        list.appendChild(li);
    });
};

const cariUser = () => {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const hasil = semuaUser.filter(u => 
        `${u.firstName} ${u.lastName}`.toLowerCase().includes(keyword)
    );
    renderUser(hasil);
};

document.getElementById("searchInput").addEventListener("keyup", cariUser);

// Jalankan render awal saat file dimuat[cite: 3]
renderHobi();
ambilData();