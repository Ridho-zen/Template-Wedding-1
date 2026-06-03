document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. FITUR HITUNG MUNDUR (COUNTDOWN) ---
    const weddingDate = new Date(2026, 7, 8, 0, 0, 0).getTime(); // Target: 8 Agustus 2026

    const updateCountdown = () => {
        const now = new Date().getTime();
        const gap = weddingDate - now;

        if (gap <= 0) {
            document.querySelector(".countdown-container").innerHTML = "<h3>Acara Berlangsung!</h3>";
            return;
        }

        const second = 1000, minute = second * 60, hour = minute * 60, day = hour * 24;
        const textDay = Math.floor(gap / day);
        const textHour = Math.floor((gap % day) / hour);
        const textMinute = Math.floor((gap % hour) / minute);

        document.getElementById("days").innerText = textDay < 10 ? "0" + textDay : textDay;
        document.getElementById("hours").innerText = textHour < 10 ? "0" + textHour : textHour;
        document.getElementById("mins").innerText = textMinute < 10 ? "0" + textMinute : textMinute;
    };
    setInterval(updateCountdown, 1000);
    updateCountdown();


    // --- 2. FITUR AUDIO & BUKA UNDANGAN (VERSI ANTI-MOGOK) ---
    const music = document.getElementById("wedding-music");
    const musicBtn = document.getElementById("music-control");
    const musicIcon = document.getElementById("music-icon");
    const cover = document.getElementById("wedding-cover");
    const btnOpen = document.getElementById("btn-open-wedding");

    music.volume = 0.6; // Menyetel volume agar nyaman didengar

    // Aksi tombol "Buka Undangan" diklik
    btnOpen.addEventListener("click", () => {
        cover.classList.add("fade-out"); // Hilangkan cover depan
        
        music.play(); // Putar audio
        musicBtn.classList.remove("paused");
        musicBtn.classList.add("playing");
        musicIcon.innerText = "🎵";
    });

    // Aksi Tombol On/Off Musik Jeda/Putar balik
    musicBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (music.paused) {
            music.play();
            musicBtn.classList.remove("paused");
            musicBtn.classList.add("playing");
            musicIcon.innerText = "🎵";
        } else {
            music.pause();
            musicBtn.classList.remove("playing");
            musicBtn.classList.add("paused");
            musicIcon.innerText = "🔇";
        }
    });


    // --- 3. FITUR RSVP KIRIM DATA KE GOOGLE SHEETS ---
    const form = document.getElementById('rsvp-form');
    const submitBtn = document.getElementById('submit-btn');

    form.addEventListener('submit', e => {
        e.preventDefault();
        submitBtn.disabled = true;
        submitBtn.innerText = "Mengirim...";

        fetch(form.action, { method: 'POST', body: new FormData(form)})
            .then(response => {
                alert('Konfirmasi kehadiran berhasil dikirim! Terima kasih ❤️');
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerText = "Kirim Konfirmasi";
            })
            .catch(error => {
                alert('Waduh, pengiriman gagal. Periksa kembali jaringan atau URL Apps Script kamu!');
                submitBtn.disabled = false;
                submitBtn.innerText = "Kirim Konfirmasi";
            });
    });
});