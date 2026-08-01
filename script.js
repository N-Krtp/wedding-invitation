document.addEventListener("DOMContentLoaded", function() {
    
    const dugunTarihi = new Date("2027-07-19T19:00:00").getTime();

    const sayacGuncelle = setInterval(function() {
        const simdi = new Date().getTime();
        const fark = dugunTarihi - simdi;

        const gun = Math.floor(fark / (1000 * 60 * 60 * 24));
        const saat = Math.floor((fark % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const dakika = Math.floor((fark % (1000 * 60 * 60)) / (1000 * 60));
        const saniye = Math.floor((fark % (1000 * 60)) / 1000);

        if (document.getElementById("gun")) document.getElementById("gun").innerText = gun;
        if (document.getElementById("saat")) document.getElementById("saat").innerText = saat;
        if (document.getElementById("dakika")) document.getElementById("dakika").innerText = dakika;
        if (document.getElementById("saniye")) document.getElementById("saniye").innerText = saniye;

        if (fark < 0) {
            clearInterval(sayacGuncelle);
            const sayacAlani = document.getElementById("sayac-alani");
            if (sayacAlani) sayacAlani.innerHTML = "<h2>Düğün Günü Geldi Çattı!</h2>";
        }
    }, 1000);

});

function muzikCalDurdur() {
    const muzik = document.getElementById("arka-plan-muzik");
    const buton = document.getElementById("muzik-btn");

    if (muzik.paused) {
        muzik.play();
        buton.innerText = "Müziği Durdur";
    } else {
        muzik.pause();
        buton.innerText = "Müziği Aç";
    }
}

function davetiyeyiAc() {
    document.querySelector('.zarf').style.overflow = 'visible';
    const girisEkrani = document.getElementById("giris-ekrani");
    const muzik = document.getElementById("arka-plan-muzik");
    const buton = document.getElementById("muzik-btn");

    if (girisEkrani) {
        girisEkrani.classList.add("zarf-acildi");

        setTimeout(() => {
            girisEkrani.style.transform = "translateY(-100vh)";
            girisEkrani.style.opacity = "0";
        }, 1500);

        setTimeout(() => {
            girisEkrani.style.display = "none";
        }, 2500);
    }


    if (muzik) {
        muzik.play().catch(error => console.log("Müzik engellendi:", error));
        if (buton) buton.innerText = "⏸️ Müziği Durdur";
    }
}

document.getElementById('lcv-formu').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = this;
    const buton = form.querySelector('button[type="submit"]');
    
    buton.textContent = "Gönderiliyor... ⏳";
    buton.disabled = true;

    fetch(form.action, {
        method: form.method,
        body: new FormData(form)
    })
    .then(() => {
        alert("💌 Katılım durumunuz başarıyla kaydedildi. Teşekkür ederiz!");
        
        form.reset();
        buton.textContent = "Formu Gönder";
        buton.disabled = false;
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    })
    .catch(error => {
        alert("❌ Bir hata oluştu, lütfen tekrar deneyin.");
        buton.textContent = "Formu Gönder";
        buton.disabled = false;
    });
});