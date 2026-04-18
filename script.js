document.getElementById('home').addEventListener('click', function() {
    showSection('home-section');
});
document.getElementById('about').addEventListener('click', function() {
    showSection('about-section');
});
document.getElementById('contact').addEventListener('click', function() {
    showSection('contact-section');
});

function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(function(section) {
        section.style.display = 'none';
    });

    document.getElementById(sectionId).style.display = 'block';
}

function kirimData() {
    var nama = document.getElementById("nama").value.trim();
    var umur = document.getElementById("umur").value.trim();
    var hobi = document.getElementById("hobi").value.trim();
    var tanggal = document.getElementById("tanggal").value;
    var alamat = document.getElementById("alamat").value.trim();

    if (!nama || !umur || !hobi || !tanggal || !alamat) {
        alert("Mohon lengkapi semua data.");
        return;
    }

    alert(
        "Nama       : " + nama +
        "\nUmur        : " + umur +
        "\nHobi        : " + hobi +
        "\nTanggal    : " + tanggal +
        "\nAlamat     : " + alamat
    );

    clearForm();
}

function clearForm() {
    document.getElementById("nama").value = "";
    document.getElementById("umur").value = "";
    document.getElementById("hobi").value = "";
    document.getElementById("tanggal").value = "";
    document.getElementById("alamat").value = "";   var radios = document.querySelectorAll("input[name='peminatan']");
    radios.forEach(function (r) {
        r.checked = false;
    });
}

showSection('home-section');