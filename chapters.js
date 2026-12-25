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
];
