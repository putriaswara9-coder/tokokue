let pesanan = [];
let total = 0;

function pesan(nama, harga) {
    pesanan.push({ nama, harga });
    total += harga;

    tampilPesanan();
}

function tampilPesanan() {
    let list = document.getElementById("listPesanan");
    let totalEl = document.getElementById("total");

    list.innerHTML = "";

    pesanan.forEach((item, index) => {
        list.innerHTML += `
        <li class="list-group-item d-flex justify-content-between align-items-center">
            
            <div>
                <input type="checkbox" class="pilih-item" value="${index}">
                ${item.nama} - Rp ${item.harga}
            </div>

            <button class="btn btn-danger btn-sm" onclick="hapus(${index})">Hapus</button>
        </li>`;
    });

    totalEl.innerText = total;
}

function hapus(index) {
    total -= pesanan[index].harga;
    pesanan.splice(index, 1);
    tampilPesanan();
}
function checkout() {
    let nama = document.getElementById("nama").value;
    let alamat = document.getElementById("alamat").value;
    let status = document.getElementById("status");

    let checkboxes = document.querySelectorAll(".pilih-item:checked");

    if (checkboxes.length === 0) {
        alert("Pilih pesanan dulu!");
        return;
    }

    let dipilih = [];
    let totalBayar = 0;

    checkboxes.forEach(cb => {
        let item = pesanan[cb.value];
        dipilih.push(item);
        totalBayar += item.harga;
    });

    if (nama === "" || alamat === "") {
        alert("Isi data dulu!");
        return;
    }

    // bikin STRUK
    let struk = `
        <div class="card p-3 mt-3">
            <h5>🧾 Struk Pesanan</h5>
            <p><b>Nama:</b> ${nama}</p>
            <p><b>Alamat:</b> ${alamat}</p>
            <ul>
                ${dipilih.map(i => `<li>${i.nama} - Rp ${i.harga}</li>`).join("")}
            </ul>
            <b>Total: Rp ${totalBayar}</b>
        </div>
    `;

    // tampilkan di halaman pesanan
    document.getElementById("strukArea").innerHTML = struk;

    // pindah ke halaman pesanan
    show('pesanan');

    // reset yang sudah dibeli
    pesanan = pesanan.filter((_, i) =>
        ![...checkboxes].some(cb => cb.value == i)
    );

    tampilPesanan();
}
function show(pageId, e) {
    // 1. Sembunyikan semua halaman dengan animasi reset
    const pages = document.querySelectorAll(".page");
    pages.forEach(p => {
        p.classList.remove("active-page");
        p.style.display = "none";
    });

    // 2. Tampilkan halaman target dengan delay sedikit agar animasi terasa
    const targetPage = document.getElementById(pageId);
    targetPage.style.display = "block";
    setTimeout(() => {
        targetPage.classList.add("active-page");
    }, 10);

    // 3. Animasi Garis Navbar (Indicator)
    const indicator = document.querySelector(".nav-indicator");
    let activeMenu;

    if (e) {
        // Jika diklik manual
        activeMenu = e.target;
    } else {
        // Jika dipicu otomatis (saat baru login/refresh)
        activeMenu = document.querySelector(`a[onclick*="'${pageId}'"]`);
    }

    if (activeMenu && indicator) {
        // Pindahkan garis ke bawah teks menu yang aktif
        indicator.style.width = activeMenu.offsetWidth + "px";
        indicator.style.left = activeMenu.offsetLeft + "px";

        // Tambahkan class active ke teks
        document.querySelectorAll(".navbar a").forEach(a => a.classList.remove("active"));
        activeMenu.classList.add("active");
    }
}

// Update fungsi login agar langsung memicu animasi pertama
function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (u === "admin" && p === "123") {
        document.getElementById("login").style.display = "none";
        document.getElementById("app").style.display = "block";

        // Panggil show untuk 'beranda' tanpa event klik
        setTimeout(() => {
            show('beranda');
        }, 100);
    } else {
        alert("Login gagal!");
    }
}
function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (u === "admin" && p === "123") {
        document.getElementById("login").style.display = "none";
        document.getElementById("app").style.display = "block";

        // tampilkan beranda + aktifkan menu pertama
        show('beranda');

        document.querySelectorAll(".navbar a")[0].classList.add("active");
    } else {
        alert("Login gagal!");
    }
}