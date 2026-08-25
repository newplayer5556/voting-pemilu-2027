* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Plus Jakarta Sans', sans-serif;
}

body {
    background-color: #0f172a;
    color: #f8fafc;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    overflow-x: hidden;
}

.container {
    max-width: 900px;
    width: 100%;
    text-align: center;
}

/* Header */
.header {
    margin-bottom: 30px;
}

.badge-pemilu {
    background: #ef4444;
    color: #fff;
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1px;
}

.header h1 {
    font-size: 32px;
    font-weight: 800;
    margin: 12px 0 6px 0;
    color: #ffffff;
}

.header p {
    color: #94a3b8;
    font-size: 14px;
}

/* Voting Grid Layout */
.voting-grid {
    display: flex;
    gap: 24px;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    position: relative;
}

.vs-divider {
    font-size: 24px;
    font-weight: 900;
    color: #64748b;
    background: #1e293b;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid #334155;
}

/* Card Styling */
.card {
    background: #1e293b;
    border: 2px solid #334155;
    border-radius: 20px;
    padding: 24px;
    width: 380px;
    position: relative;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    user-select: none;
    overflow: hidden;
}

.card:hover {
    transform: translateY(-6px);
    border-color: #3b82f6;
    box-shadow: 0 20px 30px -10px rgba(59, 130, 246, 0.2);
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
}

.paslon-num {
    background: #334155;
    color: #fff;
    font-weight: 800;
    font-size: 20px;
    padding: 4px 14px;
    border-radius: 10px;
}

.status-badge {
    font-size: 11px;
    font-weight: 700;
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.1);
    padding: 4px 10px;
    border-radius: 6px;
}

.photo-wrapper {
    width: 100%;
    height: 200px;
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 16px;
}

.photo-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.card h2 {
    font-size: 22px;
    font-weight: 700;
    color: #f8fafc;
}

.tagline {
    font-size: 13px;
    color: #94a3b8;
    margin-top: 4px;
    margin-bottom: 20px;
}

.btn-coblos {
    width: 100%;
    padding: 12px;
    background: #2563eb;
    color: #fff;
    border: none;
    border-radius: 10px;
    font-weight: 700;
    font-size: 14px;
    cursor: pointer;
    transition: background 0.2s;
    pointer-events: none; /* Klik diproses oleh div .card */
}

.card:hover .btn-coblos {
    background: #1d4ed8;
}

/* Result & Progress Bar */
.result-box {
    margin-top: 20px;
    background: #0f172a;
    padding: 12px;
    border-radius: 10px;
}

.progress-bar {
    background: #334155;
    height: 10px;
    border-radius: 5px;
    overflow: hidden;
    margin-bottom: 8px;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #3b82f6, #60a5fa);
    border-radius: 5px;
    transition: width 0.6s ease;
}

.result-text {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 700;
}

.percent {
    color: #60a5fa;
}

/* ANIMASI & EFEK COBLOS */
/* 1. Lubang Bekas Coblos */
.hole-mark {
    position: absolute;
    width: 28px;
    height: 28px;
    background: #000000;
    border: 3px dashed #ef4444;
    border-radius: 50%;
    transform: translate(-50%, -50%) scale(0);
    box-shadow: inset 0 0 8px rgba(0,0,0,0.8), 0 0 12px rgba(239, 68, 68, 0.6);
    animation: holePunch 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    z-index: 10;
    pointer-events: none;
}

@keyframes holePunch {
    0% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
    100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
}

/* 2. Stempel SUARA SAH */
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
    letter-spacing: 2px;
    opacity: 0;
    pointer-events: none;
    z-index: 15;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    background: rgba(15, 23, 42, 0.85);
}

.stamp.show {
    opacity: 1;
    transform: translate(-50%, -50%) rotate(-15deg) scale(1.1);
}

/* 3. Paku Terbang */
#paku-anim {
    position: fixed;
    font-size: 40px;
    pointer-events: none;
    opacity: 0;
    z-index: 999;
    transition: transform 0.2s ease, opacity 0.2s ease;
}

/* Footer & Reset */
.footer {
    margin-top: 35px;
}

#info-text {
    color: #94a3b8;
    font-size: 13px;
    margin-bottom: 12px;
}

.btn-reset {
    background: transparent;
    border: 1px dashed #475569;
    color: #94a3b8;
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-reset:hover {
    border-color: #ef4444;
    color: #ef4444;
}

/* Disabled state */
.card.voted {
    opacity: 0.85;
    cursor: not-allowed;
}