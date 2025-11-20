// Fungsi start quiz dari input.html dengan logging
function startQuiz() {
    console.log('startQuiz called');  // Debug: cek di console
    const subject = document.getElementById('subject').value;
    const kelas = document.getElementById('kelas').value;
    console.log('Subject:', subject, 'Kelas:', kelas);  // Debug
    
    if (!subject || !kelas) {
        alert('Pilih subject dan kelas dulu! 📚');
        return;
    }
    
    localStorage.setItem('quizChoice', JSON.stringify({ subject, kelas }));
    console.log('Data saved to localStorage');  // Debug
    window.location.href = 'quiz.html';  // Pastikan path benar
}

// Fungsi load soal di quiz.html dengan fallback
if (window.location.pathname.includes('quiz.html')) {
    console.log('Loading quiz page');  // Debug
    const choice = JSON.parse(localStorage.getItem('quizChoice'));
    console.log('Choice from localStorage:', choice);  // Debug
    
    if (!choice) {
        alert('Data pilihan hilang! Kembali ke input.');
        window.location.href = 'input.html';
        return;
    }
    
    const quizContainer = document.getElementById('quiz-container');
    const questions = generateQuestions(choice.subject, choice.kelas);
    console.log('Questions generated:', questions.length);  // Debug
    
    if (questions.length === 0) {
        quizContainer.innerHTML = '<p>Tidak ada soal untuk pilihan ini. Coba lagi.</p>';
        return;
    }
    
    quizContainer.innerHTML = questions.map((q, i) => `
        <div class="question">
            <p>Level ${q.level}: ${q.question}</p>
            ${q.options.map((opt, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${opt}</label><br>`).join('')}
        </div>
    `).join('');
}

// Fungsi submit quiz dengan logging
function submitQuiz() {
    console.log('submitQuiz called');  // Debug
    const choice = JSON.parse(localStorage.getItem('quizChoice'));
    if (!choice) {
        alert('Data hilang! Mulai ulang.');
        window.location.href = 'input.html';
        return;
    }
    
    const questions = generateQuestions(choice.subject, choice.kelas);
    let score = 0;
    questions.forEach((q, i) => {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        if (selected && parseInt(selected.value) === q.answer) {
            score += q.level * 5;
        }
    });
    const finalScore = Math.min(100, Math.round((score / 250) * 100));
    console.log('Final score:', finalScore);  // Debug
    const data = { finalScore, recommendations: 'Latihan lebih banyak!' };
    localStorage.setItem('result', JSON.stringify(data));
    window.location.href = 'result.html';
}

// Fungsi generate questions (tetap sama, tapi tambah logging jika perlu)
function generateQuestions(subject, kelas) {
    // ... (kode soal tetap sama)
    console.log('Generating questions for', subject, kelas);  // Debug
    // Pastikan return array valid
    return questions[subject] && questions[subject][kelas] ? questions[subject][kelas] : [];
}
function startQuiz() {
    alert('Tombol diklik! Memulai tes...');  // Alert untuk konfirmasi
    console.log('startQuiz triggered');  // Log di console
    const subject = document.getElementById('subject').value;
    const kelas = document.getElementById('kelas').value;
    console.log('Selected:', subject, kelas);
    
    if (!subject || !kelas) {
        alert('Pilih subject dan kelas dulu!');
        return;
    }
    
    localStorage.setItem('quizChoice', JSON.stringify({ subject, kelas }));
    alert('Data tersimpan, redirecting...');  // Konfirmasi sebelum redirect
    window.location.href = 'quiz.html';
}
// Fungsi preview foto profil
function previewPhoto() {
    const file = document.getElementById('photo-upload').files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('profile-img').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

// Fungsi generate nomor pengguna acak
function generateUserId() {
    const randomId = Math.floor(10000000 + Math.random() * 90000000); // 8 digit acak
    document.getElementById('user-id').value = randomId;
    alert('ID baru di-generate: ' + randomId);
}

// Fungsi save profile dengan foto dan ID
function saveProfile() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const userId = document.getElementById('user-id').value;
    const photoSrc = document.getElementById('profile-img').src;
    
    if (!name || !email || !userId) {
        alert('Isi semua field dulu! 👤');
        return;
    }
    
    const profileData = { name, email, userId, photo: photoSrc };
    localStorage.setItem('user', JSON.stringify(profileData));
    alert('Profil disimpan! 💾');
}

// Load profile saat halaman load
if (window.location.pathname.includes('profile.html')) {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        document.getElementById('name').value = user.name;
        document.getElementById('email').value = user.email;
        document.getElementById('user-id').value = user.userId;
        document.getElementById('profile-img').src = user.photo || 'https://via.placeholder.com/100?text=Avatar';
    }
}

// Fungsi lainnya tetap sama
// ... (resetForm, saveProfile, dll.)