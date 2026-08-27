const SUPABASE_URL = 'edocckturmakqncasmgd';
const SUPABASE_KEY = 'ap-south-1';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let votes = { 1: 0, 2: 0 };
let hasVoted = false;

window.onload = async function() {
    if (localStorage.getItem('pemilu_has_voted') === 'true') {
        hasVoted = true;
    }

    await fetchVotesFromSupabase();
    
    // Subscribe Real-time
    supabaseClient
        .channel('public:votes')
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'votes' }, payload => {
            votes[payload.new.candidate_id] = payload.new.vote_count;
            updateUI();
        })
        .subscribe();
};

async function fetchVotesFromSupabase() {
    const { data, error } = await supabaseClient.from('votes').select('*');
    if (data) {
        data.forEach(item => { votes[item.candidate_id] = item.vote_count; });
        updateUI();
    }
}

async function coblos(candidateId, event) {
    if (hasVoted) {
        alert("Anda sudah mencoblos!");
        openModal('modal-hasil');
        return;
    }

    hasVoted = true;
    localStorage.setItem('pemilu_has_voted', 'true');

    // Animasi Lubang & Stempel
    const card = document.getElementById(`card-${candidateId}`);
    const rect = card.getBoundingClientRect();
    const hole = document.createElement('div');
    hole.className = 'hole-mark';
    hole.style.left = `${event.clientX - rect.left}px`;
    hole.style.top = `${event.clientY - rect.top}px`;
    card.appendChild(hole);

    setTimeout(() => { document.getElementById(`stamp-${candidateId}`).classList.add('show'); }, 200);
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });

    // Update DB
    const currentCount = votes[candidateId] || 0;
    await supabaseClient.from('votes').update({ vote_count: currentCount + 1 }).eq('candidate_id', candidateId);

    votes[candidateId]++;
    updateUI();
    
    // Otomatis buka modal hasil setelah 1.5 detik
    setTimeout(() => { openModal('modal-hasil'); }, 1500);
}

function updateUI() {
    const total = votes[1] + votes[2];
    const p1 = total > 0 ? Math.round((votes[1] / total) * 100) : 0;
    const p2 = total > 0 ? Math.round((votes[2] / total) * 100) : 0;

    document.getElementById('count-1').innerText = `${votes[1]} Suara (${p1}%)`;
    document.getElementById('count-2').innerText = `${votes[2]} Suara (${p2}%)`;
    document.getElementById('fill-1').style.width = `${p1}%`;
    document.getElementById('fill-2').style.width = `${p2}%`;

    if (hasVoted) {
        document.getElementById('card-1').classList.add('voted');
        document.getElementById('card-2').classList.add('voted');
    }
}

// Modal Helpers
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

function resetVoting() {
    localStorage.removeItem('pemilu_has_voted');
    location.reload();
}