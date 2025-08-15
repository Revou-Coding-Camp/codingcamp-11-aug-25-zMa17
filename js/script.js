document.addEventListener("DOMContentLoaded", () => {
    const messageForm = document.getElementById("messageForm");
    const formOutput = document.getElementById("formOutput");

    if (messageForm) {
        messageForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const nama = this.nama.value;
            const tanggal = this.tanggal.value;
            const gender = this.gender.value;
            const pesan = this.pesan.value;

            formOutput.innerHTML = `
                <p>Nama: ${nama}</p>
                <p>Tanggal Lahir: ${tanggal}</p>
                <p>Jenis Kelamin: ${gender}</p>
                <p>Pesan: ${pesan}</p>
            `;
        });
    }
});
