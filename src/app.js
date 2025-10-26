const express = require('express')
const path = require('path')
const hbs = require('hbs')
const axios = require('axios')
const geocode = require('./utils/geocode')
const forecast = require('./utils/prediksiCuaca')

const app = express()

// Mendefinisikan jalur/path untuk konfigurasi express
const direktoriPublic = path.join(__dirname, '../public')
const direktoriViews = path.join(__dirname, '../templates/views')
const direktoriPartials = path.join(__dirname, '../templates/partials')

// Register helper for active menu
hbs.registerHelper('ifActive', function (path, options) {
    return (path === this.currentPath) ? options.fn(this) : '';
})

// Setup handlebars engine dan views location
app.set('view engine', 'hbs')

app.set('views', direktoriViews)
hbs.registerPartials(direktoriPartials)

// Setup direktori statis
app.use(express.static(direktoriPublic))

// ini halaman/page utama
app.get('', (req, res) => {
    res.render('index', {
        judul: 'Aplikasi Cek Cuaca',
        nama: 'Radhia Aulia Nisa',
        currentPath: '/'
    })
})

// ini halaman bantuan/FAQ (Frequently Asked Questions)
app.get('/bantuan', (req, res) => {
    res.render('bantuan', {
        judul: 'Bantuan',
        teksBantuan: 'ini adalah teks bantuan',
        nama: 'Radhia Aulia Nisa',
        currentPath: '/bantuan'
    })
})

//ini halaman infoCuaca
app.get('/infoCuaca', (req, res) => {
    if (!req.query.address) {
        return res.send({
        error: ' Kamu harus memasukan lokasi yang ingin dicari'
        })
    }
    geocode(req.query.address, (error, { latitude, longitude, location } = {}) => {
        if (error) {
            return res.send({ error })
        }
        forecast(latitude, longitude, (error, dataPrediksi) => {
            if (error) {
                return res.send({ error })
            }
            res.send({
                prediksiCuaca: dataPrediksi,
                lokasi: location,
                address: req.query.address
            })
        })
    })
})

// ini halaman tentang
app.get('/tentang', (req, res) => {
    res.render('tentang', {
        judul: 'Tentang Saya',
        nama: 'Radhia Aulia Nisa',
        currentPath: '/tentang'
    })
})

// halaman berita
app.get('/berita', async (req, res) => {
    const apiKey = 'd36471719db4d04dd9fbfa76c67500ca' // ganti dengan API key kamu
    const url = `https://api.mediastack.com/v1/news?access_key=${apiKey}&languages=en&limit=5`

    try {
        const response = await axios.get(url)
        const berita = response.data.data // ambil daftar berita

        res.render('berita', {
            judul: 'Berita Terkini Dunia',
            nama: 'Radhia Aulia Nisa',
            currentPath: '/berita',
            daftarBerita: berita
        })
    } catch (error) {
        console.error('Terjadi error saat memuat berita:', error.response ? error.response.data : error.message)
        res.render('berita', {
            judul: 'Berita Terkini Dunia',
            nama: 'Radhia Aulia Nisa',
            daftarBerita: [],
            errorMessage: 'Gagal memuat berita. Silakan coba lagi nanti.'
        })
    }
})

// Tangani semua route yang tidak cocok (404 handler)
app.use((req, res) => {
    res.status(404).render('404', {
        judul: '404',
        nama: 'Radhia Aulia Nisa',
        pesanKesalahan: 'Halaman tidak ditemukan.'
    })
})

app.listen(4000, () => {
    console.log('Server berjalan pada port 4000.')
})