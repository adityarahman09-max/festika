// Fungsi umum: Reset form (dipanggil dari berbagai halaman)
function resetForm() {
    document.getElementById('subject').value = '';
    document.getElementById('topic').value = '';
    document.getElementById('answer').value = '';
    alert('Form direset! 🔄 Mulai lagi ya!');
}

// Fungsi umum: Navigasi dengan animasi (smooth scroll jika perlu)
function navigateTo(page) {
    window.location.href = page;
}

// Fungsi submit jawaban dari input.html ke backend
function submitAnswer() {
    const subject = document.getElementById('subject').value;
    const topic = document.getElementById('topic').value;
    const answer = document.getElementById('answer').value;
    
    if (!subject || !topic || !answer) {
        alert('Eh, isi semua dulu dong! 📝');
        return;
    }
    
    fetch('http://localhost:8080/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, topic, answer })
    })
    .then(response => response.json())
    .then(data => {
        localStorage.setItem('result', JSON.stringify(data));
        alert('Analisis selesai! 🔥 Lihat hasilnya!');
        navigateTo('result.html');
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Oops, ada error! Coba lagi nanti 😅');
    });
}

// Fungsi untuk menampilkan hasil di result.html
if (window.location.pathname.includes('result.html')) {
    const data = JSON.parse(localStorage.getItem('result'));
    if (!data) {
        alert('Data tidak ditemukan! Kembali ke input.');
        navigateTo('input.html');
        return;
    }
    const score = data.finalScore;
    const mercury = document.getElementById('mercury');
    const scoreEl = document.getElementById('score');
    const statusEl = document.getElementById('status');
    
    mercury.style.height = `${score}%`;
    scoreEl.textContent = `Skor: ${score}`;
    
    if (score <= 30) {
        mercury.style.background = '#87CEEB';
        statusEl.textContent = 'Status: Pemahaman Rendah 😔';
    } else if (score <= 60) {
        mercury.style.background = '#B0E0E6';
        statusEl.textContent = 'Status: Pemahaman Dasar 🤔';
    } else if (score <= 80) {
        mercury.style.background = '#E0F7FA';
        statusEl.textContent = 'Status: Pemahaman Baik 👍';
    } else {
        mercury.style.background = '#FFFFFF';
        statusEl.textContent = 'Status: Pemahaman Unggul 🎉';
    }
}

// Fungsi untuk memuat rekomendasi di recommendation.html
if (window.location.pathname.includes('recommendation.html')) {
    const data = JSON.parse(localStorage.getItem('result'));
    if (!data) {
        alert('Belum ada hasil! Lakukan tes dulu.');
        navigateTo('input.html');
        return;
    }
    const score = data.finalScore;
    const recDiv = document.getElementById('recommendations');
    
    let recommendations = '';
    if (score <= 30) {
        recommendations = '<p>Skor rendah: Gunakan contoh visual dan metode "teach back".</p><a href="https://www.khanacademy.org" target="_blank">Kunjungi Khan Academy 🌟</a>';
    } else if (score <= 60) {
        recommendations = '<p>Skor dasar: Pecah topik menjadi bagian kecil dan lakukan latihan progresif.</p><a href="https://www.youtube.com" target="_blank">Cari video di YouTube 📺</a>';
    } else if (score <= 80) {
        recommendations = '<p>Skor baik: Jelaskan kepada orang lain dan selesaikan masalah aplikasi.</p><a href="https://www.coursera.org" target="_blank">Coba Coursera 🎓</a>';
    } else {
        recommendations = '<p>Skor unggul: Jelajahi materi lanjutan dan eksperimen konseptual.</p><a href="https://www.edx.org" target="_blank">Kunjungi edX 🚀</a>';
    }
    recDiv.innerHTML = recommendations;
}

// Fungsi untuk save profile di profile.html
function saveProfile() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    if (!name || !email) {
        alert('Isi nama dan email dulu! 👤');
        return;
    }
    
    fetch('http://localhost:8080/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
    })
    .then(response => response.json())
    .then(data => {
        localStorage.setItem('user', JSON.stringify(data));
        alert('Profil disimpan! 💾');
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Gagal simpan profil 😞');
    });
}

// Fungsi untuk load history di history.html
if (window.location.pathname.includes('history.html')) {
    fetch('http://localhost:8080/api/history')
    .then(response => response.json())
    .then(data => {
        const historyDiv = document.getElementById('history-list');
        if (data.length === 0) {
            historyDiv.innerHTML = '<p>Belum ada riwayat! Lakukan tes dulu. 📜</p>';
        } else {
            historyDiv.innerHTML = data.map(h => `<p>${h.action} pada ${h.timestamp}</p>`).join('');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('history-list').innerHTML = '<p>Gagal load riwayat 😅</p>';
    });
}

// Fungsi untuk post di community.html (simulasi)
function postToCommunity() {
    const post = document.querySelector('textarea').value;
    if (!post) {
        alert('Tulis sesuatu dulu! 💬');
        return;
    }
    document.getElementById('posts').innerHTML += `<p>${post}</p>`;
    document.querySelector('textarea').value = '';
    alert('Post berhasil! 👍');
}

// Fungsi untuk load leaderboard di leaderboard.html
if (window.location.pathname.includes('leaderboard.html')) {
    // Simulasi data (ganti dengan API jika ada)
    const leaderboard = [
        { name: 'Gen Z Kid 1', score: 95 },
        { name: 'Smart Learner', score: 90 },
        { name: 'You', score: 85 }
    ];
    const leaderboardDiv = document.getElementById('leaderboard');
    leaderboardDiv.innerHTML = leaderboard.map(l => `<p>${l.name}: ${l.score} pts 🏆</p>`).join('');
}

// Fungsi untuk save settings di settings.html
function saveSettings() {
    const notifications = document.querySelector('input[type="checkbox"]').checked;
    const theme = document.querySelector('select').value;
    localStorage.setItem('settings', JSON.stringify({ notifications, theme }));
    alert('Settings disimpan! ⚙️');
}

// Event listeners untuk halaman tertentu (jalankan saat load)
document.addEventListener('DOMContentLoaded', function() {
    // Jika di profile.html, load data dari localStorage
    if (window.location.pathname.includes('profile.html')) {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) {
            document.getElementById('name').value = user.name;
            document.getElementById('email').value = user.email;
        }
    }
    
    // Jika di settings.html, load settings
    if (window.location.pathname.includes('settings.html')) {
        const settings = JSON.parse(localStorage.getItem('settings'));
        if (settings) {
            document.querySelector('input[type="checkbox"]').checked = settings.notifications;
            document.querySelector('select').value = settings.theme;
        }
    }
});