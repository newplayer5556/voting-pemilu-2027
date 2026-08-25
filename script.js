// State awal perhitungan suara
let votes = {
    1: 0,
    2: 0
};

let hasVoted = false;

// Ambil data dari LocalStorage jika pengguna pernah mencoblos sebelumnya
window.onload = function() {
    const savedVotes = localStorage.getItem('pemilu_votes');
    const savedVotedState = localStorage.getItem('pemilu_has_voted');

    if (savedVotes) {
        votes = JSON.parse(savedVotes);
    }
    
    if (savedVotedState === 'true') {
        hasVoted = true;
        document.getElementById('info-text').innerHTML = "✅ <strong>Anda sudah mencoblos!</strong> Terima kasih atas partisipasi Anda.";
    }

    updateUI();
};

function coblos(candidateId, event) {
    if (hasVoted) {
        alert("Anda sudah mencoblos! Satu orang hanya memiliki 1 hak suara.");
        return;
    }

    hasVoted = true;
    votes[candidateId]++;

    // Simpan ke LocalStorage HP/Laptop pengguna
    localStorage.setItem('pemilu_votes', JSON.stringify(votes));
    localStorage.setItem('pemilu_has_voted', 'true');

    // 1. Buat Lubang Coblos di koordinat tepat tempat klik pengguna
    const card = document.getElementById(`card-${candidateId}`);
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const hole = document.createElement('div');
    hole.className = 'hole-mark';
    hole.style.left = `${x}px`;
    hole.style.top = `${y}px`;
    card.appendChild(hole);

    // 2. Tampilkan Stempel "SUARA SAH!"
    setTimeout(() => {
        document.getElementById(`stamp-${candidateId}`).classList.add('show');
    }, 200);

    // 3. Efek Confetti (Pesta Kembang Api)
    confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
    });

    // 4. Update Pesan Status
    document.getElementById('info-text').innerHTML = "🎉 <strong>Suara Anda Berhasil Masuk!</strong> Terima kasih telah memilih.";

    updateUI();
}

function updateUI() {
    const total = votes[1] + votes[2];

    const percent1 = total > 0 ? Math.round((votes[1] / total) * 100) : 0;
    const percent2 = total > 0 ? Math.round((votes[2] / total) * 100) : 0;

    // Update Angka Suara
    document.getElementById('count-1').innerText = `${votes[1]} Suara`;
    document.getElementById('count-2').innerText = `${votes[2]} Suara`;

    // Update Persentase Text
    document.getElementById('percent-1').innerText = `${percent1}%`;
    document.getElementById('percent-2').innerText = `${percent2}%`;

    // Update Bar Visual
    document.getElementById('fill-1').style.width = `${percent1}%`;
    document.getElementById('fill-2').style.width = `${percent2}%`;

    // Jika sudah memilih, beri style pada kartu
    if (hasVoted) {
        document.getElementById('card-1').classList.add('voted');
        document.getElementById('card-2').classList.add('voted');
        document.getElementById('badge-1').innerText = "VOTING SELESAI";
        document.getElementById('badge-2').innerText = "VOTING SELESAI";
    }
}

// Fungsi untuk coba lagi (Demo Mode)
function resetVoting() {
    localStorage.removeItem('pemilu_votes');
    localStorage.removeItem('pemilu_has_voted');
    
    votes = { 1: 0, 2: 0 };
    hasVoted = false;

    // Hapus semua lubang coblos
    document.querySelectorAll('.hole-mark').forEach(el => el.remove());
    
    // Hapus stempel
    document.querySelectorAll('.stamp').forEach(el => el.classList.remove('show'));

    // Reset Badge & Class
    document.getElementById('card-1').classList.remove('voted');
    document.getElementById('card-2').classList.remove('voted');
    document.getElementById('badge-1').innerText = "SIAP DICOBLOS";
    document.getElementById('badge-2').innerText = "SIAP DICOBLOS";
    document.getElementById('info-text').innerHTML = "💡 Pilihan Anda bersifat rahasia dan aman.";

    updateUI();
}