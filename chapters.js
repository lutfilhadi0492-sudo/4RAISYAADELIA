const textbook = [
  {
    title: "Bab 1: Nisbah dan Kadaran",
    lessons: [
      {
        q: "Latihan 1: Adam dan Raisya berkongsi RM 60 mengikut nisbah 2 : 3. Berapakah wang yang Raisya dapat?",
        visual: `
          <div>Jumlah = <strong>RM 60</strong> dibahagikan kepada <strong>5 bahagian sama besar</strong> (2 + 3)</div>
          <div class="bar-row">
            <div class="seg" style="background:#38bdf8; color:#0f172a;">Adam</div>
            <div class="seg" style="background:#38bdf8; color:#0f172a;">Adam</div>
            <div class="seg" style="background:#a855f7;">Raisya</div>
            <div class="seg" style="background:#a855f7;">Raisya</div>
            <div class="seg" style="background:#a855f7;">Raisya</div>
          </div>
        `,
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Tambah semua bahagian nisbah: 2 + 3 = 5 bahagian.<br>2. Cari nilai untuk 1 bahagian: RM 60 ÷ 5 = RM 12.<br>3. Raisya ada 3 bahagian: 3 × RM 12.",
        options: ["RM 24", "RM 36", "RM 30", "RM 20"],
        ans: 1,
        explain: "1 bahagian = RM 12. Raisya mendapat 3 bahagian, jadi 3 × RM 12 = RM 36."
      },
      {
        q: "Latihan 2: Permudahkan nisbah 18 : 24 kepada bentuk termudah.",
        visual: "<div>Bahagikan kedua-dua nombor <strong>18</strong> dan <strong>24</strong> dengan nombor sepunya terbesar (6).</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 18 ÷ 6 = 3.<br>2. 24 ÷ 6 = 4.",
        options: ["2 : 3", "3 : 4", "6 : 8", "9 : 12"],
        ans: 1,
        explain: "Apabila kedua-dua nombor dibahagikan dengan 6, nisbah termudahnya ialah 3 : 4."
      },
      {
        q: "Latihan 3: Bancuhan air menggunakan 2 cawan sirap untuk 5 cawan air. Jika guna 10 cawan sirap, berapa cawan air diperlukan?",
        visual: "<div>Sirap <strong>2 : 5</strong> Air &nbsp;→&nbsp; <strong>10 : ?</strong> (Darab kedua-duanya dengan 5)</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Sirap bertambah 5 kali ganda (10 ÷ 2 = 5).<br>2. Darabkan sukatan air dengan 5 juga: 5 × 5.",
        options: ["15 cawan", "20 cawan", "25 cawan", "50 cawan"],
        ans: 2,
        explain: "5 × 5 = 25 cawan air diperlukan supaya rasa air tetap sama."
      },
      {
        q: "Latihan 4: Dalam sebuah kelas seramai 35 orang murid, nisbah murid lelaki kepada perempuan ialah 3 : 4. Berapakah bilangan murid lelaki?",
        visual: "<div>Jumlah murid = <strong>35 orang</strong> | Jumlah bahagian = <strong>3 + 4 = 7</strong></div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. 1 bahagian = 35 ÷ 7 = 5 orang murid.<br>2. Murid lelaki ada 3 bahagian = 3 × 5.",
        options: ["12 orang", "15 orang", "20 orang", "21 orang"],
        ans: 1,
        explain: "1 bahagian = 5 orang. Murid lelaki = 3 × 5 = 15 orang."
      },
      {
        q: "Latihan 5: Ali dan Sara berkongsi pelekat mengikut nisbah 4 : 7. Sara mendapat 18 keping LEBIH daripada Ali. Berapakah pelekat Ali?",
        visual: "<div>Sara ada <strong>3 bahagian lebih</strong> (7 − 4 = 3) yang bersamaan dengan <strong>18 pelekat</strong>.</div>",
        guide: "<strong>🧭 Langkah Penyelesaian:</strong><br>1. Beza bahagian = 7 − 4 = 3 bahagian.<br>2. 1 bahagian = 18 ÷ 3 = 6 pelekat.<br>3. Ali ada 4 bahagian = 4 × 6.",
        options: ["18 keping", "24 keping", "30 keping", "42 keping"],
        ans: 1,
        explain: "1 bahagian = 6 pelekat. Ali ada 4 × 6 = 24 keping pelekat."
      }
    ],
    quiz: [
      { q: "Kuiz 1: Permudahkan nisbah 12 : 16.", options: ["2 : 3", "3 : 4", "4 : 6", "6 : 8"], ans: 1, explain: "Bahagi kedua-dua nombor dengan 4 untuk mendapat 3 : 4." },
      { q: "Kuiz 2: Bahagikan RM 45 mengikut nisbah 2 : 3. Cari bahagian yang lebih kecil.", options: ["RM 15", "RM 18", "RM 27", "RM 9"], ans: 1, explain: "45 ÷ 5 = 9. Bahagian kecil = 2 × 9 = RM 18." },
      { q: "Kuiz 3: Permudahkan nisbah 14 guli merah kepada 21 guli biru.", options: ["2 : 3", "3 : 2", "7 : 10", "14 : 21"], ans: 0, explain: "Bahagi kedua-dua nombor dengan 7 untuk mendapat 2 : 3." },
      { q: "Kuiz 4: Jika 3 : 5 = x : 25, cari nilai x.", options: ["10", "12", "15", "20"], ans: 2, explain: "5 × 5 = 25, maka 3 × 5 = 15." },
      { q: "Kuiz 5: Dua nombor dalam nisbah 5 : 2 mempunyai hasil tambah 49. Cari nombor yang lebih besar.", options: ["14", "25", "35", "40"], ans: 2, explain: "49 ÷ 7 = 7. Nombor besar = 5 × 7 = 35." },
      { q: "Kuiz 6: 3 biji telur digunakan untuk membuat 12 keping penkek. Berapa biji telur untuk 20 keping penkek?", options: ["4 biji", "5 biji", "6 biji", "8 biji"], ans: 1, explain: "1 biji telur untuk 4 penkek. 20 ÷ 4 = 5 biji telur." },
      { q: "Kuiz 7: Permudahkan nisbah 500 g : 2 kg. (Petunjuk: Tukar kg kepada g dahulu)", options: ["250 : 1", "1 : 4", "5 : 2", "1 : 40"], ans: 1, explain: "2 kg = 2000 g. Nisbah 500 : 2000 = 1 : 4." },
      { q: "Kuiz 8: Ben dan Sam berkongsi kad mengikut nisbah 3 : 8. Sam mendapat 25 kad lebih daripada Ben. Berapakah kad Ben?", options: ["15 kad", "20 kad", "25 kad", "40 kad"], ans: 0, explain: "Beza 5 bahagian = 25 → 1 bahagian = 5. Ben = 3 × 5 = 15 kad." },
      { q: "Kuiz 9: Sudut dalam sebuah segi tiga mengikut nisbah 1 : 2 : 3. Cari sudut paling besar. (Jumlah sudut segi tiga = 180°)", options: ["60°", "90°", "120°", "30°"], ans: 1, explain: "180° ÷ 6 = 30°. Sudut terbesar = 3 × 30° = 90°." },
      { q: "Kuiz 10: Reben sepanjang 72 cm dipotong mengikut nisbah 4 : 5. Cari panjang bahagian yang lebih pendek.", options: ["32 cm", "36 cm", "40 cm", "28 cm"], ans: 0, explain: "72 ÷ 9 = 8 cm. Bahagian pendek = 4 × 8 = 32 cm." }
    ]
  }
];
