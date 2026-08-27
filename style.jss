* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Plus Jakarta Sans', sans-serif;
}

body {
    background-color: #ffffff;
    color: #1e293b;
    min-height: 100vh;
}

/* Navbar */
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 40px;
    background: #ffffff;
    border-bottom: 2px solid #f1f5f9;
}

.nav-brand {
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: 800;
    font-size: 20px;
    letter-spacing: 0.5px;
}

.logo-circle {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #e2e8f0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
}

.nav-menu {
    display: flex;
    align-items: center;
    gap: 24px;
}

.nav-link {
    background: none;
    border: none;
    font-size: 14px;
    font-weight: 700;
    color: #334155;
    cursor: pointer;
    text-transform: uppercase;
    transition: color 0.2s;
}

.nav-link:hover {
    color: #467ab2;
}

.btn-hasil {
    background: #467ab2;
    color: #ffffff;
    border: none;
    padding: 10px 24px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 14px;
    cursor: pointer;
    transition: background 0.2s;
}

.btn-hasil:hover {
    background: #355f8d;
}

/* Main Voting Layout */
.main-container {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 60px 20px;
}

.voting-grid {
    display: flex;
    gap: 50px;
    flex-wrap: wrap;
    justify-content: center;
}

.candidate-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    position: relative;
    cursor: pointer;
}

/* Bingkai Frame Foto Sesuai Gambar */
.photo-frame {
    width: 260px;
    height: 380px;
    border-radius: 8px;
    border: 6px solid #e2e8f0;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    background: #f8fafc;
    transition: transform 0.2s, border-color 0.2s;
}

.candidate-card:hover .photo-frame {
    transform: translateY(-4px);
    border-color: #cbd5e1;
}

.photo-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.btn-pilih {
    width: 100%;
    padding: 14px;
    background: #467ab2;
    color: #ffffff;
    border: none;
    border-radius: 12px;
    font-size: 22px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 4px 6px -1px rgba(70, 122, 178, 0.3);
    pointer-events: none;
    transition: background 0.2s;
}

.candidate-card:hover .btn-pilih {
    background: #355f8d;
}

/* Lubang Coblos & Stempel */
.hole-mark {
    position: absolute;
    width: 28px;
    height: 28px;
    background: #000;
    border: 3px dashed #ef4444;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    animation: holePunch 0.3s forwards;
    z-index: 10;
    pointer-events: none;
}

@keyframes holePunch {
    0% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
    100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
}

.stamp {
    position: absolute;
    top: 40%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(-15deg) scale(0);
    border: 4px solid #22c55e;
    color: #22c55e;
    font-size: 24px;
    font-weight: 900;
    padding: 8px 16px;
    border-radius: 8px;
    opacity: 0;
    pointer-events: none;
    z-index: 15;
    background: rgba(255, 255, 255, 0.9);
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.stamp.show {
    opacity: 1;
    transform: translate(-50%, -50%) rotate(-15deg) scale(1.1);
}

/* Modals */
.modal {
    display: none;
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background: rgba(15, 23, 42, 0.5);
    backdrop-filter: blur(4px);
    justify-content: center;
    align-items: center;
    z-index: 100;
}

.modal.active {
    display: flex;
}

.modal-content {
    background: #ffffff;
    padding: 30px;
    border-radius: 20px;
    width: 90%;
    max-width: 500px;
    position: relative;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.close-btn {
    position: absolute;
    top: 15px; right: 20px;
    font-size: 24px;
    cursor: pointer;
    color: #64748b;
}

.visimisi-grid {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-top: 20px;
}

.vm-box {
    background: #f8fafc;
    padding: 16px;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
}

.vm-box h3 { margin-bottom: 8px; color: #467ab2; }

/* Progress Bar Hasil */
.results-container { margin-top: 20px; display: flex; flex-direction: column; gap: 20px; }
.result-label { display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 6px; }
.progress-bar { background: #e2e8f0; height: 12px; border-radius: 6px; overflow: hidden; }
.progress-fill { height: 100%; background: #467ab2; width: 0%; transition: width 0.5s ease; }

.candidate-card.voted { opacity: 0.8; cursor: not-allowed; }