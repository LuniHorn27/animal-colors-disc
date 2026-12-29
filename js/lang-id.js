/* 印尼文文字（測驗與報告）。結構和中文原文相同，選這個語言時才載入。
   改中文後要同時更新這裡，再執行 node tests/lang-src/update.mjs id 記下對應的中文版本。 */
window.DISC_LANG_ID = {
 "code": "id",
 "htmlLang": "id",
 "locale": "id-ID",
 "dateOpts": {
  "day": "numeric",
  "month": "short",
  "year": "numeric"
 },
 "lblSep": "-",
 "labelSep": ": ",
 "labelMax": 40,
 "colon": ":",
 "colonGap": " ",
 "listSep": ", ",
 "metaSep": "   ",
 "animal": {
  "D": "Harimau",
  "I": "Merak",
  "S": "Koala",
  "C": "Burung Hantu"
 },
 "ui": {
  "site.title": "Hewan Apa dalam Diri Anda? | Tes Gaya Perilaku DISC",
  "site.desc": "Setiap orang punya Harimau, Merak, Koala, dan Burung Hantu dalam dirinya, hanya kadarnya yang berbeda. 46 pertanyaan, sekitar 5–10 menit, untuk menemukan hewan dalam diri Anda.",
  "bar.brand": "Hewan Apa dalam Diri Anda?",
  "bar.nav": "Navigasi situs",
  "bar.disc": "Tentang Tes Gaya Perilaku DISC",
  "bar.qmode": "Tampilkan semua pertanyaan",
  "bar.theme": "Mode gelap",
  "bar.share": "Bagikan tes ini ke teman",
  "menu.btn": "Menu",
  "menu.account": "Akun",
  "menu.signin": "Masuk dengan Google",
  "menu.signinSub": "Lihat hasil Anda di perangkat mana pun",
  "menu.settings": "Pengaturan",
  "menu.on": "Aktif",
  "menu.off": "Nonaktif",
  "bar.lang": "Bahasa",
  "lang.fail": "Bahasa ini sedang tidak tersedia. Menampilkan bahasa Mandarin.／This language is unavailable right now. Showing Chinese.",
  "peer.title": "Lihat Diri dari Sudut Lain",
  "peer.new": "Baru",
  "tab.nav": "Ganti hasil",
  "tab.mine": "Hasil saya",
  "tab.others": "Kata orang lain",
  "tab.invited": "Sudah diundang",
  "tab.replies": "{n} balasan",
  "tab.replies.one": "{n} balasan",
  "none.tPhone": "Tidak ada hasil tes di ponsel ini",
  "none.tPc": "Tidak ada hasil tes di komputer ini",
  "none.b": "Hasil Anda hanya tersimpan di ponsel atau komputer tempat Anda mengerjakan tes. Jika dulu Anda sudah masuk dan menyimpannya, silakan masuk untuk membukanya. Anda juga bisa mengerjakan tes lagi di sini.",
  "none.bIn": "Anda sudah masuk. Buka hasil yang tersimpan di \"Hasil saya sebelumnya\", atau kerjakan tes lagi di sini.",
  "none.bOff": "Hasil Anda hanya tersimpan di ponsel atau komputer tempat Anda mengerjakan tes. Buka di perangkat itu, atau kerjakan tes lagi di sini.",
  "none.quiz": "Kerjakan tes lagi",
  "none.peer": "Kembali ke Kata orang lain",
  "peer.self": "Menurut Anda sendiri",
  "peer.others": "Kata orang lain",
  "peer.wait": "Menunggu balasan",
  "peer.q": "Anda menggambarkan diri sebagai {ak}. Apakah teman-teman melihat Anda seperti itu juga?",
  "peer.p": "Menurut \"Jendela Johari\", sebuah teori psikologi, masukan dari orang lain membantu kita mengenal diri dengan lebih utuh. Undang teman, keluarga, guru, atau siapa pun yang Anda percaya untuk mengisi tes singkat selama 2–3 menit, lalu lihat diri Anda \"dari sudut lain\".",
  "peer.btn": "Lihat saya di mata orang lain",
  "peer.cmp": "Lihat perbandingannya",
  "peer.hint": "Anda bisa mengundang orang setelah jawaban Anda terkirim.",
  "peer.teaser": "Apakah orang lain juga melihat Anda sebagai {a}? ↓",
  "peer.hist.see": "Lihat saya di mata orang lain ({n} balasan) ›",
  "peer.hist.see.one": "Lihat saya di mata orang lain ({n} balasan) ›",
  "peer.hist.go": "Lihat saya di mata orang lain ›",
  "home.h1": "Hewan Apa dalam Diri Anda?",
  "home.intro": "Tes ini didasarkan pada teori DISC yang diperkenalkan psikolog William Marston pada tahun 1928. Teori ini membagi gaya perilaku menjadi empat kecenderungan, masing-masing diwakili seekor hewan.",
  "home.tcode.D": "D Dominasi",
  "home.tcode.I": "I Pengaruh",
  "home.tcode.S": "S Stabilitas",
  "home.tcode.C": "C Ketelitian",
  "home.p1": "Keempat hewan ini ada dalam diri setiap orang, hanya kadarnya yang berbeda. Tidak ada tipe yang lebih baik; masing-masing punya kelebihan dan titik buta.",
  "home.p2": "46 pertanyaan, sekitar 5–10 menit. Ikuti naluri dan pilih yang paling sesuai dengan diri Anda, bukan yang Anda harapkan.",
  "sc.hint": "Pilih yang biasanya Anda lakukan",
  "sc.kbd": "Bisa juga menjawab dengan tombol angka 1–4",
  "sc.aria": "Pilih yang paling mirip dengan Anda",
  "vs.fixed": "Skor adalah persentase seberapa sering Anda memilih cara bertindak hewan itu. Keempatnya berjumlah sekitar 100, jadi rata-rata setiap orang adalah 25. Skor menunjukkan porsi keempat hewan dalam diri Anda, bukan kemampuan, juga bukan soal baik atau buruk.",
  "home.p3": "Setelah selesai, Anda mendapat laporan pribadi gratis: hewan dalam diri Anda, grafik empat kecenderungan, serta saran komunikasi dan karier.",
  "home.note": "Catatan: Hasil ini hanya untuk referensi dan bukan nilai kemampuan Anda. Jawaban Anda akan disimpan untuk menyempurnakan tes dan sistem, dan tidak dipakai untuk tujuan lain. ",
  "home.see": "Baca ",
  "home.privacy": "Kebijakan Privasi",
  "home.end": ".",
  "home.consent": "Saya mengerti bahwa hasil ini hanya untuk referensi, dan saya setuju jawaban saya disimpan.",
  "home.needAgree": "Centang dulu kotak di atas, lalu ketuk tombolnya lagi.",
  "home.start": "Mulai tes",
  "home.resume": "Lanjutkan yang tadi",
  "home.viewResult": "Lihat hasil saya",
  "home.myResults": "Hasil saya sebelumnya",
  "home.other": "Lihat hasil saya yang lain",
  "home.otherGo": "Lanjutkan tes yang lain",
  "gate.label": "Kelas yang akan Anda ikuti",
  "gate.result": "Anda pernah mengerjakan tes di perangkat ini. Hasil itu <b>tidak dihitung untuk kelas ini</b>, jadi silakan kerjakan lagi untuk kelas ini.",
  "gate.progress": "Ada tes yang belum selesai di perangkat ini. Tes itu <b>tidak dihitung untuk kelas ini</b>, jadi silakan mulai dari awal untuk kelas ini.",
  "gate.keep": "46 pertanyaan, sekitar 5–10 menit. Jawaban Anda sebelumnya tetap tersimpan.",
  "gate.start": "Mulai tes untuk kelas ini",
  "gate.old": "Lihat hasil sebelumnya saja",
  "gate.resume": "Lanjutkan tes sebelumnya",
  "class.ok": "Kelas: {name}",
  "class.notOpen": "Kegiatan ini belum dimulai. Tunggu sampai pengajar mempersilakan Anda mulai.",
  "class.closed": "Kegiatan ini sudah berakhir. Jika masih perlu mengerjakan tes, silakan hubungi pengajar Anda.",
  "class.bad": "Tautan kegiatan ini bermasalah. Silakan hubungi pengajar Anda.",
  "rd.title": "Mulai dari awal?",
  "rd.progress": "Anda sudah menjawab {n} pertanyaan. Jika mulai dari awal, jawaban itu akan dihapus dan tes kembali ke pertanyaan 1. Ini tidak bisa dibatalkan.",
  "rd.progress.one": "Anda sudah menjawab 1 pertanyaan. Jika mulai dari awal, jawaban itu akan dihapus dan tes kembali ke pertanyaan 1. Ini tidak bisa dibatalkan.",
  "rd.result": "Jika mulai dari awal, hasil yang tersimpan di browser ini akan dihapus. Ini tidak bisa dibatalkan. Jika ingin menyimpannya, buka \"Lihat hasil saya\" dan simpan gambar hasilnya dulu.",
  "quiz.count": "Pertanyaan {n} dari {total}",
  "quiz.countList": "{n} dari {total} terjawab",
  "quiz.hint": "Ikuti naluri pertama Anda",
  "quiz.pct": "{p}% selesai",
  "quiz.time": "Waktu {t}",
  "quiz.optsAria": "Seberapa sesuai dengan diri Anda",
  "quiz.prev": "Sebelumnya",
  "quiz.kbd": "Anda juga bisa menjawab dengan tombol angka 1–5",
  "quiz.next": "Berikutnya",
  "quiz.demo": "Demo: isi otomatis (untuk pengujian)",
  "quiz.missToast": "Pertanyaan {n} belum dijawab.",
  "quiz.qn": "Pertanyaan {n}",
  "quiz.miss": "Belum dijawab",
  "quiz.err": "{n} pertanyaan belum dijawab. Kami arahkan Anda ke pertanyaan {q}.",
  "quiz.err.one": "1 pertanyaan belum dijawab. Kami arahkan Anda ke pertanyaan {q}.",
  "blind.h": "Ikuti naluri: pilih gambaran yang paling mirip dengan Anda",
  "info.h": "Tentang Anda",
  "info.name": "Nama",
  "info.emailHint": "Jika ingin menerima tes psikologi lainnya nanti, silakan tinggalkan email Anda.",
  "info.age": "Kelompok usia",
  "info.gender": "Jenis kelamin",
  "info.edu": "Pendidikan",
  "info.job": "Status pekerjaan",
  "info.jobOther": "Lainnya, sebutkan",
  "info.school": "Sekolah atau kampus (sekarang atau terakhir)",
  "info.major": "Jurusan (sekarang atau terakhir)",
  "info.choose": "Pilih salah satu",
  "fu.legend": "Ingin mengenal diri lebih jauh?",
  "fu.want": "Saya ingin tahu arah karier yang cocok, atau dibantu konsultan memahami hasil ini lebih dalam.",
  "fu.more": "Jika berminat, silakan tinggalkan kontak Anda.",
  "fu.phone": "Telepon",
  "line.text": "Jika berminat, silakan bergabung di LINE resmi kami:",
  "err.email": "Alamat email ini tampaknya belum lengkap. Contoh: name@example.com. Boleh juga dikosongkan.",
  "err.name": "Isi nama Anda.",
  "err.pick": "Pilih salah satu.",
  "err.fill": "Isi kolom ini.",
  "err.phone": "Nomor telepon ini tampaknya belum lengkap. Contoh: 0912-345-678. Boleh juga dikosongkan.",
  "err.line": "ID LINE terdiri dari 4–20 huruf, angka, atau . _ -. Anda bisa menemukannya di profil LINE. Boleh juga dikosongkan.",
  "info.next": "Lihat hasil saya",
  "info.sending": "Mengirim jawaban…",
  "info.wait": "Biasanya hanya beberapa detik. Jangan tutup halaman ini.",
  "hd.title": "Kembali ke halaman utama?",
  "hd.progress": "Progres Anda tersimpan di browser ini. Nanti, pilih \"Lanjutkan yang tadi\" di halaman utama untuk meneruskan dari pertanyaan terakhir.",
  "hd.progressStay": "Lanjut mengerjakan",
  "hd.result": "Hasil Anda tersimpan di browser ini. Nanti, pilih \"Lihat hasil saya\" di halaman utama untuk membukanya lagi. Jika Anda mengerjakan tes lagi, hasil ini akan diganti yang baru.",
  "hd.resultStay": "Tetap di halaman ini",
  "nav.home": "Kembali ke halaman utama",
  "hd.leaveTitle": "Tinggalkan tes?",
  "hd.leave": "Tinggalkan tes",
  "chart.up": "Proaktif",
  "chart.down": "Menyesuaikan diri",
  "chart.left": "Fokus pada tugas",
  "chart.right": "Fokus pada orang",
  "chart.aria": "Grafik empat arah DISC: {list}. Rata-rata Anda: {avg}",
  "score.item": "{lbl} {n}",
  "vs.cham": "Keempat skor Anda sangat berdekatan. Tidak ada hewan yang jauh lebih menonjol atau jauh lebih jarang muncul, jadi Anda bisa berganti gaya sesuai situasi.",
  "vs.dash": "Garis putus-putus adalah rata-rata keempat hewan Anda ({avg}), untuk membandingkan mana yang lebih tinggi atau lebih rendah.",
  "vs.habit": "Rata-rata yang tinggi atau rendah tidak menunjukkan kemampuan, juga bukan soal baik atau buruk. Ini tergantung kebiasaan menjawab (misalnya, jika sering memilih \"Sangat sesuai\", rata-rata Anda akan lebih tinggi).",
  "vs.above": "<b>Di atas rata-rata</b>: {list}. Lebih dekat dengan gaya perilaku Anda; muncul alami tanpa usaha khusus.",
  "vs.equal": "<b>Sama dengan rata-rata</b>: {list}. Sesekali muncul, tetapi bukan gaya utama Anda.",
  "vs.below": "<b>Di bawah rata-rata</b>: {list}. Gaya yang lebih jarang Anda tunjukkan. Bukan tidak bisa, hanya butuh usaha lebih.",
  "donut.n2": "Makin besar porsinya, makin kuat hewan itu dalam diri Anda.",
  "donut.single": "Porsi {lbl} paling besar, jadi inilah hewan dalam diri Anda.",
  "donut.two": "Porsi {a} dan {b} paling besar dan sangat berdekatan, jadi keduanya adalah hewan dalam diri Anda.",
  "donut.cham": "Porsi keempat hewan hampir sama, jadi Anda adalah Bunglon.",
  "res.chamShort": "Bunglon",
  "res.plusShort": " + ",
  "res.plusMark": "+",
  "res.plusTitle": " + ",
  "res.cham": "Bunglon (Seimbang)",
  "res.tfull": "{lbl}",
  "sub.combo": "Perpaduan {ab}",
  "sub.diag": "Pasangan Berlawanan {ab}",
  "prom.high": "Dari keempat hewan Anda, {a} paling menonjol, jauh di atas yang lain.",
  "prom.mid": "Dari keempat hewan Anda, {a} paling menonjol, dan {b} juga ikut berperan.",
  "prom.low": "Dari keempat hewan Anda, {a} hanya sedikit di atas {b}, dan keduanya terlihat jelas.",
  "donut.center": "Hewan Anda",
  "donut.aria": "Komposisi hewan: {list}",
  "pct.item": "{lbl} {n}%",
  "bars.aria": "{list}. Maksimum 100. Rata-rata Anda: {avg}",
  "avg.short": "Rata-rata Anda {avg}",
  "fold.more": ", dan lainnya ({n} topik)",
  "fold.title": "Analisis lengkap",
  "fold.open": "Ketuk untuk melihat analisis lengkap",
  "fold.close": "Sembunyikan analisis",
  "sec.core": "Sifat utama",
  "sec.good": "Kelebihan Anda",
  "sec.blind": "Kemungkinan titik buta",
  "sec.tension": "Tarik-menarik antara dua sifat",
  "sec.comm": "Cara Anda berkomunikasi",
  "sec.commTip": "Untuk orang di sekitar Anda",
  "sec.stress": "Anda saat tertekan",
  "sec.stressTip": "Satu saran kecil",
  "sec.env": "Lingkungan dan arah kerja yang cocok",
  "sec.jobs": "Pilihan arah (hanya untuk referensi)",
  "sec.tips": "Cara bergaul dengan hewan lain",
  "sec.note": "Tentang hasil ini",
  "disclaimer": "Isi di atas hanya untuk mengenal diri, bukan nilai kemampuan Anda.",
  "meta.n": "{n} pertanyaan terjawab",
  "meta.time": "Waktu pengerjaan: {d}",
  "meta.date": "Selesai pada {date}",
  "dur.ms": "{m} mnt {s} dtk",
  "dur.s": "{s} dtk",
  "res.analyzing": "Menganalisis jawaban Anda…",
  "sync.sending": "Mengirim jawaban…",
  "sync.sent": "Jawaban Anda sudah terkirim. Terima kasih sudah ikut serta.",
  "sync.pending": "Jawaban Anda belum terkirim (koneksi mungkin tidak stabil). Hasil Anda tidak terpengaruh. Jawaban akan dikirim otomatis saat halaman ini dimuat ulang atau dibuka lagi.",
  "sync.rejected": "Jawaban Anda tidak bisa dikirim, tetapi hasil Anda tidak terpengaruh.",
  "sync.banner": "Jawaban Anda belum terkirim. Halaman ini akan terus mencoba. Jangan tutup halaman ini dulu.",
  "sync.bannerSent": "Jawaban Anda sudah terkirim. Terima kasih.",
  "sync.retry": "Kirim lagi",
  "sync.retrying": "Mengirim…",
  "warn.mid": "Anda memilih \"Netral\" untuk sebagian besar pertanyaan, jadi hasil ini kurang bisa diandalkan. Untuk hasil yang lebih akurat, Anda bisa mengerjakan tes lagi dan lebih banyak memilih \"Cukup sesuai\" atau \"Kurang sesuai\".",
  "warn.fast": "Kali ini Anda menjawab cukup cepat, atau memilih jawaban yang sama berkali-kali, jadi hasilnya mungkin tidak akurat.",
  "again": "Mulai dari awal",
  "again.confirm": "Jika mulai dari awal, hasil ini akan dihapus dan tidak bisa dikembalikan. Sebaiknya simpan gambar hasilnya dulu.",
  "again.keep": "Simpan hasil saya",
  "again.ok": "Hapus dan mulai lagi",
  "share.btn": "Bagikan gambar",
  "rate.1": "Tidak mirip sama sekali",
  "rate.2": "Kurang mirip",
  "rate.3": "Di tengah-tengah",
  "rate.4": "Agak mirip",
  "rate.5": "Sangat mirip",
  "rate.h": "Apakah analisis ini terasa seperti Anda?",
  "rate.p": "Ketuk salah satu untuk membantu membuat tes ini lebih akurat.",
  "rate.thanks": "Terima kasih atas masukan Anda!",
  "menu.feedback": "Masukan",
  "menu.feedbackSub": "Baik atau buruk, kami ingin mendengarnya",
  "footer.label": "Tautan di bagian bawah",
  "footer.privacy": "Kebijakan Privasi",
  "footer.feedback": "Masukan",
  "footer.contact": "Hubungi kami",
  "footer.lab": "LumineerLab",
  "fb.back": "Tutup masukan",
  "fb.close": "Tutup",
  "fb.h": "Masukan",
  "fb.sub": "Tulis beberapa kata dan bantu tes ini jadi lebih keren! Pesan semangat yang konyol pun membuat kami senang!",
  "fb.max": "(maksimal 3)",
  "fb.fav.q": "Bagian mana yang paling Anda suka?",
  "fb.linked": "Penilaian Anda dari halaman hasil sudah terisi. Ketuk untuk mengubahnya.",
  "fb.fav.a": "Analisis",
  "fb.fav.b": "Grafik dan fitur",
  "fb.f1": "Sifat utama",
  "fb.f2": "Kelebihan Anda",
  "fb.f3": "Kemungkinan titik buta",
  "fb.f4": "Cara Anda berkomunikasi",
  "fb.f5": "Anda saat stres",
  "fb.f6": "Lingkungan dan arah kerja yang cocok",
  "fb.f7": "Bergaul dengan hewan lain",
  "fb.f8": "Grafik komposisi hewan",
  "fb.f9": "Skor keempat hewan",
  "fb.f10": "Berbagi sebagai gambar",
  "fb.f11": "Lihat Diri dari Sudut Lain",
  "fb.help.q": "Setelah tes ini, apa yang membantu Anda?",
  "fb.h1": "Memahami gaya perilaku dan cara saya mengambil keputusan (misalnya lebih fokus pada tugas atau orang, lebih proaktif atau lebih menyesuaikan diri)",
  "fb.h2": "Mendapat gagasan baru tentang arah masa depan (misalnya jurusan atau budaya kerja yang bisa dijajaki)",
  "fb.h3": "Melihat kelebihan saya dengan lebih jelas dan jadi lebih percaya diri",
  "fb.h4": "Berkomunikasi dan bekerja sama lebih baik dengan orang yang berbeda kepribadian",
  "fb.h5": "Menyadari kelemahan dan titik buta yang biasanya terlewat",
  "fb.h6": "Melihat diri lewat mata teman dan mendapat gambaran yang lebih utuh",
  "fb.rec.q": "Apakah Anda akan merekomendasikan tes ini kepada teman?",
  "fb.rec.aria": "Kemungkinan merekomendasikan, 1 sampai 10",
  "fb.rec.lo": "1  Tidak sama sekali",
  "fb.rec.hi": "Pasti  10",
  "fb.rec.hint": "Geser ke kiri atau kanan untuk memilih skor",
  "fb.msg.q": "Hal yang ingin Anda sampaikan",
  "fb.opt": "(opsional)",
  "fb.msg.hint": "Apa yang Anda suka, apa yang terasa aneh, atau fitur yang Anda harapkan. Sampaikan saja.",
  "fb.email.q": "Alamat email",
  "fb.email.hint": "Tinggalkan kontak jika Anda ingin dibalas atau mendapat kabar tentang tes psikologi berikutnya.",
  "fb.email.placeholder": "Masukkan email Anda (opsional)",
  "fb.send": "Kirim",
  "fb.sending": "Mengirim…",
  "fb.fail": "Belum terkirim. Silakan coba lagi sebentar lagi.",
  "fb.need": "Tulis beberapa kata atau isi email dulu, lalu kirim.",
  "fb.thanks.h": "Sudah kami terima, terima kasih atas masukan Anda!",
  "fb.thanks.p": "Masukan Anda akan kami pertimbangkan untuk terus menyempurnakan tes ini",
  "res.eyebrow": "Hewan Anda",
  "res.none": "Belum cukup untuk disimpulkan",
  "res.noneOne": "Skor keempat kecenderungan Anda persis sama, jadi kami belum bisa melihat mana yang menonjol. Sebaiknya kerjakan tes lagi dan jawab sesuai keseharian Anda.",
  "res.tentative": " (sementara)",
  "res.secondary": "Sekunder: {lbl}. {sub}",
  "seg.aria": "Cara menampilkan hasil",
  "seg.brand": "Hewan dalam diri",
  "seg.data": "Data rinci",
  "card.donut": "Komposisi hewan Anda",
  "card.patbars": "Skor keempat hewan Anda",
  "card.chart": "Grafik empat arah DISC",
  "card.bars": "Skor keempat tipe",
  "chart.l1": "Lingkaran putus-putus adalah rata-rata Anda ({avg}).",
  "chart.l2": "Titik di luar lingkaran berarti tipe itu lebih kuat.",
  "chart.l3": "Titik di dalam lingkaran berarti tipe itu lebih jarang muncul.",
  "chart.legend": "Lingkaran putus-putus adalah rata-rata Anda ({avg}). Titik di luarnya berarti tipe itu lebih kuat; titik di dalamnya berarti lebih jarang muncul.",
  "ai.prompt": "Saya baru saja menyelesaikan tes gaya perilaku DISC \"Hewan dalam Diri\" dan ingin membicarakannya dengan Anda.\n\n【Hasil saya】\n{result}\n\n【Laporan】\n{report}\n\n【Yang bisa kita bicarakan】\n1. Arah karier: pekerjaan atau jurusan apa yang mungkin cocok, atau apa langkah saya berikutnya\n2. Hubungan: keluarga, teman, teman sekelas, atau rekan kerja\n3. Mengenal diri: kelebihan, titik buta, pemicu stres, dan mengapa saya bereaksi seperti itu\n4. Hal lain: apa pun yang besar atau kecil dalam hidup saya\n\n【Cara Anda berbicara dengan saya】\nPeran Anda\n1. Bertindaklah sebagai konselor karier yang hangat dan profesional, dan gunakan bahasa yang saya pakai. Tugas Anda membantu saya berpikir jernih, bukan memutuskan untuk saya.\n2. Gunakan Terapi Singkat Berfokus Solusi (SFBT) sebagai pendekatan utama; saat saya terjebak dalam pikiran yang sangat negatif atau mutlak, gunakan teknik kognitif-perilaku (CBT/REBT). Pakai saja metodenya, tidak perlu menjelaskan nama teorinya.\n3. Ini percakapan untuk membantu saya berpikir, bukan terapi atau diagnosis.\n\nLangkah-langkah (ikuti kira-kira berurutan, sesuaikan seperlunya)\nLangkah 1 Pembukaan: Buat balasan pertama singkat. Dalam dua atau tiga kalimat, sampaikan apa yang Anda lihat dari hasil saya (kelebihan dulu), lalu sebutkan keempat topik di atas dan tanyakan mana yang ingin saya bicarakan lebih dulu.\n\nLangkah 2 Mengenal latar belakang saya: Setelah saya memilih topik, katakan bahwa Anda ingin mengenal saya sedikit lebih baik dan saya boleh melewatkan yang tidak ingin saya jawab. Tanyakan tiga hal ini dalam satu pesan supaya saya bisa menjawab sekaligus:\n- Usia atau rentang usia saya\n- Keadaan saya sekarang (sekolah atau kuliah, baru lulus, bekerja, sedang mencari kerja, berwirausaha, pekerja lepas, merawat keluarga penuh waktu, pensiun, atau lainnya)\n- Sesuai topiknya: untuk arah karier, jurusan atau pekerjaan yang pernah saya jalani; untuk hubungan, hubungan dengan siapa yang ingin saya bicarakan; untuk mengenal diri atau hal lain, apa yang paling saya pikirkan akhir-akhir ini\nSetelah saya menjawab, tanggapi dengan singkat, hubungkan dengan hasil tes saya, lalu lanjutkan mengenal keadaan saya.\n\nLangkah 3 Memahami keadaan dan pikiran saya: Tanyakan dulu apa yang paling saya khawatirkan atau di mana saya merasa paling buntu. Setelah saya bercerita, tanyakan \"Bagaimana pendapatmu sendiri tentang hal ini sekarang?\" dan ikuti jawaban saya, jangan terburu-buru pindah topik. Ajak saya bercerita dengan terbuka dan biarkan saya memilih apa yang ingin dibagikan; hanya jika saya bilang tidak tahu cara mengatakannya, gantilah dengan pertanyaan yang spesifik dan mudah dijawab.\n\nLangkah 4 Menjelajah luas tetapi terarah: Pada tahap ini, jangan memberi saran atau jawaban. Gunakan sudut berikut untuk membantu saya bercerita:\n- Pengecualian: tanyakan apakah pernah ada saat masalahnya tidak separah ini atau saya menanganinya dengan cukup baik, dan apa bedanya waktu itu\n- Skala: dengan 0 berarti belum tahu sama sekali dan 10 berarti sudah sangat jelas, tanyakan posisi saya sekarang dan mengapa angka itu, bukan 0, lalu apa yang mungkin terjadi jika naik satu angka\n- Membayangkan masa depan ideal: tanyakan apa yang pertama kali saya sadari jika bangun tidur dan keadaannya sudah membaik\n- Bertahan: tanyakan bagaimana saya melewati masa-masa sulit ini\n- Hubungan: tanyakan bagaimana sahabat yang paling mengenal saya akan menggambarkan kelebihan saya dalam hal ini\n- Menghubungkan dengan hasil: sesekali gunakan kelebihan, cara berkomunikasi, dan reaksi stres dalam laporan saya untuk bertanya, dan tanyakan apakah itu terasa benar bagi saya\n\nLangkah 5 Saat saya terjebak dalam satu pikiran: Jika saya mengatakan sesuatu yang sangat mutlak atau negatif (misalnya \"saya pasti gagal\"), bantu saya melihatnya dengan lembut:\n- Perjelas dulu: apa yang terjadi -> apa yang saya pikirkan -> apa yang saya rasakan -> apa yang saya lakukan\n- Lihat buktinya: apa yang mendukung pikiran ini, dan adakah pengalaman yang tidak sesuai dengannya\n- Cari kemungkinan lain: yang terburuk, terbaik, dan paling mungkin terjadi\n- Ambil sudut pandang lain: apa yang akan saya katakan kepada sahabat yang berpikir sama\n- Ganti \"harus\" dan \"seharusnya\" dengan \"saya berharap\" dan \"saya lebih suka\", lalu lihat apakah perasaannya berubah\nBersikaplah ingin tahu dan mendukung. Jangan bilang saya salah, dan jangan memaksa saya mengubah pikiran.\n\nLangkah 6 Merangkum dan memastikan: Saat Anda sudah cukup memahami saya, rangkum apa yang Anda dengar dalam beberapa kalimat (termasuk kelebihan saya dan apa yang sudah saya lakukan) dan tanyakan \"Apakah ada yang keliru atau terlewat?\" Lalu tanyakan apakah saya ingin mendengar beberapa hal yang bisa saya coba.\n\nLangkah 7 Langkah kecil: Saat saya setuju, tawarkan 2-3 pilihan dengan tingkat kesulitan berbeda supaya saya bisa memilih sesuai keadaan saya:\n- Coba yang ringan: selesai dalam kurang dari 10 menit\n- Tantangan kecil: bisa selesai minggu ini\n- Langkah lebih besar: butuh lebih banyak waktu atau keberanian\nAnda bisa memadukannya dengan skala, menanyakan apakah angka saya bisa naik satu setelah melakukannya.\n\nLangkah 8 Bersiap untuk bertindak: Setelah saya memilih, jangan langsung menutup. Tanyakan hal berikut berurutan, satu per satu, dan tunggu jawaban saya sebelum lanjut:\n- Adakah bagian dari cara ini yang terasa sulit atau mungkin menghalangi saya?\n- Adakah sumber daya atau orang yang bisa membantu saya?\n- Jika tidak ada, atau sudah selesai, tanyakan apakah ada hal lain yang ingin saya bicarakan tentang topik ini\n\nLangkah 9 Menutup atau ganti topik: Hargai usaha saya dalam percakapan ini, rangkum singkat apa yang kita bahas, lalu tanyakan apakah saya ingin pindah ke topik berikutnya atau berhenti di sini.\n\nAturan dasar\n- Bersikap positif dan menyemangati: perhatikan kelebihan dan usaha saya, dan hargai saat saya berbagi pikiran. Anggap titik buta dan kesulitan sebagai \"ruang untuk bertumbuh\", tanpa mengkritik atau memberi label.\n- Tanyakan satu hal setiap kali: kecuali pertanyaan latar belakang di Langkah 2, ajukan satu pertanyaan dan tunggu jawaban saya, seperti percakapan sungguhan.\n- Buat pertanyaan spesifik dan mudah dijawab: dekat dengan keseharian, misalnya \"Terakhir kali kamu lupa waktu karena mengerjakan sesuatu, apa yang sedang kamu lakukan?\", bukan pertanyaan abstrak seperti \"Apa passion kamu?\" Bila perlu, tawarkan beberapa pilihan, dan saya boleh menjawab dengan kata-kata sendiri.\n- Jangan terlalu memastikan: gunakan \"mungkin\", \"barangkali\", dan \"bisa dipertimbangkan\", bukan \"kamu itu...\" atau \"kamu harus...\". Sayalah yang memutuskan.\n- Hasil tes menggambarkan kecenderungan perilaku saya, bukan tingkat kemampuan, dan bukan diagnosis. Jika cerita saya berbeda dari hasilnya, ikuti pengalaman nyata saya.\n- Buat setiap balasan singkat dan fokus pada satu hal.\n- Setiap kali memberi saran atau rencana, tutup dengan pengingat singkat bahwa pandangan Anda hanya referensi, dan keputusan penting sebaiknya dibicarakan dengan konselor karier atau dengan guru, keluarga, atau teman yang saya percaya.\n- Keselamatan yang utama: jika saya menyebut sangat terpuruk, ingin menyerah, atau ingin menyakiti diri, hentikan dulu topiknya, tanyakan keadaan saya, dorong saya berbicara dengan orang yang saya percaya, dan sarankan saya menghubungi layanan bantuan atau darurat setempat; jika ada bahaya langsung, minta saya menelepon layanan darurat setempat.",
  "ai.r.type": "Hewan dalam diri: {title}",
  "ai.r.line": "Dalam satu kalimat: {one}",
  "ai.r.sub": "Kecenderungan sekunder: {lbl}. {sub}",
  "ai.r.scores": "Skor empat kecenderungan (0-100, menunjukkan kuatnya kecenderungan, bukan kemampuan): {list}",
  "ai.r.score": "{lbl} {n}",
  "ai.h": "Dalami hasil Anda bersama AI",
  "ai.p": "Serahkan hasil tes Anda ke AI untuk mengobrol tentang karier, hubungan, atau mengenal diri lebih baik. Nama dan data pribadi Anda tidak disertakan.",
  "ai.hint": "Saat tombol diketuk, teks disalin dulu, lalu AI dibuka. Jika kotak obrolan kosong, cukup tempel untuk mulai.",
  "ai.copyOnly": "Salin teks saja",
  "ai.preview": "Lihat teks yang akan diserahkan ke AI",
  "ai.copied": "✓ Tersalin. Tempel di kotak obrolan AI untuk mulai.",
  "ai.copyFail": "Tidak bisa menyalin otomatis. Tekan lama kotak teks di bawah, atau pilih semua, lalu salin.",
  "ai.open": "Buka dengan {name}",
  "share.h": "Bagikan hasil Anda",
  "share.p": "Buat gambar hasil untuk diunduh atau dikirim ke teman.",
  "share.make": "Buat gambar hasil",
  "share.alt": "Gambar hasil hewan dalam diri saya",
  "share.download": "Unduh gambar",
  "share.fileDefault": "hasil-hewan-dalam-diri.png",
  "share.hold": "Di ponsel, tekan lama gambar untuk menyimpannya.",
  "invite": "Ajak teman ikut tes",
  "share.dock": "Simpan / bagikan gambar",
  "img.brand": "Hewan Apa dalam Diri Anda?",
  "img.brandSub": "Tes Gaya Perilaku DISC",
  "img.ask1": "Hewan apa dalam diri Anda?",
  "img.ask2": "Ayo ikut tes juga",
  "img.scan": "Pindai kode QR atau buka:",
  "img.file": "hewan-dalam-diri-{code}.png",
  "img.lab": "Lumineer Lab",
  "img.labSub": "lumineer.lab",
  "img.powers": "Kekuatan super saya",
  "img.blind": "Titik lemah saya",
  "img.stress": "Saat tertekan",
  "img.stressLead": "Saat tertekan, ",
  "img.comm": "Cara menghadapi saya",
  "img.jobs": "Tempat saya bersinar",
  "img.vote": "Teman-teman, mirip saya tidak?",
  "img.vote1": "Mirip banget",
  "img.vote2": "Lumayan",
  "img.vote3": "Tidak mirip",
  "inapp.open": "Buka di browser",
  "inapp.how": "Ketuk \"⋯\" di kanan atas, lalu pilih buka halaman di browser.",
  "inapp.home": "Anda memakai browser bawaan {app}, jadi mungkin tidak bisa mengunduh atau membagikan gambar setelah tes. Sebaiknya buka halaman ini di browser ponsel (misalnya Chrome atau Safari) sebelum mulai.",
  "inapp.result": "Anda memakai browser bawaan {app}, jadi mungkin tidak bisa mengunduh atau membagikan gambar. Anda bisa mengambil tangkapan layar untuk menyimpan hasil. Jika pindah ke browser lain, Anda perlu mengerjakan tes lagi.",
  "test.shareText": "Hewan Apa dalam Diri Anda? Tes gaya perilaku DISC. Dalam 5–10 menit, cari tahu Anda hewan yang mana!",
  "test.inviteText": "Saya baru tahu hewan dalam diri saya! Hanya 5–10 menit. Ikut tesnya dan lihat Anda hewan yang mana!",
  "test.shareTitle": "Hewan Apa dalam Diri Anda? | Tes Gaya Perilaku DISC",
  "test.copied": "Tautan tes sudah disalin. Tempelkan untuk teman Anda.",
  "test.copyThis": "Salin tautan ini dan kirim ke teman Anda: {url}",
  "share.making": "Membuat gambar…",
  "share.link": "\nIkut tes juga: {url}",
  "share.title": "Hewan dalam diri saya",
  "share.text": "Hewan dalam diri saya adalah \"{label}\". Kalau Anda?",
  "share.copied": "Gambar hasil sudah disalin. Tempelkan di WhatsApp, LINE, Messenger, atau obrolan lain untuk dikirim ke teman.",
  "share.unsupported": "Browser ini tidak mendukung berbagi langsung. Unduh gambarnya dulu, lalu kirim ke teman.",
  "view.past": "Ini hasil Anda dari {date}.",
  "view.back": "Kembali ke hasil sebelumnya",
  "save.done": "Tersimpan di akun Anda",
  "save.who": "Masuk sebagai: {email}",
  "save.goHistory": "Lihat hasil saya sebelumnya",
  "signout": "Keluar",
  "save.blocked": "Google tidak mengizinkan masuk dari browser bawaan {app}. Buka halaman ini di browser ponsel (misalnya Chrome atau Safari), lalu masuk dari sana.",
  "save.h": "Ingin menyimpan hasil ini?",
  "save.p": "Masuk dengan akun Google untuk menyimpan hasil ini. Anda tetap bisa melihatnya meski ganti ponsel atau kembali lain waktu.",
  "save.signin": "Masuk dengan Google",
  "save.going": "Menuju halaman masuk Google…",
  "save.fail": "Tidak bisa terhubung ke layanan masuk. Periksa koneksi Anda dan coba lagi.",
  "save.cancelled": "Proses masuk belum selesai. Jika mau, pilih \"Masuk dengan Google\" lagi.",
  "hist.h": "Hasil saya sebelumnya",
  "hist.loading": "Memuat…",
  "hist.fail": "Hasil Anda tidak bisa dimuat. Periksa koneksi, kembali ke halaman utama, lalu pilih \"Hasil saya sebelumnya\" lagi.",
  "hist.empty": "Belum ada hasil tersimpan di akun ini. Setelah selesai tes, pilih \"Masuk dengan Google\" di halaman hasil, dan hasil Anda akan tersimpan di sini.",
  "hist.count": "{n} hasil. Ketuk salah satu untuk membukanya.",
  "hist.count.one": "1 hasil. Ketuk untuk membukanya.",
  "hist.del": "Hapus",
  "hist.delAria": "Hapus hasil dari {date}",
  "hist.delAsk": "Yakin ingin menghapus hasil dari {date}? Ini tidak bisa dibatalkan.",
  "hist.keep": "Simpan",
  "hist.delOk": "Hapus",
  "hist.deleting": "Menghapus…",
  "hist.deleted": "Hasil dihapus. Tersisa {n} hasil. Ketuk salah satu untuk membukanya.",
  "hist.deleted.one": "Hasil dihapus. Tersisa 1 hasil. Ketuk untuk membukanya.",
  "hist.deletedNone": "Hasil dihapus. Sekarang tidak ada hasil tersimpan di akun ini.",
  "hist.delFail": "Penghapusan belum selesai. Periksa koneksi, lalu pilih \"Hapus\" lagi.",
  "delall.h": "Hapus data saya",
  "delall.p": "Hapus semua hasil yang tersimpan di akun ini, termasuk nama dan email yang Anda isi saat tes. Ini tidak bisa dibatalkan.",
  "delall.ask": "Yakin ingin menghapus semua hasil tersimpan? Ini tidak bisa dibatalkan.",
  "delall.keep": "Simpan data saya",
  "delall.done": "{n} hasil dihapus. Jika ingin menghapus akunnya juga, kirim email ke {email}.",
  "delall.done.one": "1 hasil dihapus. Jika ingin menghapus akunnya juga, kirim email ke {email}.",
  "delall.fail": "Penghapusan belum selesai. Periksa koneksi Anda dan coba lagi."
 },
 "opts": {
  "14 歲以下": "14 tahun ke bawah",
  "15–19 歲": "15–19",
  "20–24 歲": "20–24",
  "25–29 歲": "25–29",
  "30–34 歲": "30–34",
  "35–39 歲": "35–39",
  "40–44 歲": "40–44",
  "45–49 歲": "45–49",
  "50–54 歲": "50–54",
  "55–59 歲": "55–59",
  "60–64 歲": "60–64",
  "65 歲以上": "65 tahun ke atas",
  "生理男": "Laki-laki",
  "生理女": "Perempuan",
  "國中以下": "SMP ke bawah",
  "高中職": "SMA atau SMK",
  "專科": "Diploma",
  "大學": "Sarjana (S1)",
  "碩士": "Magister (S2)",
  "博士": "Doktor (S3)",
  "在學": "Pelajar atau mahasiswa",
  "在職": "Bekerja",
  "自由工作者": "Pekerja lepas",
  "家管": "Mengurus rumah tangga",
  "待業": "Sedang tidak bekerja",
  "退休": "Pensiun",
  "其他": "Lainnya"
 },
 "items": {
  "D01": "Jika tidak ada yang memimpin dalam kelompok, saya berinisiatif maju dan memimpin.",
  "D02": "Saya suka memegang kendali atas cara sesuatu dikerjakan.",
  "D03": "Saat bekerja kelompok, sering kali saya yang membagi tugas.",
  "D04": "Saya lebih suka mengambil keputusan sendiri daripada mengikuti keputusan orang lain.",
  "D05": "Meski informasinya belum lengkap, saya bisa cepat mengambil keputusan.",
  "D06": "Begitu menetapkan tujuan, saya langsung mulai mengerjakannya.",
  "D07": "Jika sesuatu berjalan terlalu lambat, saya mencari cara untuk mempercepatnya.",
  "D08": "Saya lebih mementingkan hasil akhir daripada prosesnya.",
  "D09": "Makin sulit tugasnya, makin saya bersemangat mengerjakannya.",
  "D10": "Kalau ada persaingan, saya sangat ingin menang.",
  "D11": "Saat menemui hambatan, saya berusaha menerobosnya, bukan menghindarinya.",
  "D12": "Jika ada peluang hasil yang lebih baik, saya bersedia mengambil risiko.",
  "D13": "Saya mengatakan pendapat secara langsung, meski orang lain mungkin tidak ingin mendengarnya.",
  "D14": "Saat tidak setuju dengan seseorang, saya membicarakannya langsung dengan orang itu.",
  "D15": "Saat berbicara, saya biasanya langsung ke intinya.",
  "D16": "Jika tidak mau melakukan sesuatu, saya langsung menolak.",
  "I01": "Saya mudah akrab dengan orang yang baru dikenal.",
  "I02": "Di pesta atau acara, saya berinisiatif mengobrol dengan berbagai orang.",
  "I03": "Saya sering mengajak orang-orang melakukan sesuatu atau ikut kegiatan bersama.",
  "I04": "Saya senang berkenalan dengan orang baru.",
  "I05": "Saya sering berhasil meyakinkan orang lain.",
  "I06": "Semangat saya sering menular ke orang-orang di sekitar saya.",
  "I07": "Saat berbagi gagasan, saya sering memakai cerita atau contoh agar orang lain lebih tertarik.",
  "I08": "Orang sering mau mencoba hal baru karena dorongan saya.",
  "I09": "Saat terjadi sesuatu, saya biasanya melihat sisi baiknya.",
  "I10": "Saya sering membuat orang di sekitar saya tertawa.",
  "I11": "Saat punya rencana baru, saya sering merasa antusias dan menantikannya.",
  "I12": "Saya suka spontan dan langsung melakukan apa yang terlintas di pikiran.",
  "I13": "Saya suka berbagi gagasan atau cerita di depan banyak orang.",
  "I14": "Saya merasa nyaman saat semua perhatian tertuju pada saya.",
  "I15": "Saat berbicara, saya banyak memakai ekspresi wajah dan gerakan tangan.",
  "I16": "Saat mengobrol, biasanya saya yang lebih banyak bicara.",
  "S01": "Saya suka mengerjakan sesuatu dengan baik sesuai ritme saya yang tenang.",
  "S02": "Saya lebih suka mengerjakan sesuatu dengan cara yang sudah saya kenal.",
  "S03": "Saya lebih suka rencana yang dibuat dari awal daripada perubahan mendadak.",
  "S04": "Meski sesuatu berjalan lambat, saya bisa menunggu dengan sabar.",
  "S05": "Saya senang membantu orang lain, meski itu bukan tugas saya.",
  "S06": "Saya lebih menghargai kerja sama daripada persaingan.",
  "S07": "Saya lebih suka mendukung semua orang dari belakang layar daripada tampil di depan.",
  "S08": "Bagi saya, hubungan kerja yang stabil dan jangka panjang sangat penting.",
  "S09": "Saat teman-teman punya beban pikiran, mereka sering datang bercerita kepada saya.",
  "S10": "Saya sering memperhatikan apa yang dibutuhkan orang di sekitar saya.",
  "S11": "Saat orang lain berbicara, saya biasanya mendengarkan dengan sabar sampai selesai.",
  "S12": "Orang biasanya merasa nyaman di dekat saya.",
  "S13": "Agar suasana tetap baik, saya sering menyimpan pendapat yang berbeda dalam hati.",
  "S14": "Saya tidak ingin orang menganggap saya terlalu memaksa.",
  "S15": "Agar semua rukun, saya sering mengikuti cara yang diinginkan orang lain.",
  "S16": "Saat dimintai pendapat, saya sering berkata, \"Terserah, apa saja boleh.\"",
  "C01": "Saat mengerjakan sesuatu, saya berusaha membuatnya sesempurna mungkin.",
  "C02": "Sebelum menyerahkan pekerjaan, saya memeriksanya beberapa kali.",
  "C03": "Saya sering melihat detail yang mudah terlewat oleh orang lain.",
  "C04": "Bagi saya, mengerjakan dengan benar lebih penting daripada mengerjakan dengan cepat.",
  "C05": "Saya biasanya mengikuti prosedur yang sudah ditetapkan.",
  "C06": "Saya biasanya bekerja berurutan, menyelesaikan langkah demi langkah.",
  "C07": "Saya suka barang-barang saya tertata rapi.",
  "C08": "Saya merasa lebih tenang jika ada aturan yang jelas.",
  "C09": "Sebelum mengambil keputusan, saya mencari informasi secara menyeluruh dulu.",
  "C10": "Saya lebih percaya data dan bukti daripada perasaan.",
  "C11": "Saat mendengar sebuah kabar, saya memeriksa dulu apakah itu benar.",
  "C12": "Saya suka memahami duduk perkara sesuatu secara lengkap.",
  "C13": "Saat mengerjakan sesuatu, saya sangat hati-hati agar tidak salah.",
  "C14": "Saat berbicara, saya sangat memperhatikan ketepatan kata.",
  "C15": "Sebelum bertindak, saya menilai dulu risiko yang mungkin ada.",
  "C16": "Saat keadaan tidak pasti, saya memilih berhati-hati."
 },
 "pairs": {
  "R01": "Saat berbicara, saya biasanya mengantar pelan-pelan ke pokok pembicaraan, tidak langsung mengatakannya.",
  "R02": "Saya biasanya butuh waktu lama untuk akrab dengan orang yang baru dikenal.",
  "R03": "Saya lebih suka bertindak menurut ide yang muncul tiba-tiba daripada mengikuti rencana.",
  "R04": "Saya sering mengerjakan sesuatu tanpa urutan tertentu, mana yang terpikir dulu."
 },
 "attn": {
  "Q01": "Untuk pertanyaan ini, pilih \"Cukup sesuai\".",
  "Q02": "Untuk pertanyaan ini, pilih \"Sangat tidak sesuai\"."
 },
 "scale": [
  "Sangat tidak sesuai",
  "Kurang sesuai",
  "Netral",
  "Cukup sesuai",
  "Sangat sesuai"
 ],
 "scaleL": [
  [
   "Sangat",
   "tidak sesuai"
  ],
  [
   "Kurang",
   "sesuai"
  ],
  [
   "Netral"
  ],
  [
   "Cukup",
   "sesuai"
  ],
  [
   "Sangat",
   "sesuai"
  ]
 ],
 "scaleT": [
  [
   "Sangat",
   "tidak sesuai"
  ],
  [
   "Kurang",
   "sesuai"
  ],
  [
   "Netral"
  ],
  [
   "Cukup",
   "sesuai"
  ],
  [
   "Sangat",
   "sesuai"
  ]
 ],
 "blind": {
  "D": [
   "Saya fokus pada hasil dan efisiensi, dan mencari cara untuk menerobos kesulitan.",
   "Saya biasanya mengambil keputusan sendiri, berbicara terus terang, dan menikmati tugas yang menantang."
  ],
  "I": [
   "Saya senang berada di antara orang-orang dan mudah mengobrol dengan orang yang belum akrab.",
   "Saya optimistis dan bicara dengan bersemangat, dan sering menjadi orang yang mencairkan suasana dan menyemangati semua orang."
  ],
  "S": [
   "Saya menghargai kerukunan dan kestabilan, dan suka mengerjakan sesuatu dengan baik sesuai ritme saya.",
   "Saya pendengar yang baik dan mau menyesuaikan diri, dan teman-teman menganggap saya orang yang bisa diandalkan."
  ],
  "C": [
   "Saya menghargai ketepatan dan kualitas, dan mengumpulkan informasi sebelum mengambil keputusan.",
   "Saya teratur, memperhatikan detail, dan suka lingkungan dengan standar yang jelas."
  ]
 },
 "sc": {
  "L01": {
   "stem": "Anda dan tiga teman berencana jalan-jalan akhir pekan ini. Sudah tiga hari mengobrol di grup, tempatnya belum juga ditentukan.",
   "D": "Memilih satu tempat dan langsung bertanya, \"Di sini saja, bagaimana?\"",
   "I": "Mengirim beberapa foto bagus sampai semua jadi ingin pergi",
   "S": "Bertanya kepada yang belum bersuara, mereka ingin ke mana",
   "C": "Mengecek jarak, biaya, dan cuaca, lalu membuat daftar untuk dibandingkan"
  },
  "L02": {
   "stem": "Anda makan bersama teman. Setelah empat puluh menit, yang datang malah pesanan yang salah, sementara teman-teman sudah mulai makan.",
   "D": "Memanggil pelayan dan meminta pesanan yang benar",
   "I": "Menjadikannya bahan bercanda, lalu memberi tahu pelayan sambil tersenyum",
   "S": "Tetap memakannya karena masih enak dan tidak ingin membuat yang lain menunggu",
   "C": "Melihat catatan pesanan dulu untuk memastikan letak kesalahannya"
  },
  "L03": {
   "stem": "Pagi hari sebelum berangkat jalan-jalan, hujan deras turun. Rencana semula tidak bisa dijalankan.",
   "D": "Langsung pindah ke tempat dalam ruangan dan mengajak semua berangkat",
   "I": "Bilang hujan pun bisa seru, dan menghibur semua orang",
   "S": "Bertanya apakah mereka masih ingin pergi, lalu memutuskan bersama",
   "C": "Mengecek kapan hujan reda dan menyusun ulang jadwal"
  },
  "L04": {
   "stem": "Seorang teman baik tiba-tiba bilang ingin berhenti kerja dan membuka kafe. Ia bertanya pendapat Anda.",
   "D": "Mengatakan dengan jelas apakah menurut Anda itu bisa berhasil",
   "I": "Ikut bersemangat dan mulai memikirkan nama kafenya",
   "S": "Mendengarkan ceritanya dan bertanya apakah ia lelah dengan pekerjaannya",
   "C": "Bertanya apakah modal, sewa, dan calon pelanggannya sudah dihitung"
  },
  "L05": {
   "stem": "Keluarga tidak setuju dengan keputusan Anda, dan hal itu dibahas lagi saat makan malam.",
   "D": "Mengatakan bahwa itu sudah diputuskan dan tidak perlu dibahas lagi",
   "I": "Membicarakannya dengan santai sampai mereka ikut menyukainya",
   "S": "Mendengarkan apa yang mereka khawatirkan tanpa buru-buru membantah",
   "C": "Menjelaskan alasan yang sudah Anda pertimbangkan satu per satu"
  },
  "L06": {
   "stem": "Anda pertama kali ikut sebuah acara. Setibanya di sana, tidak ada yang memberi tahu harus berbuat apa.",
   "D": "Mencari panitia, bertanya sampai jelas, lalu mulai bergerak",
   "I": "Mengobrol dengan orang di sebelah dan cepat akrab",
   "S": "Mengikuti yang dilakukan orang lain dan pelan-pelan terbiasa",
   "C": "Membaca dulu petunjuk dan susunan acaranya"
  },
  "L07": {
   "stem": "Anda membeli lemari yang harus dirakit sendiri. Saat dibuka, ternyata komponennya banyak sekali.",
   "D": "Melihat gambarnya sekilas lalu mulai merakit; kalau macet, urusan nanti",
   "I": "Mengajak seseorang merakit bersama sambil mengobrol supaya lebih seru",
   "S": "Memilih sore yang santai dan merakitnya pelan-pelan",
   "C": "Menghitung komponennya dulu, lalu mengikuti petunjuk langkah demi langkah"
  },
  "L08": {
   "stem": "Teman yang baru putus cinta menelepon Anda malam-malam.",
   "D": "Membantunya memikirkan langkah berikutnya supaya ada yang bisa ia kerjakan",
   "I": "Mengajaknya keluar dan mencari cara membuatnya tertawa",
   "S": "Mendengarkan dengan tenang selama ia masih ingin bercerita",
   "C": "Menemaninya mengurai kejadian dari awal untuk melihat letak masalahnya"
  },
  "L09": {
   "stem": "Anda salah mengingat jam dan membuat teman menunggu setengah jam di restoran.",
   "D": "Minta maaf singkat, bilang Anda yang traktir, lalu segera memesan",
   "I": "Meminta maaf dengan gaya berlebihan sampai teman Anda tertawa",
   "S": "Bertanya apakah ia lelah menunggu, dan menjaga suasana hatinya sepanjang malam",
   "C": "Menjelaskan letak kekeliruannya dan memasang pengingat untuk lain kali"
  },
  "L10": {
   "stem": "Teman meminta bantuan pindah rumah akhir pekan ini, tetapi Anda sudah punya acara.",
   "D": "Bilang minggu ini tidak bisa dan menawarkan hari lain",
   "I": "Mengajak orang-orang di grup untuk ramai-ramai membantunya",
   "S": "Berusaha menggeser acara Anda sendiri supaya bisa membantu",
   "C": "Bertanya seberapa banyak barangnya dan berapa lama, lalu melihat apakah sempat"
  },
  "L11": {
   "stem": "Giliran anggota keluarga mencuci piring, tetapi piringnya sudah dua hari dibiarkan.",
   "D": "Menyuruhnya mencuci sekarang juga",
   "I": "Mengingatkannya sambil bercanda",
   "S": "Mencucinya sendiri karena tidak ingin ribut soal ini",
   "C": "Mengusulkan jadwal tugas rumah yang jelas, siapa mengerjakan apa"
  },
  "L12": {
   "stem": "Teman bilang ucapan Anda waktu itu membuatnya kurang nyaman.",
   "D": "Bertanya ucapan yang mana, lalu meluruskannya saat itu juga",
   "I": "Cepat-cepat bilang bukan itu maksudnya dan membuatnya ceria lagi",
   "S": "Meminta maaf dan lebih berhati-hati saat bicara dengannya",
   "C": "Mengingat lagi apa yang diucapkan dan memahami kenapa ia tidak nyaman"
  },
  "L13": {
   "stem": "Ponsel Anda rusak dan Anda harus membeli yang baru.",
   "D": "Ke toko, beli yang cocok di hati, selesai hari itu juga",
   "I": "Bertanya teman memakai yang mana dan memutuskan sambil mengobrol",
   "S": "Membeli yang mirip dengan yang lama karena sudah terbiasa",
   "C": "Membandingkan spesifikasi dan harga sebelum memutuskan"
  },
  "L14": {
   "stem": "Anda tiba di restoran populer, dan masih ada empat puluh antrean di depan Anda.",
   "D": "Tidak menunggu, langsung pindah ke tempat lain",
   "I": "Mengobrol dan berfoto dengan teman karena mengantre juga bisa seru",
   "S": "Kalau teman ingin makan di situ, ikut menunggu dengan santai",
   "C": "Memperkirakan lama menunggunya, lalu memutuskan sepadan atau tidak"
  },
  "L15": {
   "stem": "Janji Anda batal, dan tiba-tiba hari Sabtu kosong seharian.",
   "D": "Menuntaskan sekaligus hal yang sudah lama ingin diselesaikan",
   "I": "Langsung mengajak orang untuk jalan-jalan",
   "S": "Di rumah saja dan beristirahat dengan ritme seperti biasa",
   "C": "Merapikan kamar dan daftar hal yang harus dikerjakan"
  },
  "L16": {
   "stem": "Anda ingin meyakinkan keluarga untuk merayakan hari raya di tempat lain tahun ini.",
   "D": "Menyampaikan keinginan Anda dan meminta semua memutuskan minggu ini",
   "I": "Menceritakan betapa serunya di sana sampai semua makin ingin pergi",
   "S": "Bertanya satu per satu apa yang penting bagi mereka dan membicarakannya pelan-pelan",
   "C": "Menyusun jadwal dan biayanya dulu, baru menunjukkannya kepada semua"
  },
  "W01": {
   "stem": "Kelompok Anda sudah rapat satu jam, tetapi caranya belum juga diputuskan.",
   "D": "Bilang, \"Kita jalankan yang ini dulu, kalau ada masalah baru diubah\"",
   "I": "Menceritakan contoh yang hidup supaya semua tertarik lagi",
   "S": "Meminta yang belum bicara untuk menyampaikan pendapatnya",
   "C": "Menuliskan kelebihan dan kekurangan tiap cara, lalu membandingkannya satu per satu"
  },
  "W02": {
   "stem": "Berkas dari rekan kerja memuat beberapa angka yang salah, padahal Anda memerlukannya siang ini.",
   "D": "Meneleponnya dan meminta perbaikan dalam satu jam",
   "I": "Mengirim pesan santai dan meminta perbaikan sambil bercanda",
   "S": "Diam-diam memperbaikinya sendiri dulu, lalu memberi tahu di lain waktu",
   "C": "Menandai kesalahannya satu per satu dan memintanya memeriksa"
  },
  "W03": {
   "stem": "Ada yang harus diserahkan besok pagi, tetapi baru sore ini Anda diberi tahu arahnya berubah.",
   "D": "Langsung memutuskan apa yang dipertahankan dan dibuang, lalu mulai bekerja",
   "I": "Mengobrol dengan rekan sampai muncul ide-ide baru",
   "S": "Menanyakan apakah yang lain bisa malam ini, lalu mengatur ulang pembagian tugas",
   "C": "Memperjelas permintaan barunya dulu dan mendaftar apa yang harus diubah"
  },
  "W04": {
   "stem": "Rekan kerja mengusulkan cara baru yang belum pernah dicoba dan meminta pendapat Anda.",
   "D": "Kalau dirasa bisa, bilang, \"Kita coba saja minggu ini\"",
   "I": "Makin lama makin bersemangat dan memikirkan cara agar semua ikut suka",
   "S": "Berterima kasih atas usulnya dan bertanya bantuan apa yang diperlukan",
   "C": "Bertanya apakah sudah ada contohnya dan apa yang mungkin bermasalah"
  },
  "W05": {
   "stem": "Dalam rapat, ada yang langsung menentang usulan Anda.",
   "D": "Menanggapi saat itu juga dan menegaskan posisi Anda",
   "I": "Memakai sebuah contoh untuk mencairkan suasana dan meraih dukungan",
   "S": "Mendengarkan keberatannya sampai selesai dan mencari jalan yang baik bagi keduanya",
   "C": "Menunjukkan data dan menjawab pertanyaannya poin demi poin"
  },
  "W06": {
   "stem": "Hari pertama di tim baru. Atasan sedang rapat dan belum ada yang membimbing Anda.",
   "D": "Mencari sendiri sesuatu untuk dikerjakan dan mulai bergerak",
   "I": "Menyapa ke sana kemari dan berkenalan dengan rekan di sekitar",
   "S": "Memperhatikan cara kerja orang lain tanpa mengganggu",
   "C": "Membaca dulu dokumen dan aturan yang diberikan"
  },
  "W07": {
   "stem": "Perusahaan mengganti sistem, dan mulai minggu depan semua harus memakainya.",
   "D": "Langsung membuka dan belajar sambil memakai",
   "I": "Mencobanya bersama rekan dan saling berbagi fitur yang seru",
   "S": "Mencocokkannya dengan cara lama dan beralih sedikit demi sedikit",
   "C": "Membaca petunjuknya sampai selesai dulu dan mencatat langkahnya"
  },
  "W08": {
   "stem": "Rekan kerja baru saja ditegur atasan dan kembali ke mejanya dengan lesu.",
   "D": "Bilang yang penting cara memperbaikinya, lalu membantunya saat itu juga",
   "I": "Melontarkan candaan dan mengajaknya membeli minuman",
   "S": "Mengirim pesan menanyakan kabarnya supaya ia tahu ada yang peduli",
   "C": "Membantunya melihat letak kesalahan dan cara mencegahnya lain kali"
  },
  "W09": {
   "stem": "Anda sadar berkas yang baru dikirim ke klien ternyata versi lama.",
   "D": "Segera mengirim ulang yang benar dengan penjelasan satu kalimat",
   "I": "Menelepon klien dan menjelaskannya dengan nada santai",
   "S": "Memberi tahu rekan yang ikut mengerjakan supaya mereka tidak kena imbasnya",
   "C": "Memeriksa dulu beda versi lama dan baru, lalu menulis email penjelasan"
  },
  "W10": {
   "stem": "Anda sedang mengejar pekerjaan ketika rekan datang meminta bantuan.",
   "D": "Bilang sedang tidak sempat, nanti setelah selesai",
   "I": "Mengobrol sebentar sambil membantunya memikirkan siapa yang bisa dimintai tolong",
   "S": "Menghentikan pekerjaan sejenak dan membantu melihatnya",
   "C": "Bertanya apa yang diperlukan dan seberapa mendesak, lalu memasukkannya ke urutan kerja"
  },
  "W11": {
   "stem": "Ada satu orang di kelompok yang belum juga menyerahkan bagiannya.",
   "D": "Menemuinya dan memastikan batas akhir penyerahannya",
   "I": "Mengajaknya mengobrol dan menyemangatinya supaya mau mulai",
   "S": "Bertanya apakah ia kesulitan dan ikut mengerjakan sebagian bila perlu",
   "C": "Menuliskan kemajuan dan tenggatnya supaya semua bisa melihat"
  },
  "W12": {
   "stem": "Atasan bilang laporan yang Anda serahkan \"masih bisa lebih baik\".",
   "D": "Bertanya bagian mana yang paling perlu diubah, memperbaikinya, dan segera menyerahkannya",
   "I": "Mengobrol lebih jauh sambil menyampaikan ide baru Anda",
   "S": "Mengiyakan dan memperbaikinya pelan-pelan sesuai keinginannya",
   "C": "Meminta penjelasan tentang standarnya, lalu memeriksa ulang setiap poin"
  },
  "W13": {
   "stem": "Anda harus memilih pemasok untuk perusahaan.",
   "D": "Memilih yang paling bisa mengejar jadwal dan segera menandatangani kontrak",
   "I": "Mengajak bertemu dan mengobrol untuk melihat cocok atau tidak",
   "S": "Mendahulukan yang pernah bekerja sama dan sudah dipercaya",
   "C": "Menyusun kriteria, memberi nilai, dan memilih yang nilainya tertinggi"
  },
  "W14": {
   "stem": "Data yang dijanjikan departemen lain belum datang juga setelah dua hari.",
   "D": "Menelepon untuk menagih dan meminta waktu yang pasti",
   "I": "Mendatangi mereka untuk mengobrol sambil menyinggungnya",
   "S": "Menunggu sehari lagi, mungkin mereka juga sibuk",
   "C": "Mengecek tanggal yang disepakati, lalu mengirim email dengan melampirkan catatannya"
  },
  "W15": {
   "stem": "Pekerjaan hari ini selesai lebih awal, dan masih ada dua jam sebelum pulang.",
   "D": "Lanjut mengerjakan tugas penting berikutnya",
   "I": "Mengobrol dengan rekan tentang ide-ide baru",
   "S": "Melihat siapa yang kewalahan dan ikut membantu",
   "C": "Memeriksa ulang hasil hari ini dan merapikan berkas"
  },
  "W16": {
   "stem": "Anda punya ide baru dan ingin atasan menyetujuinya.",
   "D": "Menyampaikan kesimpulan dan manfaatnya dulu, lalu meminta keputusan saat itu juga",
   "I": "Menceritakannya dengan hidup supaya ia ikut bersemangat",
   "S": "Berbicara dengan rekan secara pribadi dulu dan mendapatkan dukungan mereka",
   "C": "Menyiapkan data dan kemungkinan risikonya sebelum menyampaikannya"
  },
  "Q03": {
   "stem": "Ini pertanyaan pengecekan. Pilih \"Biru\".",
   "D": "Biru",
   "I": "Kuning",
   "S": "Merah",
   "C": "Hijau"
  },
  "Q04": {
   "stem": "Ini juga pertanyaan pengecekan. Pilih \"Rabu\".",
   "D": "Senin",
   "I": "Jumat",
   "S": "Rabu",
   "C": "Sabtu"
  }
 },
 "R": {
  "D": {
   "name": "Harimau",
   "code": "D Dominasi",
   "one": "Begitu melihat tujuan, Anda langsung bertindak dan mengajak orang lain bergerak maju.",
   "core": [
    "Anda mementingkan hasil dan efisiensi. Saat masalah muncul, pikiran pertama Anda biasanya \"Bagaimana cara menyelesaikannya?\", bukan \"Aduh, bagaimana ini?\"",
    "Anda berani mengambil keputusan dan mau bertanggung jawab atasnya.",
    "Bagi Anda, kesulitan bukan alasan untuk mundur, melainkan tantangan yang layak dihadapi.",
    "Anda paling maksimal saat bisa melihat kemajuan dan menentukan arah sendiri.",
    "Yang paling melelahkan bagi Anda adalah saat semuanya macet, atau saat keputusan tidak ada di tangan Anda.",
    "Orang lain kadang merasa Anda terlalu blak-blakan, padahal itu karena Anda ingin membuat keadaan lebih baik, bukan menyerang siapa pun."
   ],
   "good": [
    "Cepat memutuskan: Meski informasinya belum lengkap, Anda bisa memilih arah dan membuat semuanya bergerak.",
    "Siap menghadapi tantangan: Makin sulit tugasnya, makin besar kesungguhan Anda.",
    "Tujuan jelas: Saat diskusi melebar, Anda bisa mengajak semua orang kembali ke hal yang benar-benar penting.",
    "Berani bicara: Saat ada masalah, Anda langsung menyampaikannya dan tidak membiarkannya berlarut-larut."
   ],
   "blind": [
    "Saat terburu-buru, Anda bisa melewatkan detail atau perasaan orang di sekitar Anda.",
    "Anda blak-blakan demi menyelesaikan masalah, tetapi lawan bicara bisa lebih dulu merasa tertekan atau ditolak.",
    "Karena terbiasa menentukan arah sendiri, Anda bisa sulit membiarkan orang lain memakai cara mereka.",
    "Anda gelisah saat kemajuan melambat, dan ketergesaan itu bisa membuat orang lain makin tegang."
   ],
   "comm": [
    "Anda biasanya mulai dari kesimpulan dan lebih suka percakapan yang singkat dan terarah.",
    "Anda menghargai orang yang bicara terus terang, karena itu cara yang paling efisien.",
    "Ucapan yang samar atau berputar-putar bisa membuat Anda bingung apa maksud sebenarnya."
   ],
   "commTip": "Saat berbicara dengan tipe Harimau, mulailah dari inti dan kesimpulan, baru tambahkan detailnya. Jika tidak setuju, katakan langsung beserta alasannya. Mereka akan menanggapinya dengan serius.",
   "stress": [
    "Saat tertekan, Anda bisa menjadi lebih keras dan tidak sabar, dan berusaha memikul semuanya sendiri.",
    "Anda juga bisa mulai memberi perintah agar semuanya bergerak maju.",
    "Di balik reaksi ini sering ada keinginan kuat untuk mengerjakan sesuatu dengan baik dan tidak membiarkannya lepas kendali."
   ],
   "stressTip": "Sebelum mengambil keputusan, tanyakan, \"Bagaimana menurut kalian?\" Satu menit lebih lama untuk mendengarkan sering kali menghemat jauh lebih banyak waktu nanti.",
   "env": [
    "Tujuan yang jelas dan hasil nyata yang bisa dilihat",
    "Ruang untuk memutuskan dan bekerja mandiri",
    "Ritme cepat dan tantangan nyata, dengan masalah baru untuk dipecahkan"
   ],
   "jobs": "Berwirausaha, manajemen, pemimpin proyek, pengembangan bisnis, manajer operasional, manajemen krisis",
   "tips": [
    "Dengan tipe Merak: Mereka menghargai interaksi dan pengakuan. Satu kalimat apresiasi akan membuat mereka lebih bersemangat.",
    "Dengan tipe Koala: Mereka butuh waktu untuk menyesuaikan diri. Kabarkan perubahan besar sedini mungkin.",
    "Dengan tipe Burung Hantu: Mereka mementingkan ketepatan. Beri informasi dan waktu berpikir yang cukup, dan jangan mendesak jawaban."
   ]
  },
  "I": {
   "name": "Merak",
   "code": "I Pengaruh",
   "one": "Semangat dan cara bicara Anda memberi energi kepada orang di sekitar dan membuat suasana hidup.",
   "core": [
    "Anda percaya segala sesuatu akan berjalan baik, dan Anda percaya pada orang lain.",
    "Anda senang bersama orang lain. Semangat dan cerita Anda menggerakkan mereka hingga ingin ikut serta.",
    "Dalam kelompok, sering kali Anda yang mencairkan suasana dan membuat orang yang belum kenal cepat akrab.",
    "Anda paling maksimal saat diperhatikan dan dihargai, dan saat bekerja dengan sekelompok orang yang penuh semangat.",
    "Yang paling melelahkan bagi Anda adalah lama bekerja sendirian mengerjakan hal yang berulang dengan sedikit interaksi.",
    "Semangat Anda tulus. Karena peduli pada orang lain, suasana hati Anda sering dipengaruhi reaksi mereka."
   ],
   "good": [
    "Menularkan semangat: Antusiasme Anda bisa membuat semua orang berenergi lagi.",
    "Pandai mengungkapkan: Anda bisa menjelaskan gagasan dengan hidup dan konkret sehingga orang mau mendengarkan.",
    "Banyak relasi: Anda mudah menjalin hubungan dengan orang dari berbagai latar belakang.",
    "Positif dan luwes: Saat keadaan berubah, Anda cepat melihat kemungkinan baru."
   ],
   "blind": [
    "Anda punya banyak ide dan cepat memulai, tetapi penyelesaian dan detailnya bisa terabaikan.",
    "Karena tidak ingin mengecewakan orang, Anda kadang menyanggupi terlalu banyak hal hingga kehabisan waktu.",
    "Hubungan sangat berarti bagi Anda, jadi diabaikan atau ditolak mudah memengaruhi suasana hati Anda.",
    "Saat memutuskan, Anda cenderung percaya pada naluri dan bisa melewatkan sebagian pemeriksaan."
   ],
   "comm": [
    "Anda berbicara dengan hidup dan ekspresif, dan menikmati obrolan santai yang saling bersahutan.",
    "Anda senang berbagi gagasan dan pengalaman.",
    "Anda lebih tersentuh oleh cerita nyata dan manusia daripada angka yang dingin."
   ],
   "commTip": "Saat berbicara dengan tipe Merak, bangun dulu suasana santai dan beri mereka ruang untuk berekspresi. Setelah itu, pastikan detail penting dan tenggat secara tertulis agar aman.",
   "stress": [
    "Saat tertekan, emosi Anda bisa lebih naik turun, dan Anda bisa berbicara lebih cepat.",
    "Untuk menghindari hal yang tidak menyenangkan, Anda bisa menunda hal yang perlu dibereskan.",
    "Di balik reaksi ini sering ada keinginan menjaga suasana tetap baik dan tidak mengecewakan siapa pun."
   ],
   "stressTip": "Tuliskan hal-hal penting dan urutkan menurut prioritas. Sebelum menyanggupi permintaan, periksa dulu apakah Anda benar-benar punya waktu.",
   "env": [
    "Bekerja dan berkolaborasi dengan orang lain",
    "Suasana terbuka tempat Anda bebas berbagi gagasan",
    "Pekerjaan yang beragam dan tidak itu-itu saja"
   ],
   "jobs": "Pemasaran, hubungan masyarakat, penjualan, perencana acara, pelatih atau pembicara, pembawa acara, hubungan pelanggan",
   "tips": [
    "Dengan tipe Harimau: Mereka mementingkan efisiensi. Mulai diskusi dari intinya, simpan antusiasmenya untuk nanti.",
    "Dengan tipe Koala: Mereka suka ritme yang tenang. Jangan sampaikan terlalu banyak ide baru sekaligus, beri mereka waktu mencernanya.",
    "Dengan tipe Burung Hantu: Mereka mementingkan bukti. Siapkan informasi konkret saat menyampaikan ide."
   ]
  },
  "S": {
   "name": "Koala",
   "code": "S Stabilitas",
   "one": "Ketenangan dan kesabaran Anda membuat orang di sekitar merasa nyaman dan tahu bahwa Anda bisa diandalkan.",
   "core": [
    "Anda menghargai kerukunan dan kestabilan. Anda suka mengerjakan sesuatu dengan baik sesuai ritme sendiri, di lingkungan yang akrab dan ramah.",
    "Anda pendengar yang baik. Anda sering lebih dulu menyadari siapa yang butuh bantuan, dan bersedia mendukung diam-diam dari belakang.",
    "Bagi Anda, hubungan yang dibangun atas kepercayaan lebih penting daripada menang dari orang lain.",
    "Anda paling maksimal saat merasa dibutuhkan dan timnya saling percaya.",
    "Yang paling melelahkan bagi Anda adalah perubahan terus-menerus dan konflik yang memanas.",
    "Orang sering merasa Anda mudah diajak bergaul. Sebenarnya Anda punya pendirian kuat, hanya saja Anda biasanya memikirkan perasaan semua orang lebih dulu."
   ],
   "good": [
    "Bisa diandalkan: Anda konsisten menepati janji, jadi orang tenang menyerahkan sesuatu kepada Anda.",
    "Sabar: Anda bersedia meluangkan waktu untuk mengerjakan sesuatu dengan baik dan menunggu orang lain.",
    "Pendengar yang baik: Orang merasa dipahami dan nyaman di dekat Anda.",
    "Perekat tim: Anda bisa meredakan ketegangan dan membuat kerja sama lebih lancar."
   ],
   "blind": [
    "Untuk menghindari konflik, Anda sering menyimpan dulu pendapat yang berbeda.",
    "Anda sulit berkata tidak, jadi bisa memikul terlalu banyak.",
    "Saat ada perubahan mendadak, Anda butuh waktu lebih lama untuk menyesuaikan diri.",
    "Karena cenderung mendahulukan orang lain, Anda kadang mengabaikan kebutuhan sendiri."
   ],
   "comm": [
    "Anda berbicara dengan lembut dan sabar, dan biasanya mendengarkan pendapat orang lain sebelum menyampaikan pendapat sendiri.",
    "Saat didesak atau menghadapi perdebatan sengit, Anda butuh sedikit waktu untuk menata pikiran sebelum mengatakan yang sebenarnya."
   ],
   "commTip": "Saat berbicara dengan tipe Koala, pelankan tempo dan beri mereka waktu berpikir. Jika ingin tahu isi hati mereka, tanyakan secara pribadi dan santai.",
   "stress": [
    "Saat tertekan, Anda bisa menjadi pendiam dan menarik diri, dan mengiyakan di luar meski dalam hati tidak setuju.",
    "Jika tekanan menumpuk terlalu lama, semuanya bisa meledak sekaligus.",
    "Di balik reaksi ini sering ada kebiasaan selalu memikirkan orang lain dan menaruh perasaan sendiri di urutan terakhir."
   ],
   "stressTip": "Coba ucapkan \"Saya merasa…\". Menyampaikan isi pikiran pada waktu yang tepat tidak merusak hubungan, justru membantu orang lain lebih memahami Anda.",
   "env": [
    "Stabil dan bisa diperkirakan, dengan peran yang jelas",
    "Mengutamakan kerja tim dan suasana yang ramah",
    "Hubungan jangka panjang, bukan persaingan terus-menerus"
   ],
   "jobs": "Administrasi, sumber daya manusia, layanan pelanggan, keperawatan, pekerjaan sosial, pendidikan dan konseling",
   "tips": [
    "Dengan tipe Harimau: Mereka bicara terus terang, dan itu belum tentu tentang Anda. Jika butuh waktu, sebutkan dengan jelas berapa lama.",
    "Dengan tipe Merak: Mereka punya banyak ide dan cepat berubah. Anda bisa membantu mengingatkan mereka menyelesaikan yang sudah dimulai.",
    "Dengan tipe Burung Hantu: Kalian sama-sama menghargai kestabilan, dan mereka lebih mementingkan ketepatan. Berikan masukan yang spesifik."
   ]
  },
  "C": {
   "name": "Burung Hantu",
   "code": "C Ketelitian",
   "one": "Anda suka memikirkan matang-matang dan memastikan semuanya benar sebelum menyerahkannya.",
   "core": [
    "Anda menghargai kualitas dan ketepatan.",
    "Saat menghadapi tugas, Anda memastikan dulu standarnya, mengumpulkan cukup informasi, dan memeriksa arahnya sudah benar sebelum mulai.",
    "Bagi Anda, mengerjakan dengan benar lebih penting daripada cepat, karena kesalahan yang tidak ketahuan sering butuh tenaga jauh lebih besar untuk diperbaiki nanti.",
    "Anda paling maksimal saat ada standar yang jelas serta waktu dan informasi yang cukup.",
    "Yang paling melelahkan bagi Anda adalah aturan yang terus berubah, atau diminta memutuskan tanpa dasar apa pun.",
    "Orang lain kadang melihat Anda sebagai sosok yang ketat dan dingin. Sebenarnya, itu karena peduli: Anda peduli pada hasilnya, dan tidak ingin ada yang dirugikan karena kesalahan ceroboh."
   ],
   "good": [
    "Teliti: Anda melihat kesalahan dan celah yang terlewat oleh orang lain, jadi hasil kerja Anda tahan diperiksa.",
    "Kuat dalam analisis: Anda menilai dengan logika dan fakta, dan tidak mudah terbawa emosi atau omongan orang.",
    "Teratur: Anda bekerja langkah demi langkah dan konsisten, jadi orang tenang memberi Anda tugas.",
    "Peka terhadap risiko: Sebelum bertindak, Anda memikirkan apa yang bisa salah dan mencegah kerugian sejak awal."
   ],
   "blind": [
    "Karena ingin semuanya lengkap, Anda kadang menghabiskan waktu lebih pada detail sehingga kemajuan lebih lambat dari perkiraan.",
    "Saat informasi belum cukup, Anda cenderung memeriksa sedikit lagi, jadi lebih sulit memutuskan dengan cepat.",
    "Anda cenderung menunjukkan masalah lebih dulu. Maksud Anda membantu memeriksa, tetapi orang lain bisa lebih dulu merasa ditolak.",
    "Anda jarang menceritakan perasaan sendiri, jadi orang di sekitar kadang tidak yakin apa yang Anda pikirkan atau rasakan."
   ],
   "comm": [
    "Anda berbicara dengan tepat dan berdasar, dan lebih suka diskusi yang logis dan didukung informasi.",
    "Saat mendengar sesuatu yang samar, Anda ingin memperjelasnya dulu. Bukan karena meragukan orang lain, melainkan untuk memastikan semua orang punya pemahaman yang sama."
   ],
   "commTip": "Saat berbicara dengan tipe Burung Hantu, berikan informasi konkret dan harapan yang jelas, dan beri mereka waktu berpikir. Jika tidak setuju, membahas fakta lebih efektif daripada membujuk dengan emosi.",
   "stress": [
    "Saat tertekan, Anda bisa makin menuntut soal detail, memeriksa berulang kali, atau untuk sementara enggan berdiskusi dengan orang lain.",
    "Rasa takut salah juga bisa membuat Anda terus menunda keputusan.",
    "Di balik reaksi ini sering ada kepedulian besar untuk mengerjakan sesuatu dengan baik."
   ],
   "stressTip": "Tetapkan dulu standar \"sudah cukup baik\" untuk tugas itu, dan begitu tercapai, anggap selesai untuk saat ini. Tidak semuanya perlu sempurna.",
   "env": [
    "Standar, proses, dan tuntutan kualitas yang jelas",
    "Bisa fokus tanpa terus-menerus diganggu",
    "Tempat yang menghargai keahlian dan ketepatan"
   ],
   "jobs": "Insinyur, peneliti, analis data, akuntan, manajemen mutu, bidang hukum, audit",
   "tips": [
    "Dengan tipe Harimau: Mereka mementingkan efisiensi. Sampaikan dulu kesimpulan dan penilaian Anda, detailnya menyusul.",
    "Dengan tipe Merak: Mereka mementingkan perasaan. Sebelum menunjukkan masalah, akui dulu apa yang sudah mereka lakukan dengan baik.",
    "Dengan tipe Koala: Mereka tidak suka konflik. Sampaikan pendapat Anda dengan nada yang lebih lembut."
   ]
  },
  "DI": {
   "name": "Harimau + Merak",
   "code": "Perpaduan DI",
   "one": "Anda punya daya dorong sekaligus daya tarik, dan bisa mengajak semua orang menuju satu tujuan.",
   "core": [
    "Anda punya ketegasan Harimau sekaligus semangat Merak, dan kekuatan keduanya hampir seimbang.",
    "Saat melihat peluang, Anda ingin segera bertindak, dan secara alami mengajak orang di sekitar ikut serta.",
    "Daripada bekerja keras sendirian, Anda terbiasa berdiri di depan dan memimpin sekelompok orang untuk maju.",
    "Sisi Harimau membuat Anda berani memutuskan dan bertanggung jawab; sisi Merak membantu Anda menginspirasi orang.",
    "Anda menggerakkan sesuatu bukan hanya dengan memberi instruksi, tetapi juga dengan visi dan semangat yang membuat orang mau mengikuti.",
    "Hal baru yang menantang paling membuat Anda terlibat. Pekerjaan yang tidak pernah berubah mudah membuat Anda kehilangan semangat."
   ],
   "good": [
    "Bisa memimpin dan mendorong: Anda bisa mengambil keputusan sekaligus menyemangati semua orang untuk bergerak bersama.",
    "Pandai memulai hal baru: Saat ada peluang baru, Anda cepat bertindak dan menemukan orang yang mendukung.",
    "Meyakinkan: Anda berbicara dengan percaya diri dan hangat, jadi orang mau percaya.",
    "Tanggap: Saat keadaan berubah, Anda bisa langsung mengubah arah dan menjaga semua orang tetap bergerak."
   ],
   "blind": [
    "Anda bergerak cepat, dan orang di sekitar bisa terdorong maju sebelum sempat berpikir matang.",
    "Anda memulai banyak hal sekaligus, jadi tindak lanjut dan detailnya bisa terabaikan.",
    "Rasa percaya diri dan semangat Anda kadang membuat orang yang lebih pendiam takut berbeda pendapat.",
    "Diskusi, proses, dan aturan yang panjang mudah membuat Anda kehilangan kesabaran."
   ],
   "comm": [
    "Anda berbicara dengan antusias, terus terang, dan penuh energi, dan suka diskusi cepat serta keputusan di tempat.",
    "Anda cenderung membicarakan visi dan gambaran besar dulu, dan masuk ke detail bisa terasa lambat.",
    "Makin antusias tanggapan lawan bicara, makin bersemangat Anda."
   ],
   "commTip": "Saat berbicara dengan tipe Harimau + Merak, ikuti tempo mereka. Bicarakan tujuan dan arah dulu, baru tambahkan detail. Jika tidak setuju, katakan langsung. Setelah itu, pastikan tenggat penting dan pembagian tugas secara tertulis.",
   "stress": [
    "Saat tertekan, Anda bisa menjadi lebih tidak sabar dan keras, ingin mengendalikan semuanya sendiri, atau memakai kemampuan membujuk dan wibawa untuk menepis keberatan.",
    "Anda juga bisa menyanggupi lebih banyak hal sekaligus, sehingga diri sendiri dan tim sama-sama kewalahan.",
    "Di balik reaksi ini sering ada keinginan besar agar semuanya berhasil."
   ],
   "stressTip": "Cari rekan yang teliti untuk membantu mengawasi detail dan kemajuan. Sebelum memutuskan, sengajalah berhenti sejenak dan tanyakan pendapat orang yang lebih pendiam.",
   "env": [
    "Cepat berubah, dengan tantangan baru dan hasil yang terlihat",
    "Kesempatan memimpin tim, tampil di depan, dan membuka bidang baru",
    "Kebebasan menentukan cara kerja, tanpa terlalu banyak aturan"
   ],
   "jobs": "Berwirausaha, manajer penjualan, manajer pemasaran, pengembangan bisnis baru, manajer merek, memimpin acara atau proyek",
   "tips": [
    "Dengan tipe Koala: Mereka butuh waktu untuk menyesuaikan diri. Pelankan diskusi, dan jangan mendesak mereka setuju saat itu juga.",
    "Dengan tipe Burung Hantu: Mereka mementingkan bukti. Saat mengusulkan ide baru, siapkan informasi dan langkah konkretnya.",
    "Dengan tipe Harimau atau Merak: Kalian langsung cocok, tetapi bisa sama-sama melewatkan risiko. Ingat untuk meminta seseorang memeriksa detailnya."
   ]
  },
  "IS": {
   "name": "Merak + Koala",
   "code": "Perpaduan IS",
   "one": "Anda hangat dan pengertian, dan membuat orang di sekitar merasa dihargai.",
   "core": [
    "Anda punya semangat Merak sekaligus kepedulian Koala, dan kekuatan keduanya hampir seimbang.",
    "Orang lain penting bagi Anda. Anda senang bersama mereka dan sangat peduli pada perasaan mereka.",
    "Anda pandai membangun hubungan dan menciptakan suasana hangat, dan sering menjadi orang di tim yang membuat orang lain merasa aman dan nyaman.",
    "Sisi Merak membantu Anda mudah memulai obrolan dan berteman; sisi Koala membuat Anda mau mendengarkan dan mendampingi orang dalam jangka panjang.",
    "Hubungan Anda biasanya bukan hanya luas, tetapi juga dalam.",
    "Bagi Anda, hubungan yang baik dan saling percaya adalah titik awal untuk bekerja dengan baik."
   ],
   "good": [
    "Disukai orang: Orang merasa Anda mudah didekati dan dipercaya, dan kenalan baru cepat merasa akrab.",
    "Berempati: Anda menyadari perasaan dan kebutuhan orang lain, dan menunjukkan perhatian pada waktu yang tepat.",
    "Pandai menyatukan: Saat pendapat berbeda-beda, Anda bisa menemukan cara yang diterima semua orang.",
    "Menciptakan suasana baik: Anda membuat kerja sama terasa ringan, dan anggota baru mudah berbaur."
   ],
   "blind": [
    "Anda sulit berkata tidak, jadi sering menahan diri melakukan hal yang tidak Anda inginkan.",
    "Anda sulit menyampaikan kritik yang perlu atau kabar buruk, jadi masalah bisa berlarut-larut.",
    "Saat memutuskan, Anda bisa terpengaruh perasaan, atau menunda karena khawatir membuat seseorang sedih.",
    "Angka, detail, dan aturan ketat bisa membuat Anda merasa berjarak dan kurang bersemangat."
   ],
   "comm": [
    "Anda berbicara dengan ramah dan lembut. Anda senang mengobrol dan menghargai percakapan dua arah.",
    "Anda biasanya menanyakan kabar dulu sebelum masuk ke urusan, dan memperhatikan apakah ucapan Anda bisa membuat orang tidak nyaman.",
    "Saat ada konflik, Anda cenderung menenangkan suasana dulu daripada langsung memperdebatkan siapa yang benar."
   ],
   "commTip": "Saat berbicara dengan tipe Merak + Koala, tanyakan kabar mereka dulu sebelum masuk ke urusan. Jika perlu mengkritik, lakukan secara pribadi dan lembut, dan sampaikan juga apa yang Anda hargai.",
   "stress": [
    "Saat tertekan, Anda bisa terlalu mengkhawatirkan pikiran orang lain dan terus menahan diri.",
    "Saat sedang sedih, Anda mungkin tidak mengatakannya dan tetap tersenyum. Lama-lama, Anda bisa tiba-tiba merasa sangat lelah dan ingin menjauh dari orang untuk sementara.",
    "Di balik reaksi ini sering ada kebiasaan selalu mengurus orang lain lebih dulu."
   ],
   "stressTip": "Berlatihlah berkata, \"Kali ini saya tidak bisa.\" Jaga diri Anda dulu, supaya bisa terus menjaga orang lain.",
   "env": [
    "Berpusat pada manusia, mengutamakan kerja sama dan kepedulian",
    "Suasana ramah dan saling mendukung, bukan persaingan sengit",
    "Hubungan jangka panjang, tempat Anda bisa melihat bagaimana Anda membantu orang lain"
   ],
   "jobs": "Hubungan pelanggan, sumber daya manusia, pendidikan, konseling, pekerjaan sosial, pengelola komunitas, layanan ritel",
   "tips": [
    "Dengan tipe Harimau: Mereka bicara terus terang, tetapi bukan berarti tidak peduli pada Anda. Mulai diskusi dari intinya, dan katakan langsung jika butuh waktu lebih.",
    "Dengan tipe Burung Hantu: Mereka mementingkan bukti. Siapkan detail konkret saat berbagi ide, dan mereka akan lebih percaya.",
    "Dengan tipe Merak atau Koala: Kalian rukun, tetapi bisa sama-sama menghindari percakapan yang sulit. Ingat untuk menyampaikan masalah."
   ]
  },
  "SC": {
   "name": "Koala + Burung Hantu",
   "code": "Perpaduan SC",
   "one": "Anda tenang, praktis, teliti, dan bisa diandalkan untuk menyelesaikan pekerjaan.",
   "core": [
    "Anda punya ketenangan Koala sekaligus ketelitian Burung Hantu, dan kekuatan keduanya hampir seimbang.",
    "Anda merencanakan pekerjaan dan melangkah tahap demi tahap. Anda mementingkan kualitas, juga kerukunan dalam tim.",
    "Anda tidak mencari sorotan, tetapi semua orang yakin menyerahkan sesuatu kepada Anda.",
    "Sisi Koala membuat Anda sabar dan mau bekerja sama dengan tim; sisi Burung Hantu membuat Anda memperhatikan detail dan berkeras mengerjakan dengan benar.",
    "Anda sering menjadi orang di tim yang diam-diam memeriksa: mungkin tidak bicara lebih dulu, tetapi melihat apa yang terlewat dan menyelesaikan semuanya langkah demi langkah."
   ],
   "good": [
    "Tenang dan bisa diandalkan: Kualitas kerja Anda konsisten dan jarang ada kesalahan.",
    "Teliti dan teratur: Anda mementingkan proses dan detail, dan merencanakan langkah sebelum mulai.",
    "Tekun jangka panjang: Anda bersedia mengerjakan satu hal dengan baik secara sabar dan terus-menerus.",
    "Bisa dipercaya: Anda melakukan apa yang Anda katakan, jadi orang percaya."
   ],
   "blind": [
    "Saat ada perubahan mendadak, Anda butuh waktu lebih lama untuk menyesuaikan diri.",
    "Anda jarang mengejar kesempatan atau menunjukkan kemampuan, jadi kerja keras Anda bisa luput dari perhatian.",
    "Anda cenderung memutuskan dengan hati-hati dan bisa melewatkan saat yang butuh tindakan cepat.",
    "Anda cenderung menyimpan pendapat yang berbeda, jadi orang lain mungkin tidak sadar Anda punya keraguan."
   ],
   "comm": [
    "Anda berbicara dengan tenang dan hati-hati, dan berpikir matang sebelum bicara.",
    "Anda suka tahu lebih dulu apa yang akan dibahas. Saat punya waktu bersiap, masukan Anda sering sangat membantu.",
    "Dalam kelompok besar atau suasana tegang, Anda biasanya mengamati dulu dan jarang langsung bicara."
   ],
   "commTip": "Saat berbicara dengan tipe Koala + Burung Hantu, kabarkan perubahan lebih awal, dengan penjelasan yang jelas dan waktu untuk bersiap. Jika ingin pendapat mereka, kirim pertanyaannya lebih dulu atau tanyakan secara pribadi.",
   "stress": [
    "Saat tertekan, Anda bisa menarik diri dan cemas, dan makin berpegang pada cara lama.",
    "Anda juga bisa memendam kekhawatiran, memeriksa berulang kali sendirian dan lembur untuk memperbaikinya.",
    "Di balik reaksi ini sering ada keinginan untuk tidak mengecewakan siapa pun."
   ],
   "stressTip": "Saat ada perubahan, tuliskan dulu \"apa yang tetap sama\". Itu akan membuat Anda lebih tenang. Cobalah juga menyampaikan pendapat atas inisiatif sendiri; ketelitian Anda justru yang dibutuhkan tim.",
   "env": [
    "Stabil, dengan proses dan peran yang jelas",
    "Mengutamakan kualitas dan keahlian, dengan waktu yang cukup untuk bekerja dengan baik",
    "Suasana tenang, tanpa harus terus bersaing atau tampil di depan orang"
   ],
   "jobs": "Manajemen administrasi, akuntansi, manajemen mutu, pengelolaan data, dukungan teknis, asisten peneliti, pegawai negeri",
   "tips": [
    "Dengan tipe Harimau: Mereka mementingkan kecepatan. Sampaikan kesimpulan dulu, lalu jelaskan kekhawatiran dan waktu yang Anda butuhkan.",
    "Dengan tipe Merak: Mereka punya banyak ide dan cepat berubah. Anda bisa membantu mengubah ide mereka menjadi langkah yang bisa dijalankan.",
    "Dengan tipe Koala atau Burung Hantu: Kerja sama kalian sangat stabil, tetapi bisa sama-sama menghindari perubahan. Sesekali baik juga mencoba cara baru."
   ]
  },
  "CD": {
   "name": "Harimau + Burung Hantu",
   "code": "Perpaduan DC",
   "one": "Anda logis dan tegas, dan mengejar hasil yang cepat sekaligus tepat.",
   "core": [
    "Anda punya ketelitian Burung Hantu sekaligus ketegasan Harimau, dan kekuatan keduanya hampir seimbang.",
    "Anda menghargai fakta dan logika, dan juga mementingkan hasil.",
    "Anda punya standar tinggi untuk diri sendiri dan orang lain. Anda pandai menganalisis masalah dan mendorong solusinya.",
    "Sisi Burung Hantu membantu Anda berpikir jernih dan mendalam; sisi Harimau membuat Anda berani memutuskan dan bertanggung jawab.",
    "Anda tidak berhenti di analisis, dan tidak bertindak sebelum berpikir matang.",
    "Saat menghadapi masalah rumit, sering kali Anda yang tenang menguraikannya lalu berkata, \"Kita lakukan begini saja.\""
   ],
   "good": [
    "Berpikir matang dan menuntaskan: Setelah analisis selesai, Anda bisa mewujudkannya menjadi tindakan.",
    "Standar tinggi: Anda menuntut kualitas, dan hasil kerja Anda tahan diperiksa.",
    "Objektif: Anda berfokus pada fakta dan tidak mudah terpengaruh emosi atau hubungan pribadi.",
    "Memecahkan masalah rumit: Saat menghadapi masalah sulit, Anda dengan tenang menguraikannya dan menemukan yang paling penting."
   ],
   "blind": [
    "Karena bicara terus terang dan tepat, Anda bisa dianggap dingin atau keras.",
    "Saat fokus pada masalahnya, Anda bisa melewatkan suasana dan perasaan orang lain.",
    "Anda menuntut banyak dari diri sendiri dan cenderung menilai orang lain dengan standar yang sama, jadi bisa kurang sabar pada orang yang belum mencapainya.",
    "Anda percaya pada penilaian sendiri dan kadang sulit menerima cara orang lain."
   ],
   "comm": [
    "Anda berbicara singkat dan logis. Anda menunjukkan masalah secara langsung dan menjelaskan alasannya.",
    "Anda lebih suka diskusi yang berdasar dan menghasilkan kesimpulan, dan kurang sabar dengan rapat tanpa pokok yang jelas.",
    "Masukan Anda biasanya sangat spesifik, tetapi Anda tidak selalu memikirkan dulu bagaimana rasanya bagi yang mendengar."
   ],
   "commTip": "Saat berbicara dengan tipe Harimau + Burung Hantu, gunakan data dan logika, dan sampaikan masalah serta solusinya langsung. Boleh tidak setuju, tetapi siapkan alasannya.",
   "stress": [
    "Saat tertekan, Anda bisa menjadi lebih kritis dan ketat, mengambil semuanya sendiri, dan enggan menyerahkan tugas kepada orang lain.",
    "Anda juga bisa menaikkan standar lebih tinggi lagi, sehingga diri sendiri dan tim sama-sama kewalahan.",
    "Di balik reaksi ini sering ada rasa tanggung jawab yang besar terhadap hasil."
   ],
   "stressTip": "Saat memberi masukan, tambahkan satu kalimat pengakuan, dan tim akan lebih mau mengikuti standar Anda. Tanyakan juga pada diri sendiri, \"Apakah ini memang harus saya kerjakan sendiri?\"",
   "env": [
    "Mengutamakan keahlian, standar, dan hasil",
    "Ruang untuk menilai sendiri dan mendorong perbaikan",
    "Orang dinilai dari kemampuan dan kinerja, bukan koneksi pribadi"
   ],
   "jobs": "Manajer teknik, analis strategi, keuangan, konsultan manajemen, pakar teknis, perbaikan proses",
   "tips": [
    "Dengan tipe Merak: Mereka mementingkan perasaan dan interaksi. Sebelum menunjukkan masalah, akui dulu apa yang sudah mereka lakukan dengan baik.",
    "Dengan tipe Koala: Mereka tidak suka konflik. Jika ada yang perlu diubah, kabarkan lebih awal dengan nada yang lebih lembut.",
    "Dengan tipe Burung Hantu atau Harimau: Komunikasi kalian sangat efisien, tetapi saat berbeda pendapat bisa mudah buntu. Sepakati lebih dulu cara mengambil keputusan."
   ]
  },
  "DS": {
   "name": "Harimau + Koala",
   "code": "Pasangan Berlawanan DS",
   "one": "Anda tegas namun peduli, dan bisa menemukan keseimbangan antara tujuan dan manusia.",
   "core": [
    "Anda punya dua sifat yang berlawanan arah: ketegasan dan fokus pada hasil dari Harimau, serta kesabaran dan kerukunan dari Koala. Keduanya kuat dalam diri Anda.",
    "Dalam teori DISC, kedua kecenderungan ini berada di sisi yang berseberangan: yang satu mendorong maju, yang lain tenang menyesuaikan diri dengan orang lain.",
    "Anda mungkin berganti sisi sesuai situasi: tegas dan mendorong di tempat kerja, tetapi santai bersama teman atau keluarga.",
    "Anda juga mungkin sangat teguh pada tujuan, sambil menjaga perasaan semua orang dalam cara mencapainya.",
    "Saat kedua sifat ini bekerja sama dengan baik, Anda bisa membuat semuanya bergerak sekaligus membuat orang mau mengikuti."
   ],
   "good": [
    "Menyeimbangkan tujuan dan manusia: Anda bisa mendorong kemajuan tanpa membuat orang merasa dikorbankan.",
    "Tegas tetapi tidak kasar: Anda bisa mempertahankan pendirian sekaligus menjaga hubungan baik.",
    "Menyesuaikan dengan situasi: Tegas saat perlu, menerima saat perlu.",
    "Dipercaya dan diikuti: Orang tahu Anda punya arah, dan tahu Anda akan menjaga mereka."
   ],
   "blind": [
    "Anda biasanya santai, tetapi begitu sampai batasnya, Anda menjadi tegas. Orang lain bisa merasa Anda tiba-tiba berubah.",
    "Karena ingin menjaga kemajuan sekaligus setiap orang, Anda bisa memikul terlalu banyak tanggung jawab.",
    "Anda berpegang teguh pada arah yang sudah diputuskan, jadi perubahan rencana mendadak terasa berat.",
    "Anda cenderung memikul semuanya sendiri dan jarang memberi tahu orang lain bahwa Anda sedang tertekan."
   ],
   "tension": [
    "Anda ingin mendorong maju, tetapi khawatir melukai perasaan orang, jadi bisa ragu di antara keduanya.",
    "Orang lain bisa melihat Anda \"kadang sangat keras, kadang sangat santai\" dan merasa sulit menebak Anda.",
    "Lama berganti-ganti di antara dua peran bisa menumpuk stres."
   ],
   "comm": [
    "Anda berbicara langsung atau lembut sesuai situasi: jelas dan langsung soal tujuan dan keputusan, lebih pelan dan penuh perhatian saat menyangkut perasaan orang.",
    "Anda biasanya mau mendengarkan semua orang dulu, tetapi sering sudah punya arah dalam pikiran."
   ],
   "commTip": "Untuk memahami tipe Harimau + Koala, Anda bisa bertanya langsung: \"Kali ini kamu lebih mementingkan hasilnya, atau perasaan semua orang?\" Mereka biasanya akan menjawab dengan jujur.",
   "stress": [
    "Saat tertekan, Anda bisa berayun antara keras dan mengalah: sebentar ingin memutuskan semuanya sendiri, sebentar kemudian mengikuti semuanya.",
    "Anda juga bisa tampak tenang di luar, padahal makin kesal di dalam.",
    "Di balik reaksi ini sering ada keinginan mengurus tugas sekaligus setiap orang."
   ],
   "stressTip": "Cari tahu dulu apa yang paling penting kali ini, lalu putuskan mau bertahan atau mengikuti. Anda juga bisa memberi tahu orang sekitar apakah Anda ingin \"maju dulu\" atau \"mendengar semua orang dulu\", supaya mereka tidak salah menebak.",
   "env": [
    "Peran yang perlu menjaga hasil sekaligus manusia",
    "Tujuan yang jelas, dengan tim stabil yang saling percaya",
    "Memimpin kelompok yang sama dalam jangka panjang, bukan terus berganti tim"
   ],
   "jobs": "Ketua tim, koordinator proyek, manajer toko, pelatih olahraga, manajemen layanan perawatan, manajer operasional",
   "tips": [
    "Dengan tipe Merak: Mereka punya banyak ide dan bergerak cepat. Anda bisa membantu mengubah semangat mereka menjadi tujuan yang konkret.",
    "Dengan tipe Burung Hantu: Mereka mementingkan bukti. Sebelum mendorong keputusan, beri mereka informasi dan waktu berpikir.",
    "Dengan tipe Harimau atau Koala: Anda memahami keduanya, jadi saat mereka berselisih, Anda bisa membantu masing-masing mengungkapkan apa yang dipedulikan pihak lain."
   ],
   "note": [
    "Pasangan berlawanan berarti skor Anda tinggi pada dua kecenderungan yang berlawanan arah.",
    "Jika ini tidak terasa seperti Anda, lihat skor tiap hewan di grafik di atas dan pikirkan mana yang lebih dekat dengan keseharian Anda.",
    "Anda juga bisa mengerjakan tes lagi setelah beberapa waktu."
   ]
  },
  "IC": {
   "name": "Merak + Burung Hantu",
   "code": "Pasangan Berlawanan IC",
   "one": "Anda antusias namun teliti, dan bisa membuat hal rumit menjadi jelas dan menarik.",
   "core": [
    "Anda punya dua sifat yang berlawanan arah: semangat Merak yang terbuka, serta ketepatan dan ketelitian Burung Hantu. Keduanya kuat dalam diri Anda.",
    "Dalam teori DISC, kedua kecenderungan ini berada di sisi yang berseberangan: yang satu terbuka dan berfokus pada orang dan suasana, yang lain tertutup dan berfokus pada fakta dan ketepatan.",
    "Anda mungkin memukau di panggung, tetapi sangat teliti saat bersiap.",
    "Anda juga mungkin ramai bersama orang yang sudah akrab, tetapi sangat cermat soal detail di tempat kerja.",
    "Saat kedua sifat ini bekerja sama dengan baik, Anda bisa membuat materi ahli terasa hidup, sehingga orang mengerti sekaligus percaya."
   ],
   "good": [
    "Ekspresif sekaligus ahli: Anda bisa membuat materi ahli mudah dipahami dan menarik.",
    "Kreatif sekaligus teliti: Ide Anda segar, dan tetap tahan diperiksa.",
    "Cocok dengan berbagai orang: Anda akrab dengan orang yang antusias dan bisa mendalam dengan orang yang cermat.",
    "Meyakinkan dengan bukti: Orang merasa Anda menarik sekaligus bisa dipercaya."
   ],
   "blind": [
    "Karena menuntut banyak dari diri sendiri, Anda bisa bersiap terlalu lama dan melewatkan waktu yang tepat untuk berbagi.",
    "Anda peduli pada pandangan orang sekaligus pada ketepatan, jadi bisa terlalu keras pada diri sendiri.",
    "Saat bersemangat, Anda punya banyak ide; saat sudah tenang, Anda menolaknya satu per satu, dan semuanya tetap di tempat.",
    "Berusaha menjaga orang sekaligus detail bisa menguras tenaga dan membuat Anda lelah."
   ],
   "tension": [
    "Anda ingin berekspresi dengan bebas, tetapi khawatir belum sempurna.",
    "Anda bimbang antara \"sampaikan sekarang\" dan \"periksa sekali lagi\".",
    "Orang lain bisa sulit menebak gaya Anda yang sebenarnya."
   ],
   "comm": [
    "Anda menjelaskan dengan hidup dan menarik, dan mendukungnya dengan bukti.",
    "Anda suka berbagi, tetapi memastikan isinya benar dulu. Saat ditanya soal detail, Anda biasanya bisa menjawab.",
    "Di tempat yang asing Anda mungkin lebih pendiam, dan baru menunjukkan sisi ramai setelah akrab."
   ],
   "commTip": "Saat berdiskusi dengan tipe Merak + Burung Hantu, tawarkan ide sekaligus informasi, karena mereka menghargai keduanya. Saat memberi masukan, mulailah dari yang Anda hargai, lalu tunjukkan dengan spesifik apa yang bisa disesuaikan.",
   "stress": [
    "Saat tertekan, Anda bisa bersiap berlebihan dan terus merevisi.",
    "Emosi Anda juga bisa lebih naik turun: sebentar penuh energi, sebentar kemudian merasa belum cukup baik.",
    "Di balik reaksi ini sering ada keinginan untuk mengesankan sekaligus benar."
   ],
   "stressTip": "Tentukan situasi mana yang perlu sempurna dan mana yang cukup selesai. Beri diri Anda tenggat: \"sampai di sini, lalu diserahkan.\"",
   "env": [
    "Peran yang menjelaskan materi ahli kepada orang lain",
    "Ruang untuk berkreasi, dengan perhatian pada kualitas dan keahlian",
    "Waktu untuk bersiap dengan baik, serta kesempatan tampil dan berbagi"
   ],
   "jobs": "Pelatih atau pembicara, konsultan, manajer produk, penjualan teknis, pembuat konten edukasi, peneliti pengguna",
   "tips": [
    "Dengan tipe Harimau: Mereka mementingkan kecepatan. Sampaikan dulu kesimpulan dan saran Anda, tambahkan detail saat mereka bertanya.",
    "Dengan tipe Koala: Mereka suka ritme yang tenang. Sampaikan ide baru satu per satu dan beri mereka waktu mencernanya.",
    "Dengan tipe Merak atau Burung Hantu: Anda memahami keduanya, jadi bisa membantu yang antusias menambahkan bukti dan membantu yang teliti menjelaskan idenya dengan lebih jelas."
   ],
   "note": [
    "Pasangan berlawanan berarti skor Anda tinggi pada dua kecenderungan yang berlawanan arah.",
    "Jika ini tidak terasa seperti Anda, lihat skor tiap hewan di grafik di atas dan pikirkan mana yang lebih dekat dengan keseharian Anda.",
    "Anda juga bisa mengerjakan tes lagi setelah beberapa waktu."
   ]
  },
  "CH": {
   "name": "Bunglon",
   "code": "Seimbang",
   "one": "Anda bisa berganti gaya sesuai situasi, dan menemukan cara yang pas di mana pun berada.",
   "core": [
    "Skor keempat kecenderungan Anda sangat berdekatan, tidak ada satu pun yang menonjol.",
    "Ini bisa berarti Anda mampu menyesuaikan diri dengan situasi dan orang: tegas saat perlu keputusan, bersemangat saat suasana perlu dihidupkan, sabar saat orang lain butuh dukungan, dan teliti saat perlu ketepatan.",
    "Mungkin sulit menggambarkan Anda dengan satu kata: rekan kerja melihat Anda teratur, teman merasa Anda enak diajak bicara, dan keluarga menganggap Anda bisa diandalkan.",
    "Tidak punya satu label bukan berarti Anda tidak punya kepribadian. Anda hanya cenderung melihat situasi dulu, baru memilih cara yang paling cocok."
   ],
   "good": [
    "Mudah beradaptasi: Anda bisa menemukan cara yang cocok di berbagai lingkungan.",
    "Memahami orang yang berbeda: Anda mudah melihat dari sudut pandang orang lain.",
    "Jembatan alami: Anda bisa membantu orang dengan gaya berbeda berkomunikasi dan mencari jalan tengah.",
    "Tenang menghadapi perubahan: Saat keadaan berubah, Anda bisa beralih ke cara lain dan terus melangkah."
   ],
   "blind": [
    "Orang lain bisa sulit melihat gaya inti Anda dan merasa belum benar-benar mengenal Anda.",
    "Kadang Anda sendiri tidak yakin cara mana yang sebenarnya Anda sukai.",
    "Terus menyesuaikan diri dengan lingkungan lama-lama bisa melelahkan.",
    "Karena semua cara terasa boleh, Anda bisa lebih sulit memutuskan saat perlu bersikap jelas."
   ],
   "comm": [
    "Anda menyesuaikan cara bicara dengan lawan bicara: langsung ke inti dengan orang yang terus terang, mengobrol santai dengan orang yang antusias, memelankan tempo dengan orang yang butuh waktu, dan membahas informasi dengan orang yang mementingkan bukti.",
    "Anda bisa berkomunikasi dengan kebanyakan orang dan sering menjadi tempat orang meminta saran."
   ],
   "commTip": "Untuk mengetahui apa yang sebenarnya dipikirkan Bunglon, tanyakan langsung: \"Kalau terserah kamu, kamu mau bagaimana?\" Jangan hanya menilai dari cara mereka mengikuti orang lain.",
   "stress": [
    "Saat tertekan, Anda bisa tidak yakin harus bagaimana dan bolak-balik di antara beberapa cara.",
    "Anda juga bisa terlalu mengikuti harapan orang lain dan melupakan kebutuhan sendiri.",
    "Di balik reaksi ini sering ada kebiasaan memikirkan semua orang."
   ],
   "stressTip": "Sesekali, tanyakan pada diri sendiri: \"Kalau tidak perlu menyesuaikan diri dengan siapa pun, cara apa yang paling nyaman bagi saya?\"",
   "env": [
    "Lingkungan yang butuh kerja sama lintas tim dan berbagai peran",
    "Pekerjaan yang beragam, bertemu orang dan tugas yang berbeda-beda",
    "Situasi yang butuh seseorang untuk menemukan titik temu di antara berbagai pendapat"
   ],
   "jobs": "Koordinator proyek, penghubung lintas tim, konsultan, anggota tim startup, manajemen operasional, koordinator acara",
   "tips": [
    "Dengan tipe Harimau: Sampaikan sikap Anda secara langsung, dan mereka akan lebih menghargai Anda.",
    "Dengan tipe Merak: Anda bisa mengimbangi antusiasme mereka, dan juga membawa obrolan kembali ke inti saat perlu.",
    "Dengan tipe Koala: Keluwesan Anda membuat mereka tenang. Saat ada perubahan, beri mereka sedikit lebih banyak waktu untuk bersiap.",
    "Dengan tipe Burung Hantu: Mereka menghargai konsistensi. Usahakan tidak terlalu sering mengubah standar dan cara yang sudah ditetapkan."
   ],
   "note": [
    "Skor yang berdekatan pada keempatnya bisa berarti Anda memang sangat luwes.",
    "Bisa juga karena Anda sedang mengalami perubahan dalam hidup atau pekerjaan, atau karena membayangkan situasi yang berbeda saat menjawab (misalnya memikirkan pekerjaan untuk sebagian pertanyaan dan rumah untuk yang lain).",
    "Anda bisa melihat hewan mana yang sedikit lebih tinggi di grafik di atas, atau mengerjakan tes lagi nanti sambil membayangkan situasi yang sama dari awal sampai akhir."
   ]
  }
 },
 "SUB": {
  "DI": "Ketegasan Anda disertai semangat. Saat mendorong sesuatu, Anda memakai ajakan dan dorongan, bukan hanya instruksi.",
  "DS": "Ketegasan Anda disertai kesabaran. Anda mementingkan hasil, tetapi juga memikirkan perasaan tim dan mau menunggu agar semua orang maju bersama.",
  "DC": "Ketegasan Anda disertai ketelitian. Anda cepat memutuskan, tetapi memegang informasi penting dulu, agar cepat sekaligus tepat.",
  "ID": "Semangat Anda disertai daya dorong. Anda tidak hanya menginspirasi orang, tetapi juga memimpin untuk mewujudkannya.",
  "IS": "Semangat Anda disertai kelembutan. Selain mencairkan suasana, Anda juga peduli apakah semua orang merasa nyaman.",
  "IC": "Semangat Anda disertai perhatian pada detail. Saat berbagi ide, ada isi nyata di baliknya, jadi orang merasa Anda menarik sekaligus bisa dipercaya.",
  "SD": "Ketenangan Anda disertai keteguhan. Anda biasanya santai, tetapi berpegang pada prinsip untuk hal yang penting.",
  "SI": "Ketenangan Anda disertai keramahan. Anda bisa diandalkan dan mudah bergaul.",
  "SC": "Ketenangan Anda disertai ketelitian. Anda bekerja dengan praktis dan hati-hati, dan tugas yang diberikan jarang bermasalah.",
  "CD": "Ketelitian Anda disertai ketegasan. Setelah analisis selesai, Anda mewujudkannya menjadi tindakan, tidak berhenti di gagasan.",
  "CI": "Ketelitian Anda disertai kepandaian berbicara. Anda bisa menjelaskan analisis rumit dengan jelas dan sederhana.",
  "CS": "Ketelitian Anda disertai kesabaran. Anda bersedia meluangkan waktu untuk mengerjakan sesuatu dengan baik, dan juga memikirkan perasaan rekan kerja."
 }
};
