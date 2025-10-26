// Ambil elemen form & output
const weatherform = document.querySelector('#weather-form')
const search = document.querySelector('#lokasi')
const buttonCari = document.querySelector('#cari-btn')
const pesanSatu = document.querySelector('#pesan-1')
const pesanDua = document.querySelector('#pesan-2')

// Event ketika form disubmit
weatherform.addEventListener('submit', (e) => {
    e.preventDefault()

    const location = search.value.trim()
    if (!location) {
        pesanSatu.textContent = 'Masukkan lokasi terlebih dahulu.'
        pesanDua.textContent = ''
        return
    }

    // Efek loading
    buttonCari.disabled = true
    buttonCari.textContent = 'Mencari...'
    pesanSatu.textContent = 'Sedang mencari lokasi ..'
    pesanDua.textContent = ''

    // Request ke backend
    fetch('/infocuaca?address=' + encodeURIComponent(location)).then((response) => {
        response.json().then((data) => {

            if (data.error) {
                pesanSatu.textContent = data.error
                pesanDua.textContent = ''
            } else {
                // Sesuaikan dengan data yang diberikan server-mu
                pesanSatu.textContent = data.lokasi
                pesanDua.textContent = data.prediksiCuaca
            }

            buttonCari.disabled = false
            buttonCari.textContent = 'Cari Lokasi'
        })
        .catch((err) => {
            pesanSatu.textContent = 'Gagal mendapatkan data cuaca.'
            pesanDua.textContent = ''
            buttonCari.disabled = false
            buttonCari.textContent = 'Cari Lokasi'
        })
    })
})
