const textbook = [
  {
    title: "Tajuk 1: Nombor dan Operasi",
    lessons: [
      {
        q: "Latihan 1: Nyatakan 2.45 juta dalam nombor bulat.",
        visual: "<div>1 juta = <strong>1,000,000</strong> &nbsp;|&nbsp; Gerakkan titik perpuluhan <strong>6 langkah ke kanan</strong>.</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Darabkan dengan 1,000,000: 2.45 × 1,000,000.<br>2. Gerakkan titik perpuluhan 6 tempat ke kanan: 2,450,000.",
        options: ["245,000", "2,450,000", "24,500,000", "2,045,000"],
        ans: 1,
        explain: "2.45 × 1,000,000 = 2,450,000."
      },
      {
        q: "Latihan 2: Tukarkan 3 1/4 juta kepada nombor bulat.",
        visual: "<div>Pecahkan kepada dua bahagian: <strong>3 juta</strong> + <strong>1/4 juta</strong> (1,000,000 ÷ 4)</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 3 juta = 3,000,000.<br>2. 1/4 juta = 1,000,000 ÷ 4 = 250,000.<br>3. Tambahkan kedua-duanya: 3,000,000 + 250,000.",
        options: ["3,140,000", "3,250,000", "3,500,000", "3,750,000"],
        ans: 1,
        explain: "3,000,000 + 250,000 = 3,250,000."
      },
      {
        q: "Latihan 3: Antara berikut, yang manakah nombor perdana?",
        visual: "<div><strong>Nombor Perdana:</strong> Hanya boleh dibahagi tepat dengan <strong>1</strong> dan <strong>dirinya sendiri</strong> (lebih besar daripada 1).</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 21 boleh dibahagi dengan 3 dan 7 (bukan perdana).<br>2. 27 boleh dibahagi dengan 3 dan 9.<br>3. 29 hanya boleh dibahagi dengan 1 dan 29.<br>4. 33 boleh dibahagi dengan 3 dan 11.",
        options: ["21", "27", "29", "33"],
        ans: 2,
        explain: "29 ialah nombor perdana kerana tiada nombor lain selain 1 dan 29 yang boleh membahagikannya tepat."
      },
      {
        q: "Latihan 4: Hitung: 450,000 + 1.2 juta × 3 = ?",
        visual: "<div>⚠️ <strong>Peraturan BODMAS:</strong> Selesaikan operasi <strong>DARAB (×)</strong> dahulu sebelum TAMBAH (+)!</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Tukar 1.2 juta = 1,200,000.<br>2. Darab dahulu: 1,200,000 × 3 = 3,600,000.<br>3. Tambah: 450,000 + 3,600,000.",
        options: ["4,050,000", "4,950,000", "3,650,000", "1,650,000"],
        ans: 0,
        explain: "1,200,000 × 3 = 3,600,000. Kemudian 450,000 + 3,600,000 = 4,050,000."
      },
      {
        q: "Latihan 5: Sebuah kilang menghasilkan 1.8 juta sarung tangan dan membungkusnya sama banyak ke dalam 60 kotak. Berapa keping dalam setiap kotak?",
        visual: "<div>Jumlah = <strong>1,800,000</strong> &nbsp;÷&nbsp; <strong>60 kotak</strong> (Potong satu sifar pada kedua-dua nombor)</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 1.8 juta = 1,800,000.<br>2. Bahagikan: 1,800,000 ÷ 60.<br>3. 180,000 ÷ 6 = 30,000.",
        options: ["3,000", "30,000", "300,000", "300"],
        ans: 1,
        explain: "1,800,000 ÷ 60 = 30,000 keping setiap kotak."
      }
    ],
    quiz: [
      { q: "Kuiz 1: Tulis 4,600,000 dalam perpuluhan juta.", options: ["0.46 juta", "4.06 juta", "4.6 juta", "46 juta"], ans: 2, explain: "4,600,000 ÷ 1,000,000 = 4.6 juta." },
      { q: "Kuiz 2: Nyatakan 3/5 juta dalam nombor bulat.", options: ["350,000", "600,000", "750,000", "800,000"], ans: 1, explain: "1/5 juta = 200,000, maka 3/5 juta = 600,000." },
      { q: "Kuiz 3: Pilih nombor gubahan (bukan nombor perdana) di bawah.", options: ["19", "23", "31", "39"], ans: 3, explain: "39 boleh dibahagi dengan 3 (3 × 13 = 39), maka 39 ialah nombor gubahan." },
      { q: "Kuiz 4: Hitung: 2.5 juta − 850,000 = ?", options: ["1,650,000", "1,750,000", "2,350,000", "1,550,000"], ans: 0, explain: "2,500,000 − 850,000 = 1,650,000." },
      { q: "Kuiz 5: Selesaikan: (1.4 juta + 600,000) ÷ 4 = ?", options: ["400,000", "500,000", "650,000", "2,000,000"], ans: 1, explain: "Dalam kurungan = 2,000,000. Dibahagi 4 = 500,000." },
      { q: "Kuiz 6: Apakah nilai tempat bagi digit 7 dalam 5,720,400?", options: ["Ratus ribu", "Puluh ribu", "Juta", "Ribu"], ans: 0, explain: "Digit 7 berada di kedudukan ratus ribu (700,000)." },
      { q: "Kuiz 7: Bundarkan 3,482,910 kepada ratus ribu terdekat.", options: ["3,400,000", "3,480,000", "3,500,000", "4,000,000"], ans: 2, explain: "Digit puluh ribu ialah 8 (≥ 5), jadi tambah 1 pada ratus ribu → 3,500,000." },
      { q: "Kuiz 8: Hasil tambah semua nombor perdana antara 10 hingga 20 ialah:", options: ["49", "60", "62", "77"], ans: 1, explain: "Nombor perdana antara 10 dan 20 ialah 11 + 13 + 17 + 19 = 60." },
      { q: "Kuiz 9: 4 × 0.75 juta = ?", options: ["2.5 juta", "3 juta", "3.25 juta", "300,000"], ans: 1, explain: "4 × 750,000 = 3,000,000 (3 juta)." },
      { q: "Kuiz 10: Sebuah syarikat mencetak 2.1 juta risalah dan mengedarkan 1 3/4 juta. Berapa baki risalah?", options: ["250,000", "350,000", "450,000", "1,350,000"], ans: 1, explain: "2,100,000 − 1,750,000 = 350,000." }
    ]
  },
  {
    title: "Tajuk 2: Pecahan, Perpuluhan dan Peratus",
    lessons: [
      {
        q: "Latihan 1: Hitung: 3/4 ÷ 3 = ?",
        visual: "<div>Membahagi dengan <strong>3</strong> adalah sama dengan mendarab dengan <strong>1/3</strong>!</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Tukar bahagi kepada darab dan songsangkan nombor kedua: 3/4 × 1/3.<br>2. Darab pengangka dan penyebut: 3/12.<br>3. Permudahkan (bahagi 3): 1/4.",
        options: ["1/4", "9/4", "1/12", "3/7"],
        ans: 0,
        explain: "3/4 ÷ 3 = 3/4 × 1/3 = 3/12 = 1/4."
      },
      {
        q: "Latihan 2: Selesaikan: 1/2 ÷ 1/4 = ?",
        visual: "<div>Berapa banyak kepingan <strong>1/4</strong> yang muat di dalam <strong>1/2</strong>? Jawapannya 2!</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Kekalkan pecahan pertama: 1/2.<br>2. Tukar ÷ kepada × dan terbalikkan 1/4 menjadi 4/1.<br>3. Hitung: 1/2 × 4/1 = 4/2 = 2.",
        options: ["1/8", "1/2", "2", "4"],
        ans: 2,
        explain: "1/2 × 4/1 = 4/2 = 2."
      },
      {
        q: "Latihan 3: Hitung: 2.4 × 1.5 = ?",
        visual: "<div>Darab seperti nombor bulat <strong>24 × 15 = 360</strong>, kemudian kira jumlah tempat perpuluhan (1 + 1 = 2).</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 24 × 15 = 360.<br>2. Ada 2 angka di belakang titik perpuluhan (2.4 dan 1.5).<br>3. Letakkan titik 2 langkah dari kanan: 3.60 (atau 3.6).",
        options: ["0.36", "3.6", "36.0", "3.06"],
        ans: 1,
        explain: "24 × 15 = 360. Dengan 2 tempat perpuluhan, jawapannya ialah 3.6."
      },
      {
        q: "Latihan 4: Berapakah 130% daripada RM 200?",
        visual: "<div><strong>100%</strong> = RM 200 (harga penuh) &nbsp;|&nbsp; <strong>30%</strong> = 30/100 × RM 200 = RM 60</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 130% bermaksud 130/100.<br>2. Darab dengan 200: (130 ÷ 100) × 200.<br>3. 130 × 2 = RM 260.",
        options: ["RM 60", "RM 130", "RM 230", "RM 260"],
        ans: 3,
        explain: "130/100 × RM 200 = RM 260."
      },
      {
        q: "Latihan 5: Harga asal beg ialah RM 80. Selepas diskaun 15%, berapakah harga baharunya?",
        visual: "<div>Bayar <strong>85%</strong> sahaja (100% − 15%) atau tolak nilai diskaun daripada RM 80.</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Kira diskaun: 15/100 × RM 80 = RM 12.<br>2. Tolak diskaun: RM 80 − RM 12 = RM 68.",
        options: ["RM 12", "RM 65", "RM 68", "RM 72"],
        ans: 2,
        explain: "Diskaun = RM 12. Harga selepas diskaun = RM 80 − RM 12 = RM 68."
      }
    ],
    quiz: [
      { q: "Kuiz 1: Hitung 4/5 ÷ 2.", options: ["2/5", "8/5", "4/10", "1/5"], ans: 0, explain: "4/5 × 1/2 = 4/10 = 2/5." },
      { q: "Kuiz 2: Hitung 3/4 ÷ 3/8.", options: ["9/32", "1/2", "2", "4"], ans: 2, explain: "3/4 × 8/3 = 24/12 = 2." },
      { q: "Kuiz 3: Selesaikan: 3.2 × 0.4 = ?", options: ["12.8", "1.28", "0.128", "1.08"], ans: 1, explain: "32 × 4 = 128, dengan 2 tempat perpuluhan → 1.28." },
      { q: "Kuiz 4: Hitung: 4.8 ÷ 0.6 = ?", options: ["0.8", "8", "80", "4.2"], ans: 1, explain: "4.8 ÷ 0.6 sama dengan 48 ÷ 6 = 8." },
      { q: "Kuiz 5: Tukarkan 1.45 kepada peratus.", options: ["14.5%", "145%", "1.45%", "1450%"], ans: 1, explain: "1.45 × 100% = 145%." },
      { q: "Kuiz 6: Hitung 120% daripada 50 kg.", options: ["55 kg", "60 kg", "62 kg", "70 kg"], ans: 1, explain: "120/100 × 50 = 60 kg." },
      { q: "Kuiz 7: Sebanyak 2 1/2 liter jus dituang sama banyak ke dalam 5 gelas. Berapa liter setiap gelas?", options: ["1/2 liter", "1/4 liter", "2/5 liter", "1 liter"], ans: 0, explain: "5/2 ÷ 5 = 5/2 × 1/5 = 1/2 liter." },
      { q: "Kuiz 8: Harga kasut RM 150 dinaikkan sebanyak 20%. Berapakah harga baharunya?", options: ["RM 170", "RM 180", "RM 130", "RM 30"], ans: 1, explain: "Kenaikan = 20% × 150 = RM 30. Harga baharu = RM 150 + RM 30 = RM 180." },
      { q: "Kuiz 9: Selesaikan: 1.5 ÷ 0.3 + 2.4 = ?", options: ["2.9", "7.4", "5.4", "29"], ans: 1, explain: "1.5 ÷ 0.3 = 5. Kemudian 5 + 2.4 = 7.4." },
      { q: "Kuiz 10: Berat Ali ialah 40 kg. Berat adiknya ialah 75% daripada berat Ali. Hitung jumlah berat mereka.", options: ["30 kg", "65 kg", "70 kg", "75 kg"], ans: 2, explain: "Berat adik = 75% × 40 = 30 kg. Jumlah = 40 + 30 = 70 kg." }
    ]
  }
  ,{
    title: "Tajuk 3: Wang",
    lessons: [
      {
        q: "Latihan 1: Harga kos sebuah basikal ialah RM 400. Kedai menjualnya pada harga RM 520. Berapakah keuntungan yang diperoleh?",
        visual: "<div><strong>Untung</strong> = Harga Jual − Harga Kos</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Harga Jual = RM 520, Harga Kos = RM 400.<br>2. Tolakkan: RM 520 − RM 400 = RM 120.",
        options: ["RM 80", "RM 120", "RM 920", "RM 400"],
        ans: 1,
        explain: "Untung = RM 520 − RM 400 = RM 120."
      },
      {
        q: "Latihan 2: Harga asal jam tangan ialah RM 200. Kedai beri diskaun 20%. Berapakah harga selepas diskaun?",
        visual: "<div><strong>Diskaun</strong> = Potongan harga. Tolak nilai diskaun daripada harga asal!</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Kira diskaun: 20/100 × RM 200 = RM 40.<br>2. Tolak: RM 200 − RM 40 = RM 160.",
        options: ["RM 40", "RM 160", "RM 180", "RM 240"],
        ans: 1,
        explain: "Diskaun = RM 40, maka harga baharu ialah RM 200 − RM 40 = RM 160."
      },
      {
        q: "Latihan 3: Encik Ahmad simpan RM 5,000 di bank dengan kadar faedah 3% setahun. Berapa faedah selepas 1 tahun?",
        visual: "<div><strong>Faedah Simpanan</strong> = Kadar Faedah (%) × Wang Simpanan</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 3% = 3/100.<br>2. Darab: 3/100 × RM 5,000 = RM 150.",
        options: ["RM 15", "RM 150", "RM 300", "RM 5,150"],
        ans: 1,
        explain: "3/100 × RM 5,000 = RM 150 faedah selepas 1 tahun."
      },
      {
        q: "Latihan 4: Harga makanan ialah RM 50. Cukai perkhidmatan 6% dikenakan. Berapa jumlah perlu dibayar?",
        visual: "<div><strong>Cukai</strong> ditambah pada bil asal: Jumlah = Harga Asal + Cukai</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Kira cukai 6%: 6/100 × RM 50 = RM 3.<br>2. Tambah: RM 50 + RM 3 = RM 53.",
        options: ["RM 3", "RM 47", "RM 53", "RM 56"],
        ans: 2,
        explain: "Cukai = RM 3. Jumlah bil = RM 50 + RM 3 = RM 53."
      },
      {
        q: "Latihan 5: Harta Encik Lim bernilai RM 350,000 dan hutangnya RM 90,000. Berapakah nilai aset bersihnya?",
        visual: "<div><strong>Aset</strong> = Harta dimiliki &nbsp;|&nbsp; <strong>Liabiliti</strong> = Hutang perlu dibayar</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Aset Bersih = Jumlah Aset − Jumlah Liabiliti.<br>2. RM 350,000 − RM 90,000 = RM 260,000.",
        options: ["RM 440,000", "RM 260,000", "RM 240,000", "RM 90,000"],
        ans: 1,
        explain: "Aset Bersih = RM 350,000 − RM 90,000 = RM 260,000."
      }
    ],
    quiz: [
      { q: "Kuiz 1: Harga kos RM 85 dan harga jual RM 70. Berapakah kerugian?", options: ["RM 15", "RM 25", "RM 155", "RM 10"], ans: 0, explain: "Rugi = RM 85 − RM 70 = RM 15." },
      { q: "Kuiz 2: Beg berharga RM 120 diberi rebat RM 15. Berapakah bayaran sebenar?", options: ["RM 135", "RM 105", "RM 115", "RM 95"], ans: 1, explain: "RM 120 − RM 15 = RM 105." },
      { q: "Kuiz 3: Kira diskaun 25% bagi baju berharga RM 80.", options: ["RM 20", "RM 25", "RM 60", "RM 55"], ans: 0, explain: "25/100 × RM 80 = RM 20." },
      { q: "Kuiz 4: Simpanan RM 2,000 dapat dividen 5% setahun. Berapa jumlah wang selepas 1 tahun?", options: ["RM 100", "RM 2,050", "RM 2,100", "RM 2,500"], ans: 2, explain: "Dividen = RM 100. Jumlah = RM 2,000 + RM 100 = RM 2,100." },
      { q: "Kuiz 5: Bil makan ialah RM 100 dan cukai perkhidmatan 6%. Berapa nilai cukai sahaja?", options: ["RM 0.60", "RM 6", "RM 16", "RM 106"], ans: 1, explain: "6/100 × RM 100 = RM 6." },
      { q: "Kuiz 6: Peniaga beli 10 kotak pen pada RM 120 dan jual RM 15 sekotak. Berapa untungnya?", options: ["RM 15", "RM 30", "RM 150", "RM 270"], ans: 1, explain: "Jualan = RM 150. Untung = RM 150 − RM 120 = RM 30." },
      { q: "Kuiz 7: Antara berikut, yang manakah merupakan liabiliti (hutang)?", options: ["Simpanan bank", "Rumah habis bayar", "Pinjaman kereta", "Barang kemas"], ans: 2, explain: "Pinjaman kereta ialah tanggungan hutang (liabiliti)." },
      { q: "Kuiz 8: Harga TV ialah RM 1,500. Selepas diskaun 10%, berapakah harganya?", options: ["RM 150", "RM 1,350", "RM 1,400", "RM 1,490"], ans: 1, explain: "Diskaun = RM 150. Harga baharu = RM 1,500 − RM 150 = RM 1,350." },
      { q: "Kuiz 9: Wang tunai RM 10,000 dan hutang kad kredit RM 2,500. Hitung aset bersih.", options: ["RM 12,500", "RM 7,500", "RM 8,500", "RM 2,500"], ans: 1, explain: "RM 10,000 − RM 2,500 = RM 7,500." },
      { q: "Kuiz 10: Jika aset = RM 50,000 dan liabiliti = RM 50,000, berapakah aset bersih?", options: ["RM 100,000", "RM 50,000", "RM 0", "RM 25,000"], ans: 2, explain: "RM 50,000 − RM 50,000 = RM 0." }
    ]
  },
  {
    title: "Tajuk 4: Masa dan Waktu",
    lessons: [
      {
        q: "Latihan 1: Waktu di KL (GMT+8) ialah jam 1400. Waktu di Tokyo (GMT+9) adalah 1 jam lebih awal. Pukul berapakah di Tokyo?",
        visual: "<div><strong>Timur (Kanan)</strong> = Tambah masa (+) &nbsp;|&nbsp; <strong>Barat (Kiri)</strong> = Tolak masa (−)</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Tokyo di sebelah timur Malaysia (+1 jam).<br>2. Jam 1400 + 1 jam = Jam 1500.",
        options: ["Jam 1300", "Jam 1500", "Jam 1600", "Jam 0100"],
        ans: 1,
        explain: "Jam 1400 + 1 jam = Jam 1500 (3:00 petang)."
      },
      {
        q: "Latihan 2: Waktu di KL (GMT+8) ialah 8:00 malam. Waktu di London (GMT+0) ialah 8 jam lewat. Pukul berapakah di London?",
        visual: "<div>Beza zon masa = <strong>8 jam</strong>. London di barat, jadi <strong>tolak 8 jam</strong>.</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 8:00 malam = Jam 2000.<br>2. Tolak 8 jam: 2000 − 0800 = Jam 1200 (12:00 tengah hari).",
        options: ["12:00 tengah hari", "12:00 tengah malam", "4:00 pagi", "4:00 petang"],
        ans: 0,
        explain: "Jam 2000 − 8 jam = Jam 1200 (12:00 tengah hari)."
      },
      {
        q: "Latihan 3: Tukarkan 1.5 jam kepada minit.",
        visual: "<div>1 jam = <strong>60 minit</strong> &nbsp;|&nbsp; 0.5 jam = <strong>30 minit</strong></div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Darab 60: 1.5 × 60 minit = 90 minit.",
        options: ["65 minit", "75 minit", "90 minit", "150 minit"],
        ans: 2,
        explain: "1.5 × 60 minit = 90 minit."
      },
      {
        q: "Latihan 4: Pesawat berlepas dari KL pada jam 0930 dan tiba selepas 6 jam 30 minit. Pukul berapakah ia tiba mengikut waktu KL?",
        visual: "<div><strong>Waktu Tiba</strong> = Waktu Berlepas + Tempoh Perjalanan</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Jam: 09 + 6 = 15.<br>2. Minit: 30 + 30 = 60 minit (1 jam).<br>3. Jumlah = Jam 1600.",
        options: ["Jam 1500", "Jam 1560", "Jam 1600", "Jam 1630"],
        ans: 2,
        explain: "0930 + 6 jam 30 minit = Jam 1600."
      },
      {
        q: "Latihan 5: Beza masa antara Bandar A (GMT+3) dan Bandar B (GMT+8) ialah berapa jam?",
        visual: "<div>Garis masa: <strong>+3</strong> &nbsp;→ +4 → +5 → +6 → +7 →&nbsp; <strong>+8</strong></div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Kedua-duanya di timur (+).<br>2. Tolakkan nilai zon: 8 − 3 = 5 jam.",
        options: ["3 jam", "5 jam", "8 jam", "11 jam"],
        ans: 1,
        explain: "8 − 3 = 5 jam perbezaan masa."
      }
    ],
    quiz: [
      { q: "Kuiz 1: Tukarkan 2 1/4 jam kepada minit.", options: ["125 minit", "135 minit", "145 minit", "215 minit"], ans: 1, explain: "120 minit + 15 minit = 135 minit." },
      { q: "Kuiz 2: Waktu di Malaysia (GMT+8) ialah 10:00 pagi. Pukul berapakah di Jakarta (GMT+7)?", options: ["9:00 pagi", "11:00 pagi", "8:00 pagi", "12:00 tengah hari"], ans: 0, explain: "Jakarta lewat 1 jam: 10:00 pagi − 1 jam = 9:00 pagi." },
      { q: "Kuiz 3: Hitung beza masa antara Zon GMT−2 dan Zon GMT+4.", options: ["2 jam", "4 jam", "6 jam", "8 jam"], ans: 2, explain: "Dari −2 ke +4 ialah 6 jam." },
      { q: "Kuiz 4: Nyatakan jam 2145 dalam sistem 12 jam.", options: ["9:45 pagi", "9:45 malam", "11:45 malam", "7:45 malam"], ans: 1, explain: "21 − 12 = 9, jadi 9:45 malam." },
      { q: "Kuiz 5: Perjalanan bas mengambil masa 4 jam 45 minit. Jika tiba jam 1400, pukul berapakah bas bertolak?", options: ["Jam 0915", "Jam 0945", "Jam 1015", "Jam 1845"], ans: 0, explain: "1400 − 4 jam 45 minit = Jam 0915." },
      { q: "Kuiz 6: 0.75 hari bersamaan dengan berapa jam?", options: ["12 jam", "15 jam", "18 jam", "20 jam"], ans: 2, explain: "0.75 × 24 jam = 18 jam." },
      { q: "Kuiz 7: Waktu di Perth sama dengan KL (GMT+8). Jika di KL jam 0630, pukul berapakah di Perth?", options: ["Jam 0530", "Jam 0630", "Jam 0730", "Jam 1830"], ans: 1, explain: "Zon masa sama (GMT+8), tetap Jam 0630." },
      { q: "Kuiz 8: Selesaikan: 3 jam 40 minit + 2 jam 35 minit = ?", options: ["5 jam 75 minit", "6 jam 15 minit", "6 jam 25 minit", "5 jam 15 minit"], ans: 1, explain: "5 jam 75 minit = 6 jam 15 minit." },
      { q: "Kuiz 9: Sydney (GMT+10) 2 jam lebih awal dari KL (GMT+8). Jika bola bermula jam 2000 di Sydney, pukul berapa di KL?", options: ["Jam 1800", "Jam 2200", "Jam 1900", "Jam 2100"], ans: 0, explain: "2000 − 2 jam = Jam 1800." },
      { q: "Kuiz 10: Berapa minitkah dalam 3.2 jam?", options: ["182 minit", "192 minit", "200 minit", "320 minit"], ans: 1, explain: "3.2 × 60 = 192 minit." }
    ]
  },
    ,{
    title: "Tajuk 5: Ukuran dan Sukatan",
    lessons: [
      {
        q: "Latihan 1: Kayu sepanjang 2.4 m dipotong kepada 4 bahagian sama panjang. Berapa cm setiap bahagian?",
        visual: "<div>1 m = <strong>100 cm</strong> &nbsp;|&nbsp; Tukar unit m kepada cm dahulu!</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 2.4 m × 100 = 240 cm.<br>2. Bahagi 4: 240 cm ÷ 4 = 60 cm.",
        options: ["6 cm", "60 cm", "0.6 cm", "600 cm"],
        ans: 1,
        explain: "2.4 m = 240 cm. 240 ÷ 4 = 60 cm setiap bahagian."
      },
      {
        q: "Latihan 2: Jisim 5 kampit beras yang sama ialah 12.5 kg. Berapakah jisim dalam gram (g) bagi 1 kampit beras?",
        visual: "<div>1 kg = <strong>1,000 g</strong> &nbsp;|&nbsp; Cari jisim 1 kampit dahulu, kemudian darab 1,000.</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 1 kampit = 12.5 kg ÷ 5 = 2.5 kg.<br>2. Tukar ke gram: 2.5 × 1,000 = 2,500 g.",
        options: ["250 g", "2,500 g", "25,000 g", "500 g"],
        ans: 1,
        explain: "12.5 kg ÷ 5 = 2.5 kg = 2,500 g."
      },
      {
        q: "Latihan 3: Isi padu air ialah 15 liter. Air itu dituang ke dalam 30 botol sama banyak. Berapa ml dalam setiap botol?",
        visual: "<div>1 liter = <strong>1,000 ml</strong> &nbsp;|&nbsp; 15 liter = <strong>15,000 ml</strong></div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 15 liter = 15,000 ml.<br>2. Bahagi 30 botol: 15,000 ÷ 30 = 500 ml.",
        options: ["50 ml", "500 ml", "5,000 ml", "200 ml"],
        ans: 1,
        explain: "15,000 ml ÷ 30 botol = 500 ml setiap botol."
      },
      {
        q: "Latihan 4: Panjang tali biru ialah 1 3/4 m. Tali merah pula 45 cm lebih panjang. Berapakah panjang tali merah dalam cm?",
        visual: "<div>1 3/4 m = <strong>100 cm + 75 cm = 175 cm</strong></div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 1 3/4 m = 175 cm.<br>2. Tambah 45 cm: 175 cm + 45 cm = 220 cm.",
        options: ["180 cm", "210 cm", "220 cm", "230 cm"],
        ans: 2,
        explain: "175 cm + 45 cm = 220 cm."
      },
      {
        q: "Latihan 5: Kereta guna 6 liter petrol untuk 72 km. Berapa liter petrol diperlukan untuk 120 km?",
        visual: "<div>Cari jarak untuk <strong>1 liter petrol</strong> dahulu: 72 km ÷ 6 liter = 12 km/liter!</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 1 liter = 72 ÷ 6 = 12 km.<br>2. Untuk 120 km: 120 ÷ 12 = 10 liter.",
        options: ["8 liter", "10 liter", "12 liter", "15 liter"],
        ans: 1,
        explain: "1 liter = 12 km, jadi 120 km ÷ 12 = 10 liter petrol."
      }
    ],
    quiz: [
      { q: "Kuiz 1: Tukarkan 3.6 km kepada meter.", options: ["360 m", "3,600 m", "36,000 m", "306 m"], ans: 1, explain: "3.6 × 1,000 = 3,600 m." },
      { q: "Kuiz 2: 4,250 g bersamaan dengan berapa kg?", options: ["0.425 kg", "4.25 kg", "42.5 kg", "4.025 kg"], ans: 1, explain: "4,250 ÷ 1,000 = 4.25 kg." },
      { q: "Kuiz 3: Jus 1.8 liter dikongsi sama banyak oleh 6 orang. Berapa ml setiap orang dapat?", options: ["30 ml", "300 ml", "3,000 ml", "180 ml"], ans: 1, explain: "1,800 ml ÷ 6 = 300 ml." },
      { q: "Kuiz 4: Hitung: 2.5 m + 140 cm = ? (dalam meter)", options: ["3.9 m", "16.5 m", "39 m", "2.64 m"], ans: 0, explain: "140 cm = 1.4 m. 2.5 m + 1.4 m = 3.9 m." },
      { q: "Kuiz 5: Jisim 8 biji epal yang sama ialah 1.2 kg. Berapa gram jisim sebiji epal?", options: ["15 g", "120 g", "150 g", "200 g"], ans: 2, explain: "1,200 g ÷ 8 = 150 g." },
      { q: "Kuiz 6: Pita sepanjang 4 1/2 m dipotong kepada kepingan 50 cm setiap satu. Berapa kepingan diperoleh?", options: ["8 keping", "9 keping", "10 keping", "45 keping"], ans: 1, explain: "450 cm ÷ 50 cm = 9 keping." },
      { q: "Kuiz 7: Baki air selepas 650 ml diminum daripada botol 2 liter ialah:", options: ["1,350 ml", "1,450 ml", "350 ml", "1,650 ml"], ans: 0, explain: "2,000 ml − 650 ml = 1,350 ml." },
      { q: "Kuiz 8: Jarak rumah ke sekolah ialah 1.75 km. Jika berulang-alik selama 5 hari, berapa km jumlah jaraknya?", options: ["8.75 km", "17.5 km", "15.5 km", "3.5 km"], ans: 1, explain: "Sehari ulang-alik = 3.5 km. 5 hari = 3.5 × 5 = 17.5 km." },
      { q: "Kuiz 9: Selesaikan: 5 kg 80 g − 2.4 kg = ? (dalam kg)", options: ["2.68 kg", "3.4 kg", "2.48 kg", "3.68 kg"], ans: 0, explain: "5.08 kg − 2.40 kg = 2.68 kg." },
      { q: "Kuiz 10: 12 cawan air masing-masing berisi 250 ml dituang ke dalam jag. Berapa liter jumlah air itu?", options: ["2.5 liter", "3 liter", "3.5 liter", "30 liter"], ans: 1, explain: "12 × 250 ml = 3,000 ml = 3 liter." }
    ]
  }
  ,{
    title: "Tajuk 6: Ruang",
    lessons: [
      {
        q: "Latihan 1: Cari jumlah sudut pedalaman bagi sebuah segi tiga dan sebuah segi empat tepat.",
        visual: "<div><strong>Segi Tiga</strong> = 180° &nbsp;|&nbsp; <strong>Segi Empat</strong> = 360° &nbsp;|&nbsp; <strong>Pentagon (5 sisi)</strong> = 540°</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Sudut pedalaman segi tiga = 180°.<br>2. Sudut pedalaman segi empat tepat = 360°.<br>3. Tambahkan kedua-duanya: 180° + 360° = 540°.",
        options: ["360°", "450°", "540°", "720°"],
        ans: 2,
        explain: "180° + 360° = 540°."
      },
      {
        q: "Latihan 2: Sebuah segi tiga sama sisi mempunyai panjang sisi 9 cm. Berapakah perimeternya?",
        visual: "<div><strong>Perimeter</strong> = Jumlah panjang semua sisi luar bentuk tersebut (3 sisi sama panjang).</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Segi tiga ada 3 sisi yang sama panjang (9 cm setiap satu).<br>2. Darabkan: 3 × 9 cm = 27 cm.",
        options: ["18 cm", "27 cm", "36 cm", "81 cm"],
        ans: 1,
        explain: "Perimeter = 9 cm + 9 cm + 9 cm = 27 cm."
      },
      {
        q: "Latihan 3: Hitung luas sebuah segi empat tepat dengan panjang 12 cm dan lebar 5 cm.",
        visual: "<div><strong>Luas Segi Empat</strong> = Panjang × Lebar</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Panjang = 12 cm, Lebar = 5 cm.<br>2. Darabkan: 12 cm × 5 cm = 60 cm².",
        options: ["17 cm²", "34 cm²", "60 cm²", "120 cm²"],
        ans: 2,
        explain: "Luas = 12 cm × 5 cm = 60 cm²."
      },
      {
        q: "Latihan 4: Sebuah segi tiga mempunyai tapak 10 cm dan tinggi 6 cm. Berapakah luas segi tiga itu?",
        visual: "<div><strong>Luas Segi Tiga</strong> = 1/2 × Tapak × Tinggi</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Darab tapak dengan tinggi: 10 cm × 6 cm = 60.<br>2. Bahagi 2: 60 ÷ 2 = 30 cm².",
        options: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"],
        ans: 1,
        explain: "1/2 × 10 cm × 6 cm = 30 cm²."
      },
      {
        q: "Latihan 5: Hitung isi padu sebuah kuboid dengan panjang 6 cm, lebar 4 cm, dan tinggi 5 cm.",
        visual: "<div><strong>Isi Padu Kuboid</strong> = Panjang × Lebar × Tinggi</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Darabkan ketiga-tiga ukuran: 6 cm × 4 cm × 5 cm.<br>2. 24 × 5 = 120 cm³.",
        options: ["15 cm³", "24 cm³", "60 cm³", "120 cm³"],
        ans: 3,
        explain: "Isi padu = 6 × 4 × 5 = 120 cm³."
      }
    ],
    quiz: [
      { q: "Kuiz 1: Berapakah bilangan sisi bagi sebuah heksagon sekata?", options: ["5 sisi", "6 sisi", "7 sisi", "8 sisi"], ans: 1, explain: "Heksagon mempunyai 6 sisi lurus." },
      { q: "Kuiz 2: Sebuah bulatan mempunyai jejari 7 cm. Berapakah panjang diameternya?", options: ["3.5 cm", "7 cm", "14 cm", "21 cm"], ans: 2, explain: "Diameter = 2 × jejari = 2 × 7 cm = 14 cm." },
      { q: "Kuiz 3: Cari perimeter sebuah segi empat sama yang bersisi 8 cm.", options: ["16 cm", "24 cm", "32 cm", "64 cm"], ans: 2, explain: "4 × 8 cm = 32 cm." },
      { q: "Kuiz 4: Hitung luas segi tiga dengan tapak 8 cm dan tinggi 5 cm.", options: ["13 cm²", "20 cm²", "40 cm²", "80 cm²"], ans: 1, explain: "1/2 × 8 × 5 = 20 cm²." },
      { q: "Kuiz 5: Sebuah kubus mempunyai sisi 4 cm. Berapakah isi padunya?", options: ["12 cm³", "16 cm³", "48 cm³", "64 cm³"], ans: 3, explain: "4 × 4 × 4 = 64 cm³." },
      { q: "Kuiz 6: Sudut tegak mempunyai nilai tepat berapa darjah?", options: ["45°", "90°", "180°", "360°"], ans: 1, explain: "Sudut tegak bernilai tepat 90°." },
      { q: "Kuiz 7: Dua sudut dalam sebuah segi tiga ialah 50° dan 60°. Cari sudut ketiga.", options: ["60°", "70°", "80°", "90°"], ans: 1, explain: "180° − 50° − 60° = 70°." },
      { q: "Kuiz 8: Luas segi empat tepat ialah 48 cm². Jika panjangnya 8 cm, berapakah lebarnya?", options: ["4 cm", "6 cm", "8 cm", "40 cm"], ans: 1, explain: "48 ÷ 8 = 6 cm." },
      { q: "Kuiz 9: Berapakah jumlah sudut pedalaman bagi sebuah pentagon (5 sisi)?", options: ["360°", "450°", "540°", "720°"], ans: 2, explain: "Pentagon boleh dibahagikan kepada 3 segi tiga: 3 × 180° = 540°." },
      { q: "Kuiz 10: Isi padu kuboid ialah 60 cm³. Jika panjang 5 cm dan lebar 3 cm, berapakah tingginya?", options: ["2 cm", "3 cm", "4 cm", "12 cm"], ans: 2, explain: "60 ÷ (5 × 3) = 60 ÷ 15 = 4 cm." }
    ]
  },
  {
    title: "Tajuk 7: Koordinat, Nisbah dan Kadaran",
    lessons: [
      {
        q: "Latihan 1: Titik P berada pada koordinat (3, 5). Berapakah jarak mengufuk (paksi-x) titik P dari asalan (0, 0)?",
        visual: "<div>Format Koordinat: <strong>(x , y)</strong> &nbsp;→&nbsp; <strong>x</strong> = Mengufuk (Kanan) | <strong>y</strong> = Mencancang (Atas)</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Dalam (3, 5), nombor pertama ialah x = 3.<br>2. Ini bermakna 3 unit ke kanan dari asalan.",
        options: ["3 unit", "5 unit", "8 unit", "2 unit"],
        ans: 0,
        explain: "Nilai x ialah 3, jadi jarak mengufuk dari asalan ialah 3 unit."
      },
      {
        q: "Latihan 2: Titik A berada di (2, 1). Jika titik A bergerak 4 unit ke kanan dan 3 unit ke atas, apakah koordinat baharunya?",
        visual: "<div>Ke kanan = <strong>Tambah pada x</strong> &nbsp;|&nbsp; Ke atas = <strong>Tambah pada y</strong></div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. x baharu = 2 + 4 = 6.<br>2. y baharu = 1 + 3 = 4.<br>3. Koordinat baharu = (6, 4).",
        options: ["(5, 5)", "(6, 4)", "(4, 6)", "(2, 4)"],
        ans: 1,
        explain: "(2 + 4, 1 + 3) = (6, 4)."
      },
      {
        q: "Latihan 3: Adam dan Raisya berkongsi RM 60 mengikut nisbah 2 : 3. Berapakah wang yang Raisya dapat?",
        visual: "<div>Jumlah = <strong>RM 60</strong> dibahagikan kepada <strong>5 bahagian sama besar</strong> (2 + 3)</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Jumlah bahagian = 2 + 3 = 5.<br>2. 1 bahagian = RM 60 ÷ 5 = RM 12.<br>3. Raisya ada 3 bahagian = 3 × RM 12 = RM 36.",
        options: ["RM 24", "RM 36", "RM 30", "RM 20"],
        ans: 1,
        explain: "1 bahagian = RM 12. Raisya mendapat 3 × RM 12 = RM 36."
      },
      {
        q: "Latihan 4: Permudahkan nisbah 18 : 24 kepada bentuk termudah.",
        visual: "<div>Bahagikan kedua-dua nombor <strong>18</strong> dan <strong>24</strong> dengan <strong>6</strong>.</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 18 ÷ 6 = 3.<br>2. 24 ÷ 6 = 4.",
        options: ["2 : 3", "3 : 4", "6 : 8", "9 : 12"],
        ans: 1,
        explain: "18 : 24 dipermudahkan menjadi 3 : 4."
      },
      {
        q: "Latihan 5: Harga 4 batang pen ialah RM 10. Berapakah harga bagi 6 batang pen yang sama?",
        visual: "<div>Cari harga <strong>1 batang pen</strong> dahulu (RM 10 ÷ 4), kemudian darab 6!</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Harga 1 pen = RM 10 ÷ 4 = RM 2.50.<br>2. Harga 6 pen = 6 × RM 2.50 = RM 15.",
        options: ["RM 12", "RM 14", "RM 15", "RM 16"],
        ans: 2,
        explain: "1 pen = RM 2.50, maka 6 pen = RM 15."
      }
    ],
    quiz: [
      { q: "Kuiz 1: Apakah koordinat bagi titik asalan pada satah Cartes?", options: ["(1, 1)", "(0, 0)", "(0, 1)", "(1, 0)"], ans: 1, explain: "Titik asalan sentiasa berada pada (0, 0)." },
      { q: "Kuiz 2: Cari jarak mencancang dari titik (2, 1) ke titik (2, 7).", options: ["2 unit", "5 unit", "6 unit", "8 unit"], ans: 2, explain: "7 − 1 = 6 unit mencancang." },
      { q: "Kuiz 3: Permudahkan nisbah 15 : 25.", options: ["1 : 5", "3 : 5", "5 : 3", "3 : 4"], ans: 1, explain: "Bahagikan kedua-dua nombor dengan 5 untuk mendapat 3 : 5." },
      { q: "Kuiz 4: Kongsi RM 45 dalam nisbah 2 : 3. Cari bahagian yang lebih kecil.", options: ["RM 15", "RM 18", "RM 27", "RM 9"], ans: 1, explain: "45 ÷ 5 = 9. Bahagian kecil = 2 × 9 = RM 18." },
      { q: "Kuiz 5: Jika 3 : 4 = x : 20, cari nilai x.", options: ["12", "15", "16", "24"], ans: 1, explain: "4 × 5 = 20, maka 3 × 5 = 15." },
      { q: "Kuiz 6: Titik K berada di (5, 4). Jika bergerak 2 unit ke kiri, apakah koordinat baharu?", options: ["(3, 4)", "(7, 4)", "(5, 2)", "(5, 6)"], ans: 0, explain: "Ke kiri tolak pada x: 5 − 2 = 3, jadi (3, 4)." },
      { q: "Kuiz 7: 3 biji epal berharga RM 6. Berapakah harga 7 biji epal?", options: ["RM 12", "RM 14", "RM 18", "RM 21"], ans: 1, explain: "1 epal = RM 2. 7 epal = 7 × RM 2 = RM 14." },
      { q: "Kuiz 8: Nisbah murid lelaki kepada perempuan ialah 3 : 5. Jika lelaki ada 12 orang, berapa orang perempuan?", options: ["15 orang", "20 orang", "24 orang", "32 orang"], ans: 1, explain: "3 × 4 = 12, maka perempuan = 5 × 4 = 20 orang." },
      { q: "Kuiz 9: Permudahkan nisbah 400 ml : 1 liter.", options: ["4 : 1", "2 : 5", "5 : 2", "1 : 4"], ans: 1, explain: "400 : 1000 dipermudahkan (bahagi 200) menjadi 2 : 5." },
      { q: "Kuiz 10: Jarak mengufuk antara titik (1, 3) dan (6, 3) ialah:", options: ["3 unit", "5 unit", "6 unit", "7 unit"], ans: 1, explain: "6 − 1 = 5 unit." }
    ]
  }
  ,{
    title: "Tajuk 8: Pengurusan Data dan Kebolehjadian",
    lessons: [
      {
        q: "Latihan 1: Diberi set data: 4, 7, 7, 9, 13. Apakah MOD bagi data ini?",
        visual: "<div><strong>Mod</strong> = Data yang paling <strong>KERAP</strong> muncul!</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Perhatikan kekerapan setiap nombor.<br>2. Nombor 7 muncul 2 kali (paling banyak).",
        options: ["4", "7", "8", "9"],
        ans: 1,
        explain: "Mod ialah 7 kerana ia muncul paling kerap (2 kali)."
      },
      {
        q: "Latihan 2: Cari MEDIAN bagi set nombor: 12, 5, 8, 15, 10.",
        visual: "<div><strong>Median</strong> = Nilai yang berada di <strong>TENGAH-TENGAH</strong> selepas disusun mengikut tertib!</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Susun dari kecil ke besar: 5, 8, 10, 12, 15.<br>2. Ambil nombor yang tepat di tengah = 10.",
        options: ["8", "10", "12", "15"],
        ans: 1,
        explain: "Susunan tertib: 5, 8, 10, 12, 15. Nilai tengah (median) ialah 10."
      },
      {
        q: "Latihan 3: Hitung MIN (purata) bagi markah berikut: 60, 70, 80, 90.",
        visual: "<div><strong>Min (Purata)</strong> = Jumlah Semua Nilai ÷ Bilangan Data</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Tambah semua: 60 + 70 + 80 + 90 = 300.<br>2. Bahagi dengan 4 ujian: 300 ÷ 4 = 75.",
        options: ["70", "75", "80", "300"],
        ans: 1,
        explain: "300 ÷ 4 = 75."
      },
      {
        q: "Latihan 4: Cari JULAT bagi data: 14, 22, 9, 30, 18.",
        visual: "<div><strong>Julat</strong> = Nilai Terbesar − Nilai Terkecil</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Nilai terbesar = 30.<br>2. Nilai terkecil = 9.<br>3. Julat = 30 − 9 = 21.",
        options: ["16", "21", "22", "39"],
        ans: 1,
        explain: "Julat = 30 − 9 = 21."
      },
      {
        q: "Latihan 5: Sebuah kotak mengandungi 8 guli merah dan 2 guli biru. Apakah kebolehjadian mengeluarkan guli MERAH?",
        visual: "<div><strong>Skala Kebolehjadian:</strong> Mustahil → Kecil Kemungkinan → Sama Kemungkinan → Besar Kemungkinan → Pasti</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Guli merah (8) jauh lebih banyak daripada biru (2), tetapi masih ada guli biru.<br>2. Maka, kebolehjadiannya ialah Besar Kemungkinan.",
        options: ["Mustahil", "Kecil kemungkinan", "Besar kemungkinan", "Pasti"],
        ans: 2,
        explain: "Kerana 8 daripada 10 guli berwarna merah, peluangnya ialah besar kemungkinan."
      }
    ],
    quiz: [
      { q: "Kuiz 1: Cari mod bagi: 3, 5, 3, 8, 9, 3, 5.", options: ["3", "5", "8", "9"], ans: 0, explain: "Nombor 3 muncul 3 kali (paling kerap)." },
      { q: "Kuiz 2: Hitung julat bagi: 45, 12, 60, 28, 33.", options: ["12", "32", "48", "60"], ans: 2, explain: "60 − 12 = 48." },
      { q: "Kuiz 3: Cari median bagi: 20, 14, 18, 25, 16.", options: ["16", "18", "20", "25"], ans: 1, explain: "Susunan tertib: 14, 16, 18, 20, 25. Tengah = 18." },
      { q: "Kuiz 4: Hitung min bagi: 10, 15, 20.", options: ["10", "15", "20", "45"], ans: 1, explain: "(10 + 15 + 20) ÷ 3 = 45 ÷ 3 = 15." },
      { q: "Kuiz 5: Seekor kucing melahirkan anak lembu. Apakah kebolehjadian peristiwa ini?", options: ["Mustahil", "Kecil kemungkinan", "Sama kemungkinan", "Pasti"], ans: 0, explain: "Peristiwa yang tidak mungkin berlaku ialah mustahil." },
      { q: "Kuiz 6: Lambungan duit syiling adil mendapat 'Kepala'. Apakah kebolehjadiannya?", options: ["Mustahil", "Kecil kemungkinan", "Sama kemungkinan", "Pasti"], ans: 2, explain: "Peluang 1 daripada 2 (50%-50%) ialah sama kemungkinan." },
      { q: "Kuiz 7: Satu carta pai mempunyai sudut 90° untuk Sukan Bola Sepak. Apakah peratusan murid yang memilihnya?", options: ["20%", "25%", "50%", "90%"], ans: 1, explain: "90° / 360° = 1/4 = 25%." },
      { q: "Kuiz 8: Min bagi 4 nombor ialah 12. Berapakah jumlah keempat-empat nombor itu?", options: ["3", "16", "36", "48"], ans: 3, explain: "Jumlah = Min × Bilangan = 12 × 4 = 48." },
      { q: "Kuiz 9: Dalam kotak ada 10 biji epal merah sahaja. Apakah kebolehjadian mengambil sebiji epal merah?", options: ["Besar kemungkinan", "Sama kemungkinan", "Pasti", "Mustahil"], ans: 2, explain: "Semua buah ialah epal merah, jadi ia pasti berlaku." },
      { q: "Kuiz 10: Cari median bagi nombor genap: 4, 6, 10, 12. (Petunjuk: Cari purata dua nombor di tengah)", options: ["6", "8", "10", "16"], ans: 1, explain: "Dua nombor tengah ialah 6 dan 10. (6 + 10) ÷ 2 = 8." }
    ]
  }
];



