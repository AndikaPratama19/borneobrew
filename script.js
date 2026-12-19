document.addEventListener("DOMContentLoaded", function () {
  const waForm = document.getElementById("waForm");

  if (waForm) {
    waForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const nama = document.getElementById("nama").value;
      const email = document.getElementById("email").value;
      const wa = document.getElementById("wa").value;
      const pesan = document.getElementById("pesan").value;

      const nomorTujuan = "6281350853801";
      const teks =
        "Halo BorneoBrew,%0A%0ANama: " +
        encodeURIComponent(nama) +
        "%0AEmail: " +
        encodeURIComponent(email) +
        "%0ANo. WA: " +
        encodeURIComponent(wa) +
        "%0APesan: " +
        encodeURIComponent(pesan);

      window.open("https://wa.me/" + nomorTujuan + "?text=" + teks, "_blank");
    });
  }
});
