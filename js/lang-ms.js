/* 馬來文文字（測驗與報告）。結構和中文原文相同，選這個語言時才載入。
   改中文後要同時更新這裡，再執行 node tests/lang-src/update.mjs ms 記下對應的中文版本。 */
window.DISC_LANG_MS = {
 "code": "ms",
 "htmlLang": "ms",
 "locale": "ms-MY",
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
  "site.title": "Apakah Haiwan dalam Diri Anda? | Ujian Gaya Tingkah Laku DISC",
  "site.desc": "Setiap orang ada Harimau, Merak, Koala dan Burung Hantu dalam diri, cuma kadarnya berbeza. 46 soalan, kira-kira 5–10 minit, untuk mengenali haiwan dalam diri anda.",
  "bar.brand": "Apakah Haiwan dalam Diri Anda?",
  "bar.nav": "Navigasi laman",
  "bar.disc": "Tentang Ujian Gaya Tingkah Laku DISC",
  "bar.qmode": "Tunjukkan semua soalan",
  "bar.theme": "Mod gelap",
  "bar.share": "Kongsi ujian ini dengan rakan",
  "menu.btn": "Menu",
  "menu.account": "Akaun",
  "menu.signin": "Log masuk dengan Google",
  "menu.signinSub": "Lihat keputusan anda pada mana-mana peranti",
  "menu.settings": "Tetapan",
  "menu.on": "Hidup",
  "menu.off": "Mati",
  "bar.lang": "Bahasa",
  "lang.fail": "Bahasa ini tidak tersedia buat masa ini. Memaparkan bahasa Cina.／This language is unavailable right now. Showing Chinese.",
  "peer.title": "Lihat Diri dari Sudut Lain",
  "peer.new": "Baru",
  "tab.nav": "Tukar keputusan",
  "tab.mine": "Keputusan saya",
  "tab.others": "Kata orang lain",
  "tab.invited": "Sudah dijemput",
  "tab.replies": "{n} balasan",
  "tab.replies.one": "{n} balasan",
  "none.tPhone": "Tiada keputusan ujian pada telefon ini",
  "none.tPc": "Tiada keputusan ujian pada komputer ini",
  "none.b": "Keputusan anda hanya disimpan pada telefon atau komputer yang anda gunakan semasa menjawab. Jika anda pernah log masuk dan menyimpannya, log masuk untuk membukanya. Anda juga boleh menjawab semula ujian di sini.",
  "none.bIn": "Anda sudah log masuk. Buka keputusan yang disimpan di \"Keputusan lepas saya\", atau jawab semula ujian di sini.",
  "none.bOff": "Keputusan anda hanya disimpan pada telefon atau komputer yang anda gunakan semasa menjawab. Buka pada peranti itu, atau jawab semula ujian di sini.",
  "none.quiz": "Jawab semula ujian",
  "none.peer": "Kembali ke \"Kata orang lain\"",
  "peer.self": "Pandangan anda sendiri",
  "peer.others": "Kata orang lain",
  "peer.wait": "Menunggu balasan",
  "peer.q": "Anda menggambarkan diri sebagai {ak}. Adakah rakan-rakan melihat anda begitu juga?",
  "peer.p": "Menurut \"Tetingkap Johari\", satu teori psikologi, maklum balas orang lain membantu kita mengenali diri dengan lebih menyeluruh. Jemput rakan, keluarga, guru atau sesiapa sahaja yang anda percayai untuk meluangkan 2–3 minit menjawab ujian ringkas, dan lihat diri anda \"dari sudut lain\".",
  "peer.btn": "Lihat saya di mata orang lain",
  "peer.cmp": "Lihat perbandingan",
  "peer.hint": "Anda boleh menjemput orang selepas jawapan anda dihantar.",
  "peer.teaser": "Adakah orang lain juga melihat anda sebagai {a}? ↓",
  "peer.hist.see": "Lihat saya di mata orang lain ({n} balasan) ›",
  "peer.hist.see.one": "Lihat saya di mata orang lain ({n} balasan) ›",
  "peer.hist.go": "Lihat saya di mata orang lain ›",
  "home.h1": "Apakah Haiwan dalam Diri Anda?",
  "home.intro": "Ujian ini berdasarkan teori DISC yang diperkenalkan oleh ahli psikologi William Marston pada tahun 1928. Teori ini membahagikan gaya tingkah laku kepada empat kecenderungan, setiap satu diwakili seekor haiwan.",
  "home.tcode.D": "D Dominasi",
  "home.tcode.I": "I Pengaruh",
  "home.tcode.S": "S Kestabilan",
  "home.tcode.C": "C Ketelitian",
  "home.p1": "Keempat-empat haiwan ini ada dalam diri setiap orang, cuma kadarnya berbeza. Tiada jenis yang lebih baik; masing-masing ada kekuatan dan titik buta.",
  "home.p2": "46 soalan, kira-kira 5–10 minit. Ikut gerak hati dan pilih yang paling sesuai dengan diri anda, bukan yang anda harapkan.",
  "sc.hint": "Pilih yang biasanya anda buat",
  "sc.kbd": "Boleh juga menjawab dengan kekunci nombor 1–4",
  "sc.aria": "Pilih yang paling mirip dengan anda",
  "vs.fixed": "Skor ialah peratusan kekerapan anda memilih cara bertindak haiwan itu. Jumlah keempat-empatnya kira-kira 100, jadi purata setiap orang ialah 25. Skor menunjukkan bahagian empat haiwan dalam diri anda, bukan kebolehan, dan bukan soal baik atau buruk.",
  "home.p3": "Selepas selesai, anda akan mendapat laporan peribadi percuma: haiwan dalam diri anda, carta empat kecenderungan, serta cadangan komunikasi dan kerjaya.",
  "home.note": "Nota: Keputusan ini untuk rujukan sahaja dan bukan markah kebolehan anda. Jawapan anda akan disimpan untuk menambah baik ujian dan sistem, dan tidak digunakan untuk tujuan lain. ",
  "home.see": "Lihat ",
  "home.privacy": "Dasar Privasi",
  "home.end": ".",
  "home.consent": "Saya faham keputusan ini untuk rujukan sahaja, dan saya bersetuju jawapan saya disimpan.",
  "home.needAgree": "Tandakan dahulu kotak di atas, kemudian tekan butang sekali lagi.",
  "home.start": "Mula ujian",
  "home.resume": "Sambung yang tadi",
  "home.viewResult": "Lihat keputusan saya",
  "home.myResults": "Keputusan lepas saya",
  "home.other": "Lihat keputusan saya yang lain",
  "home.otherGo": "Sambung ujian yang lain",
  "gate.label": "Kelas yang akan anda sertai",
  "gate.result": "Anda pernah menjawab ujian pada peranti ini. Keputusan itu <b>tidak dikira untuk kelas ini</b>, jadi sila jawab semula untuk kelas ini.",
  "gate.progress": "Ada ujian yang belum selesai pada peranti ini. Ujian itu <b>tidak dikira untuk kelas ini</b>, jadi sila mula dari awal untuk kelas ini.",
  "gate.keep": "46 soalan, kira-kira 5–10 minit. Jawapan anda yang terdahulu masih disimpan.",
  "gate.start": "Mula ujian untuk kelas ini",
  "gate.old": "Lihat keputusan terdahulu sahaja",
  "gate.resume": "Sambung ujian terdahulu",
  "class.ok": "Kelas: {name}",
  "class.notOpen": "Aktiviti ini belum bermula. Sila tunggu sehingga pengajar meminta anda mula.",
  "class.closed": "Aktiviti ini sudah tamat. Jika anda masih perlu menjawab ujian, sila hubungi pengajar anda.",
  "class.bad": "Pautan aktiviti ini ada masalah. Sila hubungi pengajar anda.",
  "rd.title": "Mula semula?",
  "rd.progress": "Anda sudah menjawab {n} soalan. Jika mula semula, jawapan itu akan dipadam dan ujian bermula dari soalan 1. Tindakan ini tidak boleh dibatalkan.",
  "rd.progress.one": "Anda sudah menjawab 1 soalan. Jika mula semula, jawapan itu akan dipadam dan ujian bermula dari soalan 1. Tindakan ini tidak boleh dibatalkan.",
  "rd.result": "Jika mula semula, keputusan yang disimpan dalam pelayar ini akan dipadam. Tindakan ini tidak boleh dibatalkan. Jika mahu menyimpannya, buka \"Lihat keputusan saya\" dan simpan imej keputusan dahulu.",
  "quiz.count": "Soalan {n} daripada {total}",
  "quiz.countList": "{n} daripada {total} dijawab",
  "quiz.hint": "Ikut gerak hati pertama",
  "quiz.pct": "{p}% siap",
  "quiz.time": "Masa {t}",
  "quiz.optsAria": "Sejauh mana ini menggambarkan diri anda",
  "quiz.prev": "Sebelumnya",
  "quiz.kbd": "Anda juga boleh menjawab dengan kekunci nombor 1–5",
  "quiz.next": "Seterusnya",
  "quiz.demo": "Demo: isi secara automatik (untuk ujian)",
  "quiz.missToast": "Soalan {n} belum dijawab.",
  "quiz.qn": "Soalan {n}",
  "quiz.miss": "Belum dijawab",
  "quiz.err": "{n} soalan belum dijawab. Kami bawa anda ke soalan {q}.",
  "quiz.err.one": "1 soalan belum dijawab. Kami bawa anda ke soalan {q}.",
  "blind.h": "Ikut gerak hati: pilih huraian yang paling mirip dengan anda",
  "info.h": "Tentang anda",
  "info.name": "Nama",
  "info.emailHint": "Jika anda ingin menerima ujian psikologi lain pada masa hadapan, tinggalkan e-mel anda.",
  "info.age": "Kumpulan umur",
  "info.gender": "Jantina",
  "info.edu": "Pendidikan",
  "info.job": "Status pekerjaan",
  "info.jobOther": "Lain-lain, sila nyatakan",
  "info.school": "Sekolah atau universiti (sekarang atau terakhir)",
  "info.major": "Bidang pengajian (sekarang atau terakhir)",
  "info.choose": "Sila pilih",
  "fu.legend": "Ingin mengenali diri dengan lebih mendalam?",
  "fu.want": "Saya ingin tahu hala tuju kerjaya yang sesuai, atau mahu perunding menerangkan keputusan ini dengan lebih mendalam.",
  "fu.more": "Jika berminat, sila tinggalkan maklumat hubungan anda.",
  "fu.phone": "Telefon",
  "line.text": "Jika berminat, sertai LINE rasmi kami:",
  "err.email": "Alamat e-mel ini nampaknya belum lengkap. Contoh: name@example.com. Boleh juga dibiarkan kosong.",
  "err.name": "Sila isi nama anda.",
  "err.pick": "Sila pilih satu.",
  "err.fill": "Sila isi ruangan ini.",
  "err.phone": "Nombor telefon ini nampaknya belum lengkap. Contoh: 0912-345-678. Boleh juga dibiarkan kosong.",
  "err.line": "ID LINE mengandungi 4–20 huruf, nombor atau . _ -. Anda boleh menemuinya dalam profil LINE. Boleh juga dibiarkan kosong.",
  "info.next": "Lihat keputusan saya",
  "info.sending": "Menghantar jawapan…",
  "info.wait": "Biasanya hanya beberapa saat. Jangan tutup halaman ini.",
  "hd.title": "Kembali ke halaman utama?",
  "hd.progress": "Kemajuan anda disimpan dalam pelayar ini. Nanti, pilih \"Sambung yang tadi\" di halaman utama untuk meneruskan dari soalan terakhir.",
  "hd.progressStay": "Terus menjawab",
  "hd.result": "Keputusan anda disimpan dalam pelayar ini. Nanti, pilih \"Lihat keputusan saya\" di halaman utama untuk membukanya semula. Jika anda menjawab semula ujian, keputusan ini akan diganti dengan yang baharu.",
  "hd.resultStay": "Kekal di halaman ini",
  "nav.home": "Kembali ke halaman utama",
  "hd.leaveTitle": "Tinggalkan ujian?",
  "hd.leave": "Tinggalkan ujian",
  "chart.up": "Proaktif",
  "chart.down": "Menyesuaikan diri",
  "chart.left": "Fokus pada tugas",
  "chart.right": "Fokus pada orang",
  "chart.aria": "Carta empat arah DISC: {list}. Purata anda: {avg}",
  "score.item": "{lbl} {n}",
  "vs.cham": "Keempat-empat skor anda sangat hampir. Tiada haiwan yang jauh lebih menonjol atau jauh lebih jarang muncul, jadi anda boleh bertukar gaya mengikut keadaan.",
  "vs.dash": "Garis putus-putus ialah purata empat haiwan anda ({avg}), digunakan untuk membandingkan mana yang lebih tinggi atau lebih rendah.",
  "vs.habit": "Purata yang tinggi atau rendah tidak menunjukkan kebolehan, dan bukan soal baik atau buruk. Ia bergantung pada cara anda biasa menjawab (contohnya, jika sering memilih \"Sangat sesuai\", purata anda lebih tinggi).",
  "vs.above": "<b>Melebihi purata</b>: {list}. Lebih dekat dengan gaya tingkah laku anda; muncul secara semula jadi tanpa usaha khas.",
  "vs.equal": "<b>Sama dengan purata</b>: {list}. Muncul sekali-sekala, tetapi bukan gaya utama anda.",
  "vs.below": "<b>Di bawah purata</b>: {list}. Gaya yang lebih jarang anda tunjukkan. Bukan tidak boleh, cuma perlu lebih usaha.",
  "donut.n2": "Semakin besar bahagiannya, semakin kuat haiwan itu dalam diri anda.",
  "donut.single": "Bahagian {lbl} paling besar, jadi inilah haiwan dalam diri anda.",
  "donut.two": "Bahagian {a} dan {b} paling besar dan sangat hampir, jadi kedua-duanya ialah haiwan dalam diri anda.",
  "donut.cham": "Bahagian keempat-empat haiwan hampir sama, jadi anda ialah Sesumpah.",
  "res.chamShort": "Sesumpah",
  "res.plusShort": " + ",
  "res.plusMark": "+",
  "res.plusTitle": " + ",
  "res.cham": "Sesumpah (Seimbang)",
  "res.tfull": "{lbl}",
  "sub.combo": "Gabungan {ab}",
  "sub.diag": "Pasangan Bertentangan {ab}",
  "prom.high": "Antara empat haiwan anda, {a} paling menonjol, jelas melebihi yang lain.",
  "prom.mid": "Antara empat haiwan anda, {a} paling menonjol, dan {b} juga memainkan peranan.",
  "prom.low": "Antara empat haiwan anda, {a} hanya sedikit mendahului {b}, dan kedua-duanya jelas kelihatan.",
  "donut.center": "Haiwan anda",
  "donut.aria": "Komposisi haiwan: {list}",
  "pct.item": "{lbl} {n}%",
  "bars.aria": "{list}. Maksimum 100. Purata anda: {avg}",
  "avg.short": "Purata anda {avg}",
  "fold.more": ", dan lain-lain ({n} topik)",
  "fold.title": "Analisis terperinci",
  "fold.open": "Ketik untuk melihat analisis penuh",
  "fold.close": "Sembunyikan analisis",
  "sec.core": "Sifat utama",
  "sec.good": "Kekuatan anda",
  "sec.blind": "Kemungkinan titik buta",
  "sec.tension": "Tarik-menarik antara dua sifat",
  "sec.comm": "Cara anda berkomunikasi",
  "sec.commTip": "Untuk orang di sekeliling anda",
  "sec.stress": "Anda ketika tertekan",
  "sec.stressTip": "Satu cadangan kecil",
  "sec.env": "Persekitaran dan hala tuju kerja yang sesuai",
  "sec.jobs": "Hala tuju yang mungkin (untuk rujukan sahaja)",
  "sec.tips": "Cara bergaul dengan haiwan lain",
  "sec.note": "Tentang keputusan ini",
  "disclaimer": "Kandungan di atas hanya untuk mengenali diri, bukan markah kebolehan anda.",
  "meta.n": "{n} soalan dijawab",
  "meta.time": "Masa diambil: {d}",
  "meta.date": "Selesai pada {date}",
  "dur.ms": "{m} min {s} saat",
  "dur.s": "{s} saat",
  "res.analyzing": "Menganalisis jawapan anda…",
  "sync.sending": "Menghantar jawapan…",
  "sync.sent": "Jawapan anda sudah dihantar. Terima kasih kerana mengambil bahagian.",
  "sync.pending": "Jawapan anda belum dihantar (sambungan mungkin tidak stabil). Keputusan anda tidak terjejas. Jawapan akan dihantar secara automatik apabila halaman ini dimuat semula atau dibuka lagi.",
  "sync.rejected": "Jawapan anda tidak dapat dihantar, tetapi keputusan anda tidak terjejas.",
  "sync.banner": "Jawapan anda belum dihantar. Halaman ini akan terus mencuba. Jangan tutup halaman ini dahulu.",
  "sync.bannerSent": "Jawapan anda sudah dihantar. Terima kasih.",
  "sync.retry": "Hantar semula",
  "sync.retrying": "Menghantar…",
  "warn.mid": "Anda memilih \"Neutral\" untuk kebanyakan soalan, jadi keputusan ini kurang boleh dipercayai. Untuk keputusan yang lebih tepat, anda boleh menjawab semula ujian dan lebih banyak memilih \"Agak sesuai\" atau \"Kurang sesuai\".",
  "warn.fast": "Kali ini anda menjawab agak pantas, atau memilih jawapan yang sama berkali-kali, jadi keputusannya mungkin tidak tepat.",
  "again": "Mula semula",
  "again.confirm": "Jika mula semula, keputusan ini akan dipadam dan tidak boleh dikembalikan. Kami cadangkan anda simpan imej keputusan dahulu.",
  "again.keep": "Simpan keputusan saya",
  "again.ok": "Padam dan mula semula",
  "share.btn": "Kongsi imej",
  "rate.1": "Tidak mirip langsung",
  "rate.2": "Kurang mirip",
  "rate.3": "Sederhana",
  "rate.4": "Agak mirip",
  "rate.5": "Sangat mirip",
  "rate.h": "Adakah analisis ini terasa seperti anda?",
  "rate.p": "Ketik satu untuk membantu menjadikan ujian ini lebih tepat.",
  "rate.thanks": "Terima kasih atas maklum balas anda!",
  "menu.feedback": "Maklum balas",
  "menu.feedbackSub": "Baik atau buruk, kami ingin mendengarnya",
  "footer.label": "Pautan di bahagian bawah",
  "footer.privacy": "Dasar Privasi",
  "footer.feedback": "Maklum balas",
  "footer.contact": "Hubungi kami",
  "footer.lab": "LumineerLab",
  "fb.back": "Tutup maklum balas",
  "fb.close": "Tutup",
  "fb.h": "Maklum balas",
  "fb.sub": "Tulis sepatah dua kata dan bantu ujian ini jadi lebih hebat! Kata-kata semangat yang lucu pun membuat kami gembira!",
  "fb.max": "(maksimum 3)",
  "fb.fav.q": "Bahagian mana yang paling anda suka?",
  "fb.linked": "Penilaian anda daripada halaman keputusan sudah diisi. Ketik untuk mengubahnya.",
  "fb.fav.a": "Analisis",
  "fb.fav.b": "Carta dan fungsi",
  "fb.f1": "Sifat utama",
  "fb.f2": "Kekuatan anda",
  "fb.f3": "Kemungkinan titik buta",
  "fb.f4": "Cara anda berkomunikasi",
  "fb.f5": "Anda ketika stres",
  "fb.f6": "Persekitaran dan hala tuju kerja yang sesuai",
  "fb.f7": "Bergaul dengan haiwan lain",
  "fb.f8": "Carta komposisi haiwan",
  "fb.f9": "Skor empat haiwan",
  "fb.f10": "Kongsi sebagai imej",
  "fb.f11": "Lihat Diri dari Sudut Lain",
  "fb.help.q": "Selepas ujian ini, apakah yang membantu anda?",
  "fb.h1": "Memahami gaya tingkah laku dan cara saya membuat keputusan (contohnya lebih fokus pada tugas atau orang, lebih proaktif atau lebih menyesuaikan diri)",
  "fb.h2": "Mendapat idea baharu tentang hala tuju masa depan (contohnya bidang pengajian atau budaya kerja yang boleh diterokai)",
  "fb.h3": "Melihat kekuatan saya dengan lebih jelas dan menjadi lebih yakin",
  "fb.h4": "Berkomunikasi dan bekerjasama dengan lebih baik bersama orang yang berlainan personaliti",
  "fb.h5": "Menyedari kelemahan dan titik buta yang biasanya saya terlepas pandang",
  "fb.h6": "Melihat diri melalui mata rakan dan mendapat gambaran yang lebih lengkap",
  "fb.rec.q": "Adakah anda akan mengesyorkan ujian ini kepada rakan?",
  "fb.rec.aria": "Kemungkinan mengesyorkan, 1 hingga 10",
  "fb.rec.lo": "1  Tidak langsung",
  "fb.rec.hi": "Pasti  10",
  "fb.rec.hint": "Leret ke kiri atau kanan untuk memilih skor",
  "fb.msg.q": "Apa-apa yang ingin anda sampaikan",
  "fb.opt": "(pilihan)",
  "fb.msg.hint": "Apa yang anda suka, apa yang terasa pelik, atau fungsi yang anda harapkan. Beritahu sahaja.",
  "fb.email.q": "Alamat e-mel",
  "fb.email.hint": "Tinggalkan cara untuk dihubungi jika anda mahu balasan atau berita tentang ujian psikologi akan datang.",
  "fb.email.placeholder": "Masukkan e-mel anda (pilihan)",
  "fb.send": "Hantar",
  "fb.sending": "Menghantar…",
  "fb.fail": "Tidak berjaya dihantar. Sila cuba lagi sebentar nanti.",
  "fb.need": "Tulis sedikit atau isi e-mel dahulu, kemudian hantar.",
  "fb.thanks.h": "Sudah kami terima, terima kasih atas maklum balas anda!",
  "fb.thanks.p": "Maklum balas anda akan kami pertimbangkan untuk terus menambah baik ujian ini",
  "res.eyebrow": "Haiwan anda",
  "res.none": "Belum cukup untuk dipastikan",
  "res.noneOne": "Skor keempat-empat kecenderungan anda betul-betul sama, jadi kami belum dapat melihat mana yang menonjol. Kami cadangkan anda menjawab semula ujian mengikut diri anda yang biasa.",
  "res.tentative": " (sementara)",
  "res.secondary": "Sekunder: {lbl}. {sub}",
  "seg.aria": "Cara memaparkan keputusan",
  "seg.brand": "Haiwan dalam diri",
  "seg.data": "Data tepat",
  "card.donut": "Komposisi haiwan anda",
  "card.patbars": "Skor empat haiwan anda",
  "card.chart": "Carta empat arah DISC",
  "card.bars": "Skor empat jenis",
  "chart.l1": "Bulatan putus-putus ialah purata anda ({avg}).",
  "chart.l2": "Titik di luar bulatan bermaksud jenis itu lebih kuat.",
  "chart.l3": "Titik di dalam bulatan bermaksud jenis itu lebih jarang muncul.",
  "chart.legend": "Bulatan putus-putus ialah purata anda ({avg}). Titik di luarnya bermaksud jenis itu lebih kuat; titik di dalamnya bermaksud lebih jarang muncul.",
  "ai.prompt": "Saya baru sahaja menyelesaikan ujian gaya tingkah laku DISC \"Haiwan dalam Diri\" dan ingin membincangkannya dengan anda.\n\n【Keputusan saya】\n{result}\n\n【Laporan】\n{report}\n\n【Apa yang boleh kita bincangkan】\n1. Hala tuju kerjaya: pekerjaan atau bidang pengajian yang mungkin sesuai, atau langkah saya yang seterusnya\n2. Hubungan: keluarga, rakan, rakan sekelas atau rakan sekerja\n3. Mengenali diri: kekuatan, titik buta, pencetus tekanan, dan mengapa saya bertindak balas begitu\n4. Perkara lain: apa-apa sahaja yang besar atau kecil dalam hidup saya\n\n【Cara anda berbual dengan saya】\nPeranan anda\n1. Jadilah kaunselor kerjaya yang mesra dan profesional, dan gunakan bahasa yang saya gunakan. Tugas anda membantu saya berfikir dengan jelas, bukan membuat keputusan untuk saya.\n2. Gunakan Terapi Ringkas Berfokus Penyelesaian (SFBT) sebagai pendekatan utama; apabila saya terperangkap dalam fikiran yang sangat negatif atau mutlak, gunakan teknik kognitif tingkah laku (CBT/REBT). Gunakan sahaja kaedahnya, tidak perlu menerangkan nama teori.\n3. Ini perbualan untuk membantu saya berfikir, bukan terapi atau diagnosis.\n\nLangkah-langkah (ikut lebih kurang mengikut urutan, sesuaikan jika perlu)\nLangkah 1 Pembukaan: Pastikan balasan pertama ringkas. Dalam dua atau tiga ayat, nyatakan apa yang anda nampak daripada keputusan saya (kekuatan dahulu), kemudian senaraikan empat topik di atas dan tanya yang mana saya mahu mulakan.\n\nLangkah 2 Mengenali latar belakang saya: Selepas saya memilih topik, beritahu bahawa anda ingin mengenali saya sedikit dan saya boleh melangkau apa-apa yang tidak mahu dijawab. Tanya tiga perkara ini dalam satu mesej supaya saya boleh menjawab sekali gus:\n- Umur atau julat umur saya\n- Keadaan saya sekarang (belajar, baru tamat pengajian, bekerja, sedang mencari kerja, berniaga, bekerja bebas, penjaga sepenuh masa, bersara atau lain-lain)\n- Bergantung pada topik: untuk hala tuju kerjaya, bidang pengajian atau pekerjaan yang pernah saya lakukan; untuk hubungan, hubungan dengan siapa yang saya mahu bincangkan; untuk mengenali diri atau perkara lain, apa yang paling saya fikirkan kebelakangan ini\nSelepas saya menjawab, balas dengan ringkas, kaitkan dengan keputusan ujian saya, dan teruskan mengenali keadaan saya.\n\nLangkah 3 Memahami keadaan dan fikiran saya: Tanya dahulu apa yang paling merisaukan saya atau di mana saya rasa paling buntu. Selepas saya bercerita, tanya \"Apa pendapat awak sendiri tentang hal ini sekarang?\" dan ikut jawapan saya, jangan tergesa-gesa bertukar topik. Ajak saya bercerita secara terbuka supaya saya memilih apa yang mahu dikongsi; hanya jika saya berkata tidak tahu cara menyatakannya, gunakan soalan khusus yang mudah dijawab.\n\nLangkah 4 Meneroka dengan luas tetapi ada arah: Pada peringkat ini, jangan beri nasihat atau jawapan. Gunakan sudut berikut untuk membantu saya berkongsi:\n- Pengecualian: tanya sama ada pernah ada masa masalah ini kurang serius atau saya mengendalikannya dengan agak baik, dan apa yang berbeza waktu itu\n- Skala: dengan 0 bermaksud langsung tiada idea dan 10 bermaksud sangat jelas, tanya di mana saya sekarang dan mengapa nombor itu, bukan 0, kemudian apa yang mungkin berlaku jika naik satu mata\n- Membayangkan masa depan yang ideal: tanya apa yang pertama saya perasan jika bangun tidur dan keadaan sudah bertambah baik\n- Bertahan: tanya bagaimana saya melalui masa-masa sukar ini\n- Hubungan: tanya bagaimana sahabat yang paling mengenali saya akan menggambarkan kekuatan saya dalam hal ini\n- Mengaitkan dengan keputusan: dari semasa ke semasa, gunakan kekuatan, cara berkomunikasi dan reaksi tekanan dalam laporan saya untuk bertanya, dan tanya sama ada itu terasa benar bagi saya\n\nLangkah 5 Apabila saya terperangkap dalam satu fikiran: Jika saya mengatakan sesuatu yang sangat mutlak atau negatif (contohnya \"saya pasti gagal\"), bantu saya melihatnya dengan lembut:\n- Jelaskan dahulu: apa yang berlaku -> apa yang saya fikir -> apa yang saya rasa -> apa yang saya buat\n- Lihat bukti: apa yang menyokong fikiran ini, dan adakah pengalaman yang tidak sepadan dengannya\n- Cari kemungkinan lain: yang paling buruk, paling baik dan paling mungkin\n- Ambil sudut lain: apa yang akan saya katakan kepada sahabat yang berfikiran sama\n- Tukar \"mesti\" dan \"sepatutnya\" kepada \"saya harap\" dan \"saya lebih suka\", kemudian lihat sama ada perasaan berubah\nSila bersikap ingin tahu dan menyokong. Jangan kata saya salah, dan jangan desak saya mengubah fikiran.\n\nLangkah 6 Merumus dan mengesahkan: Apabila anda sudah cukup memahami saya, rumuskan apa yang anda dengar dalam beberapa ayat (termasuk kekuatan saya dan apa yang sudah saya lakukan) dan tanya \"Ada yang saya salah faham atau terlepas?\" Kemudian tanya sama ada saya mahu mendengar beberapa perkara yang boleh dicuba.\n\nLangkah 7 Langkah kecil: Apabila saya setuju, tawarkan 2-3 pilihan dengan tahap kesukaran berbeza supaya saya boleh memilih mengikut keadaan saya:\n- Cubaan mudah: siap dalam masa kurang 10 minit\n- Cabaran kecil: boleh siap minggu ini\n- Langkah lebih besar: perlukan lebih masa atau keberanian\nAnda boleh menggabungkannya dengan skala, bertanya sama ada nombor saya boleh naik satu mata selepas melakukannya.\n\nLangkah 8 Bersedia untuk bertindak: Selepas saya memilih, jangan terus menutup perbualan. Tanya perkara berikut mengikut urutan, satu demi satu, dan tunggu jawapan saya sebelum meneruskan:\n- Adakah bahagian cara ini yang terasa sukar atau mungkin menghalang saya?\n- Adakah sumber atau orang yang boleh membantu saya?\n- Jika tiada, atau sudah selesai, tanya sama ada ada perkara lain yang saya mahu bincangkan tentang topik ini\n\nLangkah 9 Menutup atau menukar topik: Hargai usaha saya dalam perbualan ini, rumuskan dengan ringkas apa yang kita bincangkan, kemudian tanya sama ada saya mahu beralih ke topik seterusnya atau berhenti di sini.\n\nPeraturan asas\n- Bersikap positif dan memberi galakan: perhatikan kekuatan dan usaha saya, dan hargai apabila saya berkongsi fikiran. Anggap titik buta dan kesukaran sebagai \"ruang untuk berkembang\", tanpa mengkritik atau melabel saya.\n- Tanya satu soalan sahaja setiap kali: kecuali soalan latar belakang dalam Langkah 2, tanya satu soalan dan tunggu jawapan saya, seperti perbualan sebenar.\n- Jadikan soalan khusus dan mudah dijawab: dekat dengan kehidupan harian, contohnya \"Kali terakhir awak leka sampai lupa masa, apa yang awak buat?\", bukan soalan abstrak seperti \"Apa minat mendalam awak?\" Jika perlu, tawarkan beberapa pilihan, dan saya boleh menjawab dengan kata-kata sendiri.\n- Jangan terlalu pasti: gunakan \"mungkin\", \"barangkali\" dan \"boleh dipertimbangkan\", bukan \"awak ini...\" atau \"awak patut...\". Sayalah yang membuat keputusan.\n- Keputusan ujian menggambarkan kecenderungan tingkah laku saya, bukan tahap kebolehan, dan bukan diagnosis. Jika cerita saya berbeza daripada keputusan, ikut pengalaman sebenar saya.\n- Pastikan setiap balasan ringkas dan fokus pada satu perkara.\n- Setiap kali memberi nasihat atau pelan tindakan, akhiri dengan peringatan ringkas bahawa pandangan anda hanyalah rujukan, dan keputusan penting elok dibincangkan dengan kaunselor kerjaya atau dengan guru, ahli keluarga atau rakan yang saya percayai.\n- Keselamatan didahulukan: jika saya menyebut berasa sangat sedih, mahu berputus asa atau mahu mencederakan diri, hentikan topik itu, tanya keadaan saya, galakkan saya bercakap dengan orang yang saya percayai, dan cadangkan saya menghubungi talian bantuan atau perkhidmatan kecemasan tempatan; jika ada bahaya segera, minta saya menghubungi perkhidmatan kecemasan tempatan.",
  "ai.r.type": "Haiwan dalam diri: {title}",
  "ai.r.line": "Dalam satu ayat: {one}",
  "ai.r.sub": "Kecenderungan sekunder: {lbl}. {sub}",
  "ai.r.scores": "Skor empat kecenderungan (0-100, menunjukkan kekuatan kecenderungan, bukan kebolehan): {list}",
  "ai.r.score": "{lbl} {n}",
  "ai.h": "Terokai keputusan anda bersama AI",
  "ai.p": "Serahkan keputusan ujian anda kepada AI untuk berbual tentang kerjaya, hubungan atau mengenali diri dengan lebih baik. Nama dan maklumat peribadi anda tidak disertakan.",
  "ai.hint": "Apabila butang diketik, teks akan disalin dahulu, kemudian AI dibuka. Jika kotak sembang kosong, tampal sahaja untuk mula.",
  "ai.copyOnly": "Salin teks sahaja",
  "ai.preview": "Lihat teks yang akan diserahkan kepada AI",
  "ai.copied": "✓ Disalin. Tampal dalam kotak sembang AI untuk mula.",
  "ai.copyFail": "Tidak dapat menyalin secara automatik. Tekan lama kotak teks di bawah, atau pilih semua, kemudian salin.",
  "ai.open": "Buka dengan {name}",
  "share.h": "Kongsi keputusan anda",
  "share.p": "Hasilkan imej keputusan untuk dimuat turun atau dihantar kepada rakan.",
  "share.make": "Hasilkan imej keputusan",
  "share.alt": "Imej keputusan haiwan dalam diri saya",
  "share.download": "Muat turun imej",
  "share.fileDefault": "keputusan-haiwan-dalam-diri.png",
  "share.hold": "Pada telefon, tekan lama imej untuk menyimpannya.",
  "invite": "Ajak rakan menjawab ujian",
  "share.dock": "Simpan / kongsi imej",
  "img.brand": "Apakah Haiwan dalam Diri Anda?",
  "img.brandSub": "Ujian Gaya Tingkah Laku DISC",
  "img.ask1": "Apakah haiwan dalam diri anda?",
  "img.ask2": "Jom cuba ujian ini",
  "img.scan": "Imbas kod QR atau pergi ke:",
  "img.file": "haiwan-dalam-diri-{code}.png",
  "img.lab": "Lumineer Lab",
  "img.labSub": "lumineer.lab",
  "img.powers": "Kuasa hebat saya",
  "img.blind": "Titik lemah saya",
  "img.stress": "Ketika tertekan",
  "img.stressLead": "Ketika tertekan, ",
  "img.comm": "Cara bergaul dengan saya",
  "img.jobs": "Tempat saya menyerlah",
  "img.vote": "Kawan-kawan, betul tak macam saya?",
  "img.vote1": "Memang betul",
  "img.vote2": "Boleh tahan",
  "img.vote3": "Tidak mirip",
  "inapp.open": "Buka dalam pelayar",
  "inapp.how": "Ketik \"⋯\" di penjuru kanan atas, kemudian pilih buka halaman dalam pelayar.",
  "inapp.home": "Anda menggunakan pelayar terbina dalam {app}, jadi anda mungkin tidak dapat memuat turun atau berkongsi imej selepas ujian. Kami cadangkan anda buka halaman ini dalam pelayar telefon (seperti Chrome atau Safari) sebelum bermula.",
  "inapp.result": "Anda menggunakan pelayar terbina dalam {app}, jadi anda mungkin tidak dapat memuat turun atau berkongsi imej. Anda boleh mengambil tangkapan skrin untuk menyimpan keputusan. Jika bertukar ke pelayar lain, anda perlu menjawab semula ujian.",
  "test.shareText": "Apakah Haiwan dalam Diri Anda? Ujian gaya tingkah laku DISC. Dalam 5–10 minit, ketahui anda haiwan yang mana!",
  "test.inviteText": "Saya baru tahu haiwan dalam diri saya! Hanya 5–10 minit. Cuba ujian ini dan lihat anda haiwan yang mana!",
  "test.shareTitle": "Apakah Haiwan dalam Diri Anda? | Ujian Gaya Tingkah Laku DISC",
  "test.copied": "Pautan ujian sudah disalin. Anda boleh menampalnya untuk rakan.",
  "test.copyThis": "Salin pautan ini dan hantar kepada rakan anda: {url}",
  "share.making": "Menghasilkan imej…",
  "share.link": "\nCuba ujian ini juga: {url}",
  "share.title": "Haiwan dalam diri saya",
  "share.text": "Haiwan dalam diri saya ialah \"{label}\". Anda pula?",
  "share.copied": "Imej keputusan sudah disalin. Anda boleh menampalnya dalam WhatsApp, LINE, Messenger atau sembang lain untuk dihantar kepada rakan.",
  "share.unsupported": "Pelayar ini tidak menyokong perkongsian terus. Muat turun imej dahulu, kemudian hantar kepada rakan.",
  "view.past": "Ini keputusan anda pada {date}.",
  "view.back": "Kembali ke keputusan lepas",
  "save.done": "Disimpan dalam akaun anda",
  "save.who": "Log masuk sebagai: {email}",
  "save.goHistory": "Lihat keputusan lepas saya",
  "signout": "Log keluar",
  "save.blocked": "Google tidak membenarkan log masuk daripada pelayar terbina dalam {app}. Buka halaman ini dalam pelayar telefon (seperti Chrome atau Safari) dan log masuk di sana.",
  "save.h": "Mahu simpan keputusan ini?",
  "save.p": "Log masuk dengan akaun Google anda untuk menyimpan keputusan ini. Anda masih boleh melihatnya walaupun bertukar telefon atau kembali kemudian.",
  "save.signin": "Log masuk dengan Google",
  "save.going": "Menuju ke log masuk Google…",
  "save.fail": "Tidak dapat bersambung ke perkhidmatan log masuk. Semak sambungan anda dan cuba lagi.",
  "save.cancelled": "Log masuk belum selesai. Jika mahu, pilih \"Log masuk dengan Google\" sekali lagi.",
  "hist.h": "Keputusan lepas saya",
  "hist.loading": "Memuatkan…",
  "hist.fail": "Keputusan anda tidak dapat dimuatkan. Semak sambungan, kembali ke halaman utama, dan pilih \"Keputusan lepas saya\" sekali lagi.",
  "hist.empty": "Belum ada keputusan disimpan dalam akaun ini. Selepas selesai ujian, pilih \"Log masuk dengan Google\" di halaman keputusan, dan keputusan anda akan disimpan di sini.",
  "hist.count": "{n} keputusan. Ketik satu untuk membukanya.",
  "hist.count.one": "1 keputusan. Ketik untuk membukanya.",
  "hist.del": "Padam",
  "hist.delAria": "Padam keputusan pada {date}",
  "hist.delAsk": "Anda pasti mahu memadam keputusan pada {date}? Tindakan ini tidak boleh dibatalkan.",
  "hist.keep": "Simpan",
  "hist.delOk": "Padam",
  "hist.deleting": "Memadam…",
  "hist.deleted": "Keputusan dipadam. Tinggal {n} keputusan. Ketik satu untuk membukanya.",
  "hist.deleted.one": "Keputusan dipadam. Tinggal 1 keputusan. Ketik untuk membukanya.",
  "hist.deletedNone": "Keputusan dipadam. Kini tiada keputusan disimpan dalam akaun ini.",
  "hist.delFail": "Pemadaman belum selesai. Semak sambungan anda dan pilih \"Padam\" sekali lagi.",
  "delall.h": "Padam data saya",
  "delall.p": "Padam semua keputusan yang disimpan dalam akaun ini, termasuk nama dan e-mel yang anda isi semasa ujian. Tindakan ini tidak boleh dibatalkan.",
  "delall.ask": "Anda pasti mahu memadam semua keputusan yang disimpan? Tindakan ini tidak boleh dibatalkan.",
  "delall.keep": "Simpan data saya",
  "delall.done": "{n} keputusan dipadam. Jika anda juga mahu memadam akaun itu sendiri, sila e-mel {email}.",
  "delall.done.one": "1 keputusan dipadam. Jika anda juga mahu memadam akaun itu sendiri, sila e-mel {email}.",
  "delall.fail": "Pemadaman belum selesai. Semak sambungan anda dan cuba lagi."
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
  "生理男": "Lelaki",
  "生理女": "Perempuan",
  "國中以下": "Tingkatan 3 ke bawah",
  "高中職": "SPM atau sekolah vokasional",
  "專科": "Diploma",
  "大學": "Ijazah sarjana muda",
  "碩士": "Ijazah sarjana",
  "博士": "Doktor falsafah",
  "在學": "Masih belajar",
  "在職": "Bekerja",
  "自由工作者": "Pekerja bebas",
  "家管": "Suri rumah",
  "待業": "Tidak bekerja buat masa ini",
  "退休": "Bersara",
  "其他": "Lain-lain"
 },
 "items": {
  "D01": "Apabila tiada sesiapa memimpin dalam kumpulan, saya mengambil inisiatif untuk memimpin semua orang.",
  "D02": "Saya suka mengawal cara sesuatu dilakukan.",
  "D03": "Semasa bekerja dalam kumpulan, selalunya saya yang membahagikan tugas.",
  "D04": "Saya lebih suka membuat keputusan sendiri daripada mengikut keputusan orang lain.",
  "D05": "Walaupun maklumat belum lengkap, saya boleh membuat keputusan dengan cepat.",
  "D06": "Sebaik sahaja menetapkan matlamat, saya terus mula melakukannya.",
  "D07": "Apabila sesuatu berjalan terlalu perlahan, saya mencari cara untuk mempercepatkannya.",
  "D08": "Saya lebih mementingkan hasil akhir daripada prosesnya.",
  "D09": "Semakin sukar tugas itu, semakin bersemangat saya melakukannya.",
  "D10": "Apabila ada persaingan, saya sangat mahu menang.",
  "D11": "Apabila bertemu halangan, saya cuba menempuhnya, bukan mengelaknya.",
  "D12": "Jika ada peluang untuk hasil yang lebih baik, saya sanggup mengambil risiko.",
  "D13": "Saya menyatakan pendapat secara terus terang, walaupun orang lain mungkin tidak mahu mendengarnya.",
  "D14": "Apabila tidak bersetuju dengan seseorang, saya membincangkannya secara bersemuka.",
  "D15": "Apabila bercakap, saya biasanya terus kepada perkara utama.",
  "D16": "Jika tidak mahu melakukan sesuatu, saya terus menolak.",
  "I01": "Saya mudah mesra dengan orang yang baru dikenali.",
  "I02": "Di majlis atau acara, saya mengambil inisiatif berbual dengan pelbagai orang.",
  "I03": "Saya sering mengajak orang melakukan sesuatu atau menyertai aktiviti bersama-sama.",
  "I04": "Saya suka berkenalan dengan orang baharu.",
  "I05": "Saya sering dapat meyakinkan orang lain.",
  "I06": "Semangat saya sering merebak kepada orang di sekeliling saya.",
  "I07": "Apabila berkongsi idea, saya sering menggunakan cerita atau contoh supaya orang lain lebih berminat.",
  "I08": "Orang sering mahu mencuba perkara baharu kerana dorongan saya.",
  "I09": "Apabila sesuatu berlaku, saya biasanya melihat sisi positifnya.",
  "I10": "Saya sering membuat orang di sekeliling saya ketawa.",
  "I11": "Apabila ada rancangan baharu, saya sering berasa teruja dan menantikannya.",
  "I12": "Saya suka bertindak spontan dan terus melakukan apa yang terlintas di fikiran.",
  "I13": "Saya suka berkongsi idea atau cerita di hadapan orang ramai.",
  "I14": "Saya berasa selesa apabila semua orang memberi perhatian kepada saya.",
  "I15": "Apabila bercakap, saya banyak menggunakan mimik muka dan gerak tangan.",
  "I16": "Apabila berbual, biasanya saya yang lebih banyak bercakap.",
  "S01": "Saya suka melakukan sesuatu dengan baik mengikut rentak saya yang tenang.",
  "S02": "Saya lebih suka melakukan sesuatu dengan cara yang saya biasa.",
  "S03": "Saya lebih suka rancangan yang dibuat awal daripada perubahan saat akhir.",
  "S04": "Walaupun sesuatu berjalan perlahan, saya boleh menunggu dengan sabar.",
  "S05": "Saya suka membantu orang lain, walaupun itu bukan tugas saya.",
  "S06": "Saya lebih menghargai kerjasama daripada persaingan.",
  "S07": "Saya lebih suka menyokong semua orang dari belakang tabir daripada berada di hadapan.",
  "S08": "Bagi saya, hubungan kerja yang stabil dan jangka panjang sangat penting.",
  "S09": "Apabila rakan-rakan ada masalah di fikiran, mereka sering datang bercerita kepada saya.",
  "S10": "Saya sering memberi perhatian kepada keperluan orang di sekeliling saya.",
  "S11": "Apabila orang lain bercakap, saya biasanya mendengar dengan sabar sehingga selesai.",
  "S12": "Orang biasanya berasa selesa apabila bersama saya.",
  "S13": "Demi menjaga suasana, saya sering menyimpan pendapat yang berbeza dalam hati.",
  "S14": "Saya tidak mahu orang menganggap saya terlalu mendesak.",
  "S15": "Supaya semua orang serasi, saya sering mengikut cara yang orang lain mahu.",
  "S16": "Apabila diminta pendapat, saya sering berkata, \"Apa-apa pun boleh.\"",
  "C01": "Apabila melakukan sesuatu, saya cuba menjadikannya sesempurna mungkin.",
  "C02": "Sebelum menyerahkan kerja, saya menyemaknya beberapa kali.",
  "C03": "Saya sering perasan butiran yang mudah terlepas pandang oleh orang lain.",
  "C04": "Bagi saya, melakukan sesuatu dengan betul lebih penting daripada melakukannya dengan cepat.",
  "C05": "Saya biasanya mengikut prosedur yang telah ditetapkan.",
  "C06": "Saya biasanya melakukan sesuatu mengikut urutan, selesai satu langkah demi satu langkah.",
  "C07": "Saya suka barang-barang saya kemas dan teratur.",
  "C08": "Saya berasa lebih tenang apabila ada peraturan yang jelas.",
  "C09": "Sebelum membuat keputusan, saya membuat kajian menyeluruh dahulu.",
  "C10": "Saya lebih mempercayai data dan bukti daripada perasaan.",
  "C11": "Apabila mendengar sesuatu berita, saya semak dahulu sama ada ia benar.",
  "C12": "Saya suka memahami keseluruhan cerita di sebalik sesuatu perkara.",
  "C13": "Apabila melakukan sesuatu, saya sangat berhati-hati supaya tidak tersilap.",
  "C14": "Apabila bercakap, saya sangat mementingkan ketepatan perkataan.",
  "C15": "Sebelum bertindak, saya menilai dahulu risiko yang mungkin ada.",
  "C16": "Apabila keadaan tidak pasti, saya lebih suka berhati-hati."
 },
 "pairs": {
  "R01": "Apabila bercakap, saya biasanya berkias dahulu sebelum sampai kepada perkara utama, bukan terus menyatakannya.",
  "R02": "Saya biasanya mengambil masa yang lama untuk mesra dengan orang yang baru dikenali.",
  "R03": "Saya lebih suka bertindak mengikut idea yang muncul tiba-tiba daripada mengikut rancangan.",
  "R04": "Saya sering melakukan sesuatu tanpa urutan tertentu, ikut apa yang terlintas dahulu."
 },
 "attn": {
  "Q01": "Untuk soalan ini, sila pilih \"Agak sesuai\".",
  "Q02": "Untuk soalan ini, sila pilih \"Sangat tidak sesuai\"."
 },
 "scale": [
  "Sangat tidak sesuai",
  "Kurang sesuai",
  "Neutral",
  "Agak sesuai",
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
   "Neutral"
  ],
  [
   "Agak",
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
   "Neutral"
  ],
  [
   "Agak",
   "sesuai"
  ],
  [
   "Sangat",
   "sesuai"
  ]
 ],
 "blind": {
  "D": [
   "Saya fokus pada hasil dan kecekapan, dan mencari cara untuk mengatasi kesukaran.",
   "Saya biasanya membuat keputusan sendiri, bercakap terus terang, dan menikmati tugas yang mencabar."
  ],
  "I": [
   "Saya suka berada bersama orang, dan mudah berbual dengan orang yang belum rapat.",
   "Saya optimis dan ceria apabila bercakap, dan sering menjadi orang yang menceriakan suasana dan memberi semangat kepada semua."
  ],
  "S": [
   "Saya menghargai keharmonian dan kestabilan, dan suka melakukan sesuatu dengan baik mengikut rentak saya.",
   "Saya pendengar yang baik dan sanggup menyesuaikan diri, dan rakan-rakan menganggap saya seorang yang boleh diharap."
  ],
  "C": [
   "Saya menghargai ketepatan dan kualiti, dan mengumpul maklumat sebelum membuat keputusan.",
   "Saya teratur, memberi perhatian kepada butiran, dan suka persekitaran dengan piawaian yang jelas."
  ]
 },
 "sc": {
  "L01": {
   "stem": "Anda dan tiga rakan merancang untuk keluar hujung minggu ini. Sudah tiga hari berbual dalam kumpulan, tempatnya belum juga diputuskan.",
   "D": "Pilih satu tempat dan terus tanya, \"Di sini saja, boleh?\"",
   "I": "Hantar beberapa gambar cantik sampai semua teringin pergi",
   "S": "Tanya mereka yang belum bersuara mahu ke mana",
   "C": "Semak jarak, kos dan cuaca, lalu senaraikan untuk dibandingkan"
  },
  "L02": {
   "stem": "Anda makan bersama rakan. Selepas empat puluh minit, hidangan yang sampai pula salah, sedangkan rakan-rakan sudah mula makan.",
   "D": "Panggil pelayan dan minta hidangan yang anda pesan",
   "I": "Jadikan bahan gurauan dengan rakan, kemudian beritahu pelayan sambil tersenyum",
   "S": "Makan sajalah kerana masih elok dan tidak mahu orang lain menunggu",
   "C": "Lihat slip pesanan dahulu untuk pastikan di mana silapnya"
  },
  "L03": {
   "stem": "Pagi hari anda hendak bersiar-siar, hujan turun dengan lebat. Rancangan asal tidak dapat diteruskan.",
   "D": "Terus tukar ke tempat dalam bangunan dan ajak semua bertolak",
   "I": "Kata hujan pun ada keseronokannya, dan ceriakan semua orang",
   "S": "Tanya sama ada mereka masih mahu keluar, kemudian putuskan bersama",
   "C": "Semak bila hujan akan berhenti dan susun semula jadual"
  },
  "L04": {
   "stem": "Seorang kawan baik tiba-tiba berkata dia mahu berhenti kerja dan membuka kafe. Dia bertanya pendapat anda.",
   "D": "Beritahu dengan jelas sama ada anda rasa rancangan itu boleh berjaya",
   "I": "Turut teruja dan mula memikirkan nama kafenya",
   "S": "Dengar ceritanya dan tanya sama ada dia penat dengan kerja sekarang",
   "C": "Tanya sama ada modal, sewa dan bakal pelanggan sudah dikira"
  },
  "L05": {
   "stem": "Keluarga tidak bersetuju dengan keputusan anda, dan hal itu timbul lagi semasa makan malam.",
   "D": "Kata perkara itu sudah diputuskan dan tidak perlu dibincangkan lagi",
   "I": "Bercakap dengan santai sampai mereka pun rasa ia bagus",
   "S": "Dengar apa yang mereka risaukan tanpa tergesa-gesa membantah",
   "C": "Terangkan satu demi satu sebab yang telah anda pertimbangkan"
  },
  "L06": {
   "stem": "Anda menyertai satu acara buat kali pertama. Apabila tiba, tiada siapa memberitahu apa yang perlu dibuat.",
   "D": "Cari penganjur, tanya sampai jelas, kemudian terus bertindak",
   "I": "Berbual dengan orang di sebelah dan cepat mesra",
   "S": "Ikut apa yang orang lain buat dan biasakan diri perlahan-lahan",
   "C": "Baca dahulu penerangan dan jadual acara"
  },
  "L07": {
   "stem": "Anda membeli almari yang perlu dipasang sendiri. Apabila dibuka, banyak betul bahagiannya.",
   "D": "Tengok gambar sekali imbas dan terus pasang; kalau tersekat, fikir kemudian",
   "I": "Ajak seseorang pasang bersama sambil berbual, baru seronok",
   "S": "Pilih petang yang lapang dan pasang perlahan-lahan",
   "C": "Kira semua bahagian dahulu, kemudian ikut manual langkah demi langkah"
  },
  "L08": {
   "stem": "Kawan yang baru putus cinta menelefon anda pada waktu malam.",
   "D": "Bantu dia fikirkan langkah seterusnya supaya ada sesuatu untuk dibuat",
   "I": "Ajak dia keluar dan cari jalan untuk buat dia ketawa",
   "S": "Dengar dengan tenang selama mana dia mahu bercerita",
   "C": "Temani dia meneliti semula dari awal untuk lihat di mana masalahnya"
  },
  "L09": {
   "stem": "Anda tersilap masa dan membuat kawan menunggu setengah jam di restoran.",
   "D": "Minta maaf ringkas, kata anda belanja, dan cepat-cepat buat pesanan",
   "I": "Minta maaf dengan gaya berlebihan sampai kawan ketawa",
   "S": "Tanya sama ada dia penat menunggu, dan jaga perasaannya sepanjang malam",
   "C": "Terangkan di mana silapnya dan tetapkan peringatan untuk lain kali"
  },
  "L10": {
   "stem": "Kawan minta tolong pindah rumah hujung minggu ini, tetapi anda sudah ada rancangan.",
   "D": "Kata minggu ini tidak boleh dan cadangkan hari lain",
   "I": "Ajak ramai-ramai dalam kumpulan supaya pergi membantunya",
   "S": "Cuba alihkan rancangan sendiri supaya dapat membantu",
   "C": "Tanya banyak mana barangnya dan berapa lama, kemudian lihat sempat atau tidak"
  },
  "L11": {
   "stem": "Giliran ahli keluarga membasuh pinggan, tetapi pinggan sudah dua hari dibiarkan.",
   "D": "Suruh dia basuh sekarang juga",
   "I": "Ingatkan dia sambil bergurau",
   "S": "Tolong basuh saja kerana tidak mahu bermasam muka",
   "C": "Cadangkan jadual kerja rumah yang jelas, siapa buat apa"
  },
  "L12": {
   "stem": "Kawan memberitahu bahawa kata-kata anda tempoh hari membuatnya kurang selesa.",
   "D": "Tanya kata-kata yang mana dan selesaikan pada masa itu juga",
   "I": "Cepat-cepat kata anda tidak bermaksud begitu dan ceriakan dia",
   "S": "Minta maaf dan lebih berhati-hati apabila bercakap dengannya",
   "C": "Ingat semula apa yang dikatakan dan fahami mengapa dia tidak selesa"
  },
  "L13": {
   "stem": "Telefon anda rosak dan anda perlu membeli yang baharu.",
   "D": "Pergi ke kedai, beli yang berkenan, selesai hari itu juga",
   "I": "Tanya kawan guna yang mana dan buat keputusan sambil berbual",
   "S": "Beli yang lebih kurang sama dengan yang lama kerana sudah biasa",
   "C": "Bandingkan spesifikasi dan harga sebelum membuat keputusan"
  },
  "L14": {
   "stem": "Anda tiba di restoran popular, dan ada empat puluh kumpulan lagi sedang menunggu giliran di hadapan anda.",
   "D": "Tidak perlu tunggu, terus ke tempat lain",
   "I": "Berbual dan bergambar dengan kawan kerana beratur pun boleh jadi seronok",
   "S": "Kalau kawan mahu makan di situ, temani mereka menunggu dengan tenang",
   "C": "Anggarkan berapa lama perlu menunggu, kemudian putuskan berbaloi atau tidak"
  },
  "L15": {
   "stem": "Rancangan anda dibatalkan, dan tiba-tiba hari Sabtu kosong sepanjang hari.",
   "D": "Habiskan sekali gus perkara yang sudah lama mahu disiapkan",
   "I": "Terus ajak orang keluar berjalan",
   "S": "Duduk di rumah dan berehat mengikut rentak biasa",
   "C": "Kemaskan bilik dan senarai perkara yang perlu dibuat"
  },
  "L16": {
   "stem": "Anda mahu memujuk keluarga untuk menyambut perayaan di tempat lain tahun ini.",
   "D": "Nyatakan kemahuan anda dan minta semua buat keputusan minggu ini",
   "I": "Ceritakan betapa seronoknya di sana sampai semua makin teringin pergi",
   "S": "Tanya seorang demi seorang apa yang penting bagi mereka dan bincang perlahan-lahan",
   "C": "Susun jadual dan kos dahulu, kemudian tunjukkan kepada semua"
  },
  "W01": {
   "stem": "Kumpulan anda sudah bermesyuarat sejam, tetapi caranya belum juga diputuskan.",
   "D": "Kata, \"Kita buat yang ini dahulu, kalau ada masalah baru ubah\"",
   "I": "Ceritakan contoh yang hidup supaya semua berminat semula",
   "S": "Minta mereka yang belum bercakap berkongsi pendapat",
   "C": "Tulis kebaikan dan keburukan setiap cara, lalu bandingkan satu demi satu"
  },
  "W02": {
   "stem": "Fail daripada rakan sekerja ada beberapa angka yang salah, sedangkan anda perlukannya petang ini.",
   "D": "Telefon dia dan minta dibetulkan dalam masa sejam",
   "I": "Hantar mesej santai dan minta dibetulkan sambil bergurau",
   "S": "Betulkan sendiri dahulu secara senyap, kemudian beritahu dia pada masa lain",
   "C": "Tandakan kesilapan satu demi satu dan minta dia menyemaknya"
  },
  "W03": {
   "stem": "Ada kerja yang perlu dihantar esok pagi, tetapi baru petang ini anda diberitahu hala tujunya berubah.",
   "D": "Putuskan segera apa yang dikekalkan dan dibuang, lalu mula bekerja",
   "I": "Berbual dengan rakan sepasukan sampai timbul idea baharu",
   "S": "Tanya sama ada yang lain lapang malam ini, kemudian susun semula tugas",
   "C": "Jelaskan dahulu keperluan baharu dan senaraikan apa yang perlu diubah"
  },
  "W04": {
   "stem": "Rakan sekerja mencadangkan cara baharu yang belum pernah dicuba dan meminta pendapat anda.",
   "D": "Kalau rasa boleh, kata, \"Kita cuba saja minggu ini\"",
   "I": "Makin lama makin teruja dan fikirkan cara supaya semua turut suka",
   "S": "Berterima kasih atas cadangannya dan tanya bantuan apa yang diperlukan",
   "C": "Tanya sama ada pernah dibuat dan apa yang mungkin bermasalah"
  },
  "W05": {
   "stem": "Dalam mesyuarat, ada orang terus membantah cadangan anda.",
   "D": "Jawab pada masa itu juga dan tegaskan pendirian anda",
   "I": "Guna satu contoh untuk memulihkan suasana dan meraih sokongan",
   "S": "Dengar kebimbangannya sampai habis dan cari jalan yang baik untuk kedua-dua pihak",
   "C": "Tunjukkan data dan jawab persoalannya satu demi satu"
  },
  "W06": {
   "stem": "Hari pertama di unit baharu. Ketua sedang bermesyuarat dan belum ada sesiapa membimbing anda.",
   "D": "Cari sendiri sesuatu untuk dibuat dan mula bergerak",
   "I": "Bertegur sapa dan berkenalan dengan rakan sekerja yang berdekatan",
   "S": "Perhatikan cara orang lain bekerja tanpa mengganggu",
   "C": "Baca dahulu dokumen dan peraturan yang diberikan"
  },
  "W07": {
   "stem": "Syarikat bertukar kepada sistem baharu, dan mulai minggu depan semua perlu menggunakannya.",
   "D": "Buka dan terus guna, belajar sambil buat",
   "I": "Cuba bersama rakan sekerja dan berkongsi fungsi yang menarik",
   "S": "Padankan dengan cara lama dan beralih sedikit demi sedikit",
   "C": "Baca panduan sampai habis dahulu dan catat langkahnya"
  },
  "W08": {
   "stem": "Rakan sekerja baru dimarahi ketua dan kembali ke mejanya dengan muram.",
   "D": "Kata yang penting ialah cara membaikinya, dan bantu dia uruskan segera",
   "I": "Buat lawak sedikit dan ajak dia pergi beli minuman",
   "S": "Hantar mesej bertanya khabar supaya dia tahu ada orang yang peduli",
   "C": "Bantu dia lihat di mana silapnya dan cara mengelakkannya lain kali"
  },
  "W09": {
   "stem": "Anda sedar fail yang baru dihantar kepada pelanggan ialah versi lama.",
   "D": "Segera hantar semula yang betul dengan penjelasan satu ayat",
   "I": "Telefon pelanggan dan jelaskan dengan nada santai",
   "S": "Maklumkan rakan yang turut membuat kerja ini supaya mereka tidak terjejas",
   "C": "Semak dahulu beza versi lama dan baharu, kemudian tulis e-mel penjelasan"
  },
  "W10": {
   "stem": "Anda sedang mengejar kerja apabila rakan sekerja datang meminta bantuan.",
   "D": "Kata sekarang tidak sempat, tunggu selepas siap",
   "I": "Berbual sekejap sambil bantu dia fikirkan siapa yang boleh diminta tolong",
   "S": "Hentikan kerja sekejap dan tolong tengokkan",
   "C": "Tanya apa yang perlu dibuat dan segera atau tidak, kemudian masukkan dalam giliran kerja"
  },
  "W11": {
   "stem": "Ada seorang dalam kumpulan yang belum juga menghantar bahagiannya.",
   "D": "Jumpa dia dan tetapkan tarikh akhir untuk menghantarnya",
   "I": "Ajak dia berbual dan beri semangat supaya dia mahu bermula",
   "S": "Tanya sama ada dia menghadapi kesukaran, dan ambil sebahagian jika perlu",
   "C": "Senaraikan kemajuan dan tarikh akhir supaya semua dapat melihatnya"
  },
  "W12": {
   "stem": "Ketua berkata laporan yang anda hantar \"boleh jadi lebih baik\".",
   "D": "Tanya bahagian mana yang paling perlu diubah, betulkan dan terus hantar",
   "I": "Berbual lebih lanjut sambil berkongsi idea baharu anda",
   "S": "Kata baiklah, dan betulkan perlahan-lahan mengikut kehendaknya",
   "C": "Minta dia jelaskan standardnya, kemudian semak semula setiap perkara"
  },
  "W13": {
   "stem": "Anda perlu memilih pembekal untuk syarikat.",
   "D": "Pilih yang paling dapat mengejar jadual dan cepat-cepat tandatangani kontrak",
   "I": "Ajak berjumpa dan berbual untuk lihat serasi atau tidak",
   "S": "Utamakan yang pernah bekerjasama dan boleh dipercayai",
   "C": "Senaraikan kriteria, beri markah dan pilih yang paling tinggi"
  },
  "W14": {
   "stem": "Maklumat yang dijanjikan jabatan lain belum juga sampai selepas dua hari.",
   "D": "Telefon untuk mendesak dan minta masa yang pasti",
   "I": "Pergi berbual dengan mereka dan sebut hal itu sambil lalu",
   "S": "Tunggu sehari lagi, mungkin mereka pun sibuk",
   "C": "Semak tarikh yang dipersetujui, kemudian e-mel bertanya bersama rekodnya"
  },
  "W15": {
   "stem": "Kerja hari ini siap awal, dan ada dua jam lagi sebelum waktu balik.",
   "D": "Terus mulakan tugas penting yang seterusnya",
   "I": "Berbual dengan rakan sekerja tentang idea baharu",
   "S": "Lihat kalau ada yang tidak menang tangan dan hulurkan bantuan",
   "C": "Semak semula kerja hari ini dan kemaskan fail"
  },
  "W16": {
   "stem": "Anda ada idea baharu dan mahu ketua bersetuju.",
   "D": "Nyatakan kesimpulan dan manfaatnya dahulu, kemudian minta keputusan pada masa itu juga",
   "I": "Ceritakan dengan hidup supaya dia turut teruja",
   "S": "Berbincang dengan rakan sekerja secara peribadi dahulu dan dapatkan sokongan mereka",
   "C": "Sediakan data dan kemungkinan risiko sebelum membentangkannya"
  },
  "Q03": {
   "stem": "Ini soalan semakan. Sila pilih \"Biru\".",
   "D": "Biru",
   "I": "Kuning",
   "S": "Merah",
   "C": "Hijau"
  },
  "Q04": {
   "stem": "Ini juga soalan semakan. Sila pilih \"Rabu\".",
   "D": "Isnin",
   "I": "Jumaat",
   "S": "Rabu",
   "C": "Sabtu"
  }
 },
 "R": {
  "D": {
   "name": "Harimau",
   "code": "D Dominasi",
   "one": "Sebaik sahaja nampak matlamat, anda terus bertindak dan mengajak orang lain bergerak ke hadapan.",
   "core": [
    "Anda mementingkan hasil dan kecekapan. Apabila masalah timbul, fikiran pertama anda biasanya \"Bagaimana hendak menyelesaikannya?\", bukan \"Alamak, macam mana ini?\"",
    "Anda berani membuat keputusan dan sanggup bertanggungjawab.",
    "Bagi anda, kesukaran bukan alasan untuk berundur, tetapi cabaran yang patut disahut.",
    "Anda paling menyerlah apabila dapat melihat kemajuan dan menentukan arah sendiri.",
    "Yang paling memenatkan anda ialah apabila semuanya tersekat, atau apabila keputusan bukan di tangan anda.",
    "Orang lain kadang-kadang rasa anda terlalu berterus terang, tetapi itu kerana anda mahu keadaan menjadi lebih baik, bukan menyerang sesiapa."
   ],
   "good": [
    "Cepat membuat keputusan: Walaupun maklumat belum lengkap, anda boleh memilih arah dan membuat semuanya bergerak.",
    "Berani menyahut cabaran: Semakin sukar tugas, semakin tinggi kesungguhan anda.",
    "Matlamat jelas: Apabila perbincangan melalut, anda boleh membawa semua orang kembali kepada perkara yang benar-benar penting.",
    "Berani bersuara: Apabila ada masalah, anda terus menyatakannya dan tidak membiarkannya berlarutan."
   ],
   "blind": [
    "Apabila tergesa-gesa, anda mungkin terlepas butiran atau perasaan orang di sekeliling anda.",
    "Anda berterus terang untuk menyelesaikan masalah, tetapi orang lain mungkin lebih dahulu berasa tertekan atau ditolak.",
    "Kerana sudah biasa menentukan arah sendiri, anda mungkin sukar membiarkan orang lain menggunakan cara mereka.",
    "Anda gelisah apabila kemajuan perlahan, dan rasa mendesak itu boleh membuat orang lain lebih gementar."
   ],
   "comm": [
    "Anda biasanya bermula dengan kesimpulan dan lebih suka perbualan yang ringkas dan fokus.",
    "Anda menghargai orang yang berterus terang, kerana itulah cara yang paling cekap.",
    "Kata-kata yang kabur atau berbelit-belit boleh membuat anda tidak pasti apa maksud sebenarnya."
   ],
   "commTip": "Apabila bercakap dengan jenis Harimau, mulakan dengan perkara utama dan kesimpulan, kemudian tambah butirannya. Jika tidak bersetuju, nyatakan terus berserta alasannya. Mereka akan mengambilnya dengan serius.",
   "stress": [
    "Ketika tertekan, anda mungkin menjadi lebih keras dan tidak sabar, dan cuba memikul semuanya sendiri.",
    "Anda juga mungkin mula memberi arahan supaya semuanya bergerak.",
    "Di sebalik reaksi ini selalunya ada keinginan yang kuat untuk melakukan sesuatu dengan baik dan tidak membiarkannya hilang kawalan."
   ],
   "stressTip": "Sebelum membuat keputusan, tanya, \"Apa pendapat semua?\" Mendengar seminit lebih lama selalunya menjimatkan jauh lebih banyak masa kemudian.",
   "env": [
    "Matlamat yang jelas dan hasil nyata yang boleh dilihat",
    "Ruang untuk membuat keputusan dan bekerja sendiri",
    "Rentak pantas dan cabaran sebenar, dengan masalah baharu untuk diselesaikan"
   ],
   "jobs": "Memulakan perniagaan, pengurusan, ketua projek, pembangunan perniagaan, pengurus operasi, pengurusan krisis",
   "tips": [
    "Dengan jenis Merak: Mereka menghargai interaksi dan pengiktirafan. Sepatah kata penghargaan akan membuat mereka lebih bersemangat.",
    "Dengan jenis Koala: Mereka perlukan masa untuk menyesuaikan diri. Maklumkan perubahan besar seawal mungkin.",
    "Dengan jenis Burung Hantu: Mereka mementingkan ketepatan. Beri maklumat dan masa berfikir yang cukup, dan jangan mendesak jawapan."
   ]
  },
  "I": {
   "name": "Merak",
   "code": "I Pengaruh",
   "one": "Semangat dan cara anda bercakap memberi tenaga kepada orang di sekeliling dan menghidupkan suasana.",
   "core": [
    "Anda percaya semuanya akan berjalan dengan baik, dan anda percaya kepada orang lain.",
    "Anda suka bersama orang lain. Semangat dan cerita anda menggerakkan mereka sehingga mahu turut serta.",
    "Dalam kumpulan, selalunya anda yang menceriakan suasana dan membuat orang yang belum kenal cepat mesra.",
    "Anda paling menyerlah apabila diberi perhatian dan dihargai, dan apabila bekerja dengan sekumpulan orang yang bertenaga.",
    "Yang paling memenatkan anda ialah bekerja bersendirian terlalu lama dengan tugas berulang dan sedikit interaksi.",
    "Semangat anda ikhlas. Kerana mengambil berat tentang orang, perasaan anda sering dipengaruhi oleh reaksi mereka."
   ],
   "good": [
    "Menyebarkan semangat: Keghairahan anda boleh membuat semua orang bertenaga semula.",
    "Pandai meluahkan: Anda boleh menerangkan idea dengan hidup dan jelas sehingga orang mahu mendengar.",
    "Ramai kenalan: Anda mudah membina hubungan dengan orang daripada pelbagai latar belakang.",
    "Positif dan fleksibel: Apabila keadaan berubah, anda cepat nampak kemungkinan baharu."
   ],
   "blind": [
    "Anda banyak idea dan cepat bermula, tetapi kerja menyudahkan dan butirannya mungkin terabai.",
    "Kerana tidak mahu menghampakan orang, anda kadang-kadang menyanggupi terlalu banyak perkara sehingga tidak cukup masa.",
    "Hubungan sangat bermakna bagi anda, jadi apabila diabaikan atau ditolak, perasaan anda mudah terjejas.",
    "Apabila membuat keputusan, anda cenderung mempercayai gerak hati dan mungkin melangkau sebahagian semakan."
   ],
   "comm": [
    "Anda bercakap dengan ceria dan ekspresif, dan suka perbualan santai yang saling berbalas.",
    "Anda suka berkongsi idea dan pengalaman.",
    "Anda lebih tersentuh dengan cerita sebenar dan manusia daripada angka yang kaku."
   ],
   "commTip": "Apabila bercakap dengan jenis Merak, wujudkan dahulu suasana santai dan beri mereka ruang untuk meluahkan. Selepas itu, sahkan butiran penting dan tarikh akhir secara bertulis supaya selamat.",
   "stress": [
    "Ketika tertekan, emosi anda mungkin lebih turun naik, dan anda mungkin bercakap lebih laju.",
    "Untuk mengelak perkara yang tidak menyenangkan, anda mungkin menangguhkan perkara yang perlu diuruskan.",
    "Di sebalik reaksi ini selalunya ada keinginan untuk menjaga suasana dan tidak menghampakan sesiapa."
   ],
   "stressTip": "Tulis perkara yang penting dan susun mengikut keutamaan. Sebelum bersetuju dengan seseorang, semak dahulu sama ada anda benar-benar ada masa.",
   "env": [
    "Bekerja dan bekerjasama dengan orang",
    "Suasana terbuka di mana anda bebas berkongsi idea",
    "Kerja yang pelbagai dan tidak sama setiap hari"
   ],
   "jobs": "Pemasaran, perhubungan awam, jualan, perancangan acara, jurulatih atau penceramah, pengacara, perhubungan pelanggan",
   "tips": [
    "Dengan jenis Harimau: Mereka mementingkan kecekapan. Mulakan perbincangan dengan perkara utama dan simpan keterujaan untuk kemudian.",
    "Dengan jenis Koala: Mereka suka rentak yang tenang. Jangan kongsi terlalu banyak idea baharu sekali gus, beri mereka masa untuk menghadamnya.",
    "Dengan jenis Burung Hantu: Mereka mementingkan bukti. Sediakan maklumat yang jelas apabila berkongsi idea."
   ]
  },
  "S": {
   "name": "Koala",
   "code": "S Kestabilan",
   "one": "Ketenangan dan kesabaran anda membuat orang di sekeliling berasa selesa dan tahu bahawa anda boleh diharap.",
   "core": [
    "Anda menghargai keharmonian dan kestabilan. Anda suka melakukan sesuatu dengan baik mengikut rentak sendiri, dalam persekitaran yang biasa dan mesra.",
    "Anda pendengar yang baik. Anda sering lebih dahulu perasan siapa yang perlukan bantuan, dan sanggup menyokong mereka secara senyap dari belakang.",
    "Bagi anda, hubungan yang dibina atas kepercayaan lebih penting daripada mengalahkan orang lain.",
    "Anda paling menyerlah apabila tahu diri diperlukan dan pasukan saling mempercayai.",
    "Yang paling memenatkan anda ialah perubahan berterusan dan konflik yang tegang.",
    "Orang sering rasa anda mudah dibawa bergaul. Sebenarnya anda ada pendirian yang kuat, cuma anda biasanya menjaga perasaan semua orang dahulu."
   ],
   "good": [
    "Boleh diharap: Anda sentiasa menunaikan apa yang dijanjikan, jadi orang yakin menyerahkan sesuatu kepada anda.",
    "Sabar: Anda sanggup mengambil masa untuk melakukan sesuatu dengan baik dan menunggu orang lain.",
    "Pendengar yang baik: Orang berasa difahami dan selesa di sisi anda.",
    "Pengikat pasukan: Anda boleh meredakan ketegangan dan melancarkan kerjasama."
   ],
   "blind": [
    "Untuk mengelak konflik, anda sering menyimpan dahulu pendapat yang berbeza.",
    "Anda sukar berkata tidak, jadi anda mungkin memikul terlalu banyak.",
    "Apabila ada perubahan mengejut, anda perlukan lebih masa untuk menyesuaikan diri.",
    "Kerana cenderung mengikut orang lain dahulu, anda kadang-kadang mengabaikan keperluan sendiri."
   ],
   "comm": [
    "Anda bercakap dengan lembut dan sabar, dan biasanya mendengar idea orang lain sebelum berkongsi idea sendiri.",
    "Apabila didesak atau berdepan perbalahan yang tegang, anda perlukan sedikit masa untuk menyusun fikiran sebelum menyatakan apa yang sebenarnya anda fikirkan."
   ],
   "commTip": "Apabila bercakap dengan jenis Koala, perlahankan rentak dan beri mereka masa berfikir. Jika mahu tahu isi hati mereka, tanya secara peribadi dan santai.",
   "stress": [
    "Ketika tertekan, anda mungkin menjadi pendiam dan menyendiri, dan bersetuju di luar walaupun dalam hati tidak.",
    "Jika tekanan terkumpul terlalu lama, semuanya mungkin meletus sekali gus.",
    "Di sebalik reaksi ini selalunya ada kebiasaan sentiasa memikirkan orang lain dan meletakkan perasaan sendiri di tempat terakhir."
   ],
   "stressTip": "Cuba ucapkan \"Saya rasa…\". Berkongsi fikiran pada masa yang sesuai tidak merosakkan hubungan, malah membantu orang lain lebih memahami anda.",
   "env": [
    "Stabil dan boleh dijangka, dengan peranan yang jelas",
    "Mengutamakan kerja berpasukan dan suasana mesra",
    "Hubungan jangka panjang, bukan persaingan berterusan"
   ],
   "jobs": "Pentadbiran, sumber manusia, khidmat pelanggan, kejururawatan, kerja sosial, pendidikan dan kaunseling",
   "tips": [
    "Dengan jenis Harimau: Mereka bercakap terus terang, dan itu tidak semestinya tentang anda. Jika perlukan masa, beritahu dengan jelas berapa lama.",
    "Dengan jenis Merak: Mereka banyak idea dan cepat berubah. Anda boleh membantu mengingatkan mereka menyudahkan apa yang sudah dimulakan.",
    "Dengan jenis Burung Hantu: Anda sama-sama menghargai kestabilan, dan mereka lebih mementingkan ketepatan. Beri maklum balas yang khusus."
   ]
  },
  "C": {
   "name": "Burung Hantu",
   "code": "C Ketelitian",
   "one": "Anda suka berfikir masak-masak dan memastikan semuanya betul sebelum menyerahkannya.",
   "core": [
    "Anda menghargai kualiti dan ketepatan.",
    "Apabila menerima tugas, anda memastikan dahulu piawaiannya, mengumpul maklumat yang cukup, dan menyemak arahnya betul sebelum bermula.",
    "Bagi anda, melakukan dengan betul lebih penting daripada cepat, kerana kesilapan yang tidak disedari selalunya perlukan lebih banyak tenaga untuk dibaiki kemudian.",
    "Anda paling menyerlah apabila ada piawaian yang jelas serta masa dan maklumat yang cukup.",
    "Yang paling memenatkan anda ialah peraturan yang sentiasa berubah, atau diminta membuat keputusan tanpa sebarang asas.",
    "Orang lain kadang-kadang melihat anda sebagai tegas dan dingin. Sebenarnya, itu kerana anda ambil berat: anda ambil berat tentang hasilnya, dan tidak mahu sesiapa rugi kerana kecuaian."
   ],
   "good": [
    "Teliti: Anda nampak kesilapan dan kekurangan yang orang lain terlepas, jadi hasil kerja anda tahan disemak.",
    "Kuat dalam analisis: Anda menilai dengan logik dan fakta, dan tidak mudah terpengaruh oleh emosi atau pendapat orang.",
    "Teratur: Anda bekerja langkah demi langkah dan konsisten, jadi orang yakin memberi tugas kepada anda.",
    "Peka terhadap risiko: Sebelum bertindak, anda memikirkan apa yang mungkin silap dan mencegah kerugian lebih awal."
   ],
   "blind": [
    "Kerana mahu semuanya lengkap, anda kadang-kadang menghabiskan lebih masa pada butiran sehingga kemajuan lebih perlahan daripada jangkaan.",
    "Apabila maklumat belum cukup, anda cenderung menyemak sedikit lagi, jadi lebih sukar membuat keputusan dengan cepat.",
    "Anda cenderung menunjukkan masalah dahulu. Niat anda membantu menyemak, tetapi orang lain mungkin lebih dahulu berasa ditolak.",
    "Anda jarang berkongsi perasaan sendiri, jadi orang di sekeliling kadang-kadang tidak pasti apa yang anda fikir atau rasa."
   ],
   "comm": [
    "Anda bercakap dengan tepat dan berasas, dan lebih suka perbincangan yang logik dan disokong maklumat.",
    "Apabila mendengar sesuatu yang kabur, anda mahu meminta penjelasan dahulu. Bukan kerana meragui orang itu, tetapi untuk memastikan semua orang faham perkara yang sama."
   ],
   "commTip": "Apabila bercakap dengan jenis Burung Hantu, beri maklumat yang jelas dan jangkaan yang nyata, dan beri mereka masa berfikir. Jika tidak bersetuju, membincangkan fakta lebih berkesan daripada memujuk dengan emosi.",
   "stress": [
    "Ketika tertekan, anda mungkin lebih cerewet tentang butiran, menyemak berulang kali, atau buat sementara tidak mahu berbincang dengan orang lain.",
    "Kerisauan akan tersilap juga boleh membuat anda terus menangguhkan keputusan.",
    "Di sebalik reaksi ini selalunya ada keprihatinan yang mendalam untuk melakukan sesuatu dengan baik."
   ],
   "stressTip": "Tetapkan dahulu piawaian \"cukup baik\" untuk tugas itu, dan apabila tercapai, anggap selesai buat masa ini. Tidak semua perkara perlu sempurna.",
   "env": [
    "Piawaian, proses dan keperluan kualiti yang jelas",
    "Boleh memberi tumpuan tanpa sentiasa diganggu",
    "Tempat yang menghargai kepakaran dan ketepatan"
   ],
   "jobs": "Jurutera, penyelidik, penganalisis data, akauntan, pengurusan kualiti, bidang undang-undang, pengauditan",
   "tips": [
    "Dengan jenis Harimau: Mereka mementingkan kecekapan. Beri kesimpulan dan penilaian anda dahulu, butirannya kemudian.",
    "Dengan jenis Merak: Mereka mementingkan perasaan. Sebelum menunjukkan masalah, iktiraf dahulu apa yang mereka lakukan dengan baik.",
    "Dengan jenis Koala: Mereka tidak suka konflik. Kongsi pendapat anda dengan nada yang lebih lembut."
   ]
  },
  "DI": {
   "name": "Harimau + Merak",
   "code": "Gabungan DI",
   "one": "Anda ada daya penggerak dan daya tarikan, dan boleh membawa semua orang ke arah satu matlamat.",
   "core": [
    "Anda ada ketegasan Harimau dan semangat Merak, dan kedua-duanya hampir sama kuat dalam diri anda.",
    "Apabila nampak peluang, anda mahu terus bertindak, dan secara semula jadi membawa orang di sekeliling bersama.",
    "Daripada bekerja keras bersendirian, anda lebih biasa berdiri di hadapan dan memimpin sekumpulan orang ke hadapan.",
    "Sisi Harimau membuat anda berani membuat keputusan dan bertanggungjawab; sisi Merak membantu anda memberi inspirasi kepada orang.",
    "Anda menggerakkan sesuatu bukan hanya dengan arahan, tetapi juga dengan visi dan semangat yang membuat orang mahu mengikut.",
    "Perkara baharu yang mencabar paling menarik minat anda. Kerja yang tidak pernah berubah mudah membuat anda hilang semangat."
   ],
   "good": [
    "Boleh memimpin dan menggerakkan: Anda boleh membuat keputusan dan juga menyemangati semua orang untuk bertindak bersama.",
    "Pandai memulakan perkara baharu: Apabila ada peluang baharu, anda cepat bertindak dan mencari orang yang menyokong.",
    "Meyakinkan: Anda bercakap dengan yakin dan mesra, jadi orang mahu percaya.",
    "Cepat bertindak balas: Apabila keadaan berubah, anda boleh terus menukar arah dan memastikan semua orang terus bergerak."
   ],
   "blind": [
    "Anda bergerak pantas, dan orang di sekeliling mungkin terdorong ke hadapan sebelum sempat berfikir masak-masak.",
    "Anda memulakan banyak perkara sekali gus, jadi susulan dan butirannya mungkin terabai.",
    "Keyakinan dan semangat anda kadang-kadang membuat orang yang lebih pendiam takut untuk berbeza pendapat.",
    "Perbincangan, proses dan peraturan yang panjang mudah membuat anda hilang sabar."
   ],
   "comm": [
    "Anda bercakap dengan bersemangat, terus terang dan bertenaga, dan suka perbincangan pantas serta keputusan di tempat itu juga.",
    "Anda cenderung bercakap tentang visi dan gambaran besar dahulu, dan butiran mungkin terasa perlahan.",
    "Semakin bersemangat respons orang lain, semakin bertenaga anda."
   ],
   "commTip": "Apabila bercakap dengan jenis Harimau + Merak, ikut rentak mereka. Bincangkan matlamat dan arah dahulu, kemudian tambah butirannya. Jika tidak bersetuju, nyatakan terus. Selepas itu, sahkan tarikh akhir penting dan pembahagian tugas secara bertulis.",
   "stress": [
    "Ketika tertekan, anda mungkin menjadi lebih tidak sabar dan keras, mahu mengawal semuanya sendiri, atau menggunakan pujukan dan karisma untuk menepis bantahan.",
    "Anda juga mungkin menyanggupi lebih banyak perkara sekali gus, sehingga diri sendiri dan pasukan terbeban.",
    "Di sebalik reaksi ini selalunya ada keinginan yang besar supaya semuanya berjaya."
   ],
   "stressTip": "Cari rakan yang teliti untuk membantu memantau butiran dan kemajuan. Sebelum membuat keputusan, berhenti seketika dan tanya pendapat orang yang lebih pendiam.",
   "env": [
    "Cepat berubah, dengan cabaran baharu dan hasil yang jelas",
    "Peluang memimpin pasukan, berada di hadapan, dan membuka bidang baharu",
    "Kebebasan menentukan cara kerja, tanpa terlalu banyak peraturan"
   ],
   "jobs": "Memulakan perniagaan, pengurus jualan, pengurus pemasaran, pembangunan perniagaan baharu, pengurus jenama, mengetuai acara atau projek",
   "tips": [
    "Dengan jenis Koala: Mereka perlukan masa untuk menyesuaikan diri. Perlahankan perbincangan, dan jangan desak mereka bersetuju di situ juga.",
    "Dengan jenis Burung Hantu: Mereka mementingkan bukti. Apabila mencadangkan idea baharu, sediakan maklumat dan langkah yang jelas.",
    "Dengan jenis Harimau atau Merak: Anda terus serasi, tetapi mungkin sama-sama terlepas pandang risiko. Ingat untuk minta seseorang menyemak butirannya."
   ]
  },
  "IS": {
   "name": "Merak + Koala",
   "code": "Gabungan IS",
   "one": "Anda mesra dan memahami, dan membuat orang di sekeliling berasa dihargai.",
   "core": [
    "Anda ada semangat Merak dan keprihatinan Koala, dan kedua-duanya hampir sama kuat dalam diri anda.",
    "Orang penting bagi anda. Anda suka bersama mereka dan sangat mengambil berat tentang perasaan mereka.",
    "Anda pandai membina hubungan dan mewujudkan suasana mesra, dan sering menjadi orang dalam pasukan yang membuat orang lain berasa selamat dan selesa.",
    "Sisi Merak membantu anda mudah memulakan perbualan dan berkawan; sisi Koala membuat anda sanggup mendengar dan menemani orang untuk jangka panjang.",
    "Hubungan anda biasanya bukan sahaja luas, malah mendalam.",
    "Bagi anda, hubungan yang baik dan saling percaya ialah titik mula untuk bekerja dengan baik."
   ],
   "good": [
    "Disenangi: Orang rasa anda mudah didekati dan dipercayai, dan kenalan baharu cepat berasa rapat.",
    "Berempati: Anda perasan perasaan dan keperluan orang lain, dan menunjukkan keprihatinan pada masa yang sesuai.",
    "Pandai menyatukan orang: Apabila pendapat berbeza, anda boleh mencari cara yang diterima semua orang.",
    "Mewujudkan suasana baik: Anda membuat kerjasama terasa santai, dan ahli baharu mudah menyesuaikan diri."
   ],
   "blind": [
    "Anda sukar berkata tidak, jadi anda sering menahan diri melakukan perkara yang tidak anda ingini.",
    "Anda sukar memberi kritikan yang perlu atau berita buruk, jadi masalah mungkin berlarutan.",
    "Apabila membuat keputusan, anda mungkin dipengaruhi perasaan, atau menangguhkannya kerana risau membuat seseorang sedih.",
    "Angka, butiran dan peraturan ketat boleh membuat anda berasa jauh dan kurang bersemangat."
   ],
   "comm": [
    "Anda bercakap dengan mesra dan lembut. Anda suka berbual dan menghargai perbualan dua hala.",
    "Anda biasanya bertanya khabar dahulu sebelum masuk kepada urusan, dan memberi perhatian sama ada kata-kata anda boleh membuat orang tidak selesa.",
    "Apabila ada konflik, anda cenderung menenangkan keadaan dahulu daripada terus berbalah siapa yang betul."
   ],
   "commTip": "Apabila bercakap dengan jenis Merak + Koala, tanya khabar mereka dahulu sebelum masuk kepada urusan. Jika perlu mengkritik, lakukan secara peribadi dan lembut, dan beritahu juga apa yang anda hargai.",
   "stress": [
    "Ketika tertekan, anda mungkin terlalu risau tentang fikiran orang lain dan terus menahan diri.",
    "Apabila sedih, anda mungkin tidak menyatakannya dan terus tersenyum. Lama-kelamaan, anda mungkin tiba-tiba berasa sangat letih dan mahu menjauhkan diri daripada orang buat seketika.",
    "Di sebalik reaksi ini selalunya ada kebiasaan sentiasa menjaga orang lain dahulu."
   ],
   "stressTip": "Berlatih berkata, \"Kali ini saya tidak dapat.\" Jaga diri dahulu, supaya anda boleh terus menjaga orang lain.",
   "env": [
    "Berpusatkan manusia, mengutamakan kerjasama dan keprihatinan",
    "Suasana mesra dan saling menyokong, bukan persaingan sengit",
    "Hubungan jangka panjang, di mana anda boleh melihat bagaimana anda membantu orang lain"
   ],
   "jobs": "Perhubungan pelanggan, sumber manusia, pendidikan, kaunseling, kerja sosial, pengurusan komuniti, khidmat runcit",
   "tips": [
    "Dengan jenis Harimau: Mereka bercakap terus terang, tetapi itu tidak bermakna mereka tidak mengambil berat tentang anda. Mulakan perbincangan dengan perkara utama, dan nyatakan terus jika perlukan lebih masa.",
    "Dengan jenis Burung Hantu: Mereka mementingkan bukti. Sediakan butiran yang jelas apabila berkongsi idea, dan mereka akan lebih percaya.",
    "Dengan jenis Merak atau Koala: Anda serasi, tetapi mungkin sama-sama mengelak perbualan yang sukar. Ingat untuk membangkitkan masalah."
   ]
  },
  "SC": {
   "name": "Koala + Burung Hantu",
   "code": "Gabungan SC",
   "one": "Anda tenang, praktikal, teliti dan boleh diharap untuk menyiapkan kerja.",
   "core": [
    "Anda ada ketenangan Koala dan ketelitian Burung Hantu, dan kedua-duanya hampir sama kuat dalam diri anda.",
    "Anda merancang kerja dan bergerak langkah demi langkah. Anda mementingkan kualiti, dan juga keharmonian dalam pasukan.",
    "Anda tidak mencari perhatian, tetapi semua orang yakin menyerahkan sesuatu kepada anda.",
    "Sisi Koala membuat anda sabar dan sanggup bekerjasama dengan pasukan; sisi Burung Hantu membuat anda memberi perhatian kepada butiran dan bertegas mahu melakukannya dengan betul.",
    "Anda sering menjadi orang dalam pasukan yang menyemak secara senyap: mungkin bukan yang pertama bercakap, tetapi nampak apa yang terlepas dan menyudahkannya langkah demi langkah."
   ],
   "good": [
    "Tenang dan boleh diharap: Kualiti kerja anda konsisten dan jarang ada kesilapan.",
    "Teliti dan teratur: Anda mementingkan proses dan butiran, dan merancang langkah sebelum bermula.",
    "Komited untuk jangka panjang: Anda sanggup melakukan satu perkara dengan baik secara sabar dan berterusan.",
    "Boleh dipercayai: Anda melakukan apa yang anda katakan, jadi orang percaya."
   ],
   "blind": [
    "Apabila ada perubahan mengejut, anda perlukan lebih masa untuk menyesuaikan diri.",
    "Anda jarang mengejar peluang atau menunjukkan kebolehan, jadi usaha keras anda mungkin tidak disedari.",
    "Anda cenderung membuat keputusan dengan berhati-hati dan mungkin terlepas saat yang memerlukan tindakan pantas.",
    "Anda cenderung menyimpan pendapat yang berbeza, jadi orang lain mungkin tidak perasan anda ada keraguan."
   ],
   "comm": [
    "Anda bercakap dengan tenang dan berhati-hati, dan berfikir masak-masak sebelum bercakap.",
    "Anda suka tahu lebih awal apa yang akan dibincangkan. Apabila ada masa untuk bersedia, pandangan anda selalunya sangat membantu.",
    "Dalam kumpulan besar atau keadaan tegang, anda biasanya memerhati dahulu dan jarang terus bersuara."
   ],
   "commTip": "Apabila bercakap dengan jenis Koala + Burung Hantu, maklumkan perubahan lebih awal, dengan penjelasan yang jelas dan masa untuk bersedia. Jika mahu pendapat mereka, beri soalan lebih awal atau tanya secara peribadi.",
   "stress": [
    "Ketika tertekan, anda mungkin menyendiri dan cemas, dan lebih kuat berpegang pada cara lama.",
    "Anda juga mungkin memendam kerisauan, menyemak berulang kali bersendirian dan bekerja lebih masa untuk membaikinya.",
    "Di sebalik reaksi ini selalunya ada keinginan untuk tidak menghampakan sesiapa."
   ],
   "stressTip": "Apabila ada perubahan, senaraikan dahulu \"apa yang kekal sama\". Ia akan membuat anda lebih tenang. Cuba juga kongsi pendapat atas inisiatif sendiri; ketelitian anda itulah yang diperlukan pasukan.",
   "env": [
    "Stabil, dengan proses dan peranan yang jelas",
    "Mengutamakan kualiti dan kepakaran, dengan masa yang cukup untuk bekerja dengan baik",
    "Suasana tenang, tanpa perlu sentiasa bersaing atau tampil di hadapan orang"
   ],
   "jobs": "Pengurusan pentadbiran, perakaunan, pengurusan kualiti, pengurusan data, sokongan teknikal, pembantu penyelidik, penjawat awam",
   "tips": [
    "Dengan jenis Harimau: Mereka mementingkan kepantasan. Beri kesimpulan dahulu, kemudian terangkan kebimbangan dan masa yang anda perlukan.",
    "Dengan jenis Merak: Mereka banyak idea dan cepat berubah. Anda boleh membantu mengubah idea mereka menjadi langkah yang boleh dilaksanakan.",
    "Dengan jenis Koala atau Burung Hantu: Kerjasama anda sangat stabil, tetapi mungkin sama-sama mengelak perubahan. Sekali-sekala elok juga mencuba cara baharu."
   ]
  },
  "CD": {
   "name": "Harimau + Burung Hantu",
   "code": "Gabungan DC",
   "one": "Anda logik dan tegas, dan mengejar hasil yang pantas dan betul.",
   "core": [
    "Anda ada ketelitian Burung Hantu dan ketegasan Harimau, dan kedua-duanya hampir sama kuat dalam diri anda.",
    "Anda menghargai fakta dan logik, dan juga mementingkan hasil.",
    "Anda ada piawaian yang tinggi untuk diri sendiri dan orang lain. Anda pandai menganalisis masalah dan menggerakkan penyelesaian.",
    "Sisi Burung Hantu membantu anda berfikir dengan jelas dan mendalam; sisi Harimau membuat anda berani membuat keputusan dan bertanggungjawab.",
    "Anda tidak berhenti pada analisis, dan tidak bertindak sebelum berfikir masak-masak.",
    "Apabila berdepan masalah yang rumit, selalunya anda yang tenang meleraikannya lalu berkata, \"Kita buat macam ini.\""
   ],
   "good": [
    "Berfikir masak dan menyiapkannya: Selepas analisis selesai, anda boleh mengubahnya menjadi tindakan.",
    "Piawaian tinggi: Anda menuntut kualiti, dan hasil kerja anda tahan disemak.",
    "Objektif: Anda memberi tumpuan kepada fakta dan tidak mudah terpengaruh oleh emosi atau hubungan peribadi.",
    "Menyelesaikan masalah rumit: Apabila berdepan masalah sukar, anda dengan tenang meleraikannya dan mencari apa yang paling penting."
   ],
   "blind": [
    "Kerana bercakap terus terang dan tepat, anda mungkin dianggap dingin atau keras.",
    "Apabila fokus pada masalah, anda mungkin terlepas pandang suasana dan perasaan orang lain.",
    "Anda mengharapkan banyak daripada diri sendiri dan cenderung menilai orang lain dengan piawaian yang sama, jadi anda mungkin kurang sabar dengan orang yang belum mencapainya.",
    "Anda percaya pada penilaian sendiri dan kadang-kadang sukar menerima cara orang lain."
   ],
   "comm": [
    "Anda bercakap dengan ringkas dan logik. Anda menunjukkan masalah secara terus dan menerangkan alasannya.",
    "Anda lebih suka perbincangan yang berasas dan mencapai kesimpulan, dan kurang sabar dengan mesyuarat tanpa tujuan yang jelas.",
    "Maklum balas anda biasanya sangat khusus, tetapi anda tidak semestinya memikirkan dahulu bagaimana rasanya bagi yang mendengar."
   ],
   "commTip": "Apabila bercakap dengan jenis Harimau + Burung Hantu, gunakan data dan logik, dan nyatakan masalah serta penyelesaiannya secara terus. Boleh tidak bersetuju, tetapi sediakan alasannya.",
   "stress": [
    "Ketika tertekan, anda mungkin menjadi lebih cerewet dan tegas, mengambil semuanya sendiri, dan tidak mahu menyerahkan tugas kepada orang lain.",
    "Anda juga mungkin menaikkan piawaian lebih tinggi lagi, sehingga diri sendiri dan pasukan tertekan.",
    "Di sebalik reaksi ini selalunya ada rasa tanggungjawab yang kuat terhadap hasil."
   ],
   "stressTip": "Apabila memberi maklum balas, tambah sepatah kata pengiktirafan, dan pasukan akan lebih rela mengikut piawaian anda. Tanya juga diri sendiri, \"Perlukah saya buat ini sendiri?\"",
   "env": [
    "Mengutamakan kepakaran, piawaian dan hasil",
    "Ruang untuk membuat penilaian sendiri dan menggerakkan penambahbaikan",
    "Orang dinilai mengikut kebolehan dan prestasi, bukan hubungan peribadi"
   ],
   "jobs": "Pengurus kejuruteraan, penganalisis strategi, kewangan, perunding pengurusan, pakar teknikal, penambahbaikan proses",
   "tips": [
    "Dengan jenis Merak: Mereka mementingkan perasaan dan interaksi. Sebelum menunjukkan masalah, iktiraf dahulu apa yang mereka lakukan dengan baik.",
    "Dengan jenis Koala: Mereka tidak suka konflik. Jika ada yang perlu diubah, maklumkan awal dengan nada yang lebih lembut.",
    "Dengan jenis Burung Hantu atau Harimau: Komunikasi anda sangat cekap, tetapi apabila berbeza pendapat mudah menemui jalan buntu. Persetujui lebih awal cara membuat keputusan."
   ]
  },
  "DS": {
   "name": "Harimau + Koala",
   "code": "Pasangan Bertentangan DS",
   "one": "Anda tegas tetapi prihatin, dan boleh mencari keseimbangan antara matlamat dengan manusia.",
   "core": [
    "Anda ada dua sifat yang bertentangan arah: ketegasan dan tumpuan pada hasil daripada Harimau, serta kesabaran dan keharmonian daripada Koala. Kedua-duanya kuat dalam diri anda.",
    "Dalam teori DISC, kedua-dua kecenderungan ini berada di sisi yang bertentangan: satu mendorong ke hadapan, satu lagi tenang mengikut orang lain.",
    "Anda mungkin bertukar sisi mengikut keadaan: tegas dan menggerakkan di tempat kerja, tetapi santai dengan rakan atau keluarga.",
    "Anda juga mungkin sangat tegas tentang matlamat, sambil menjaga perasaan semua orang dalam cara mencapainya.",
    "Apabila kedua-dua sifat ini bekerjasama dengan baik, anda boleh membuat semuanya bergerak dan juga membuat orang mahu mengikut."
   ],
   "good": [
    "Mengimbangi matlamat dan manusia: Anda boleh menggerakkan sesuatu tanpa membuat orang berasa dikorbankan.",
    "Tegas tetapi tidak kasar: Anda boleh mempertahankan pendirian dan menjaga hubungan baik pada masa yang sama.",
    "Menyesuaikan diri dengan keadaan: Tegas apabila perlu, menerima apabila perlu.",
    "Dipercayai dan diikuti: Orang tahu anda ada arah, dan tahu anda akan menjaga mereka."
   ],
   "blind": [
    "Anda biasanya santai, tetapi apabila sampai had, anda menjadi tegas. Orang lain mungkin rasa anda tiba-tiba berubah.",
    "Kerana mahu menjaga kemajuan dan setiap orang, anda mungkin memikul terlalu banyak tanggungjawab.",
    "Anda berpegang teguh pada arah yang sudah diputuskan, jadi perubahan rancangan saat akhir terasa sukar.",
    "Anda cenderung memikul semuanya sendiri dan jarang memberitahu orang lain bahawa anda tertekan."
   ],
   "tension": [
    "Anda mahu bergerak ke hadapan, tetapi risau melukakan perasaan orang, jadi anda mungkin teragak-agak antara keduanya.",
    "Orang lain mungkin melihat anda \"kadang-kadang sangat keras, kadang-kadang sangat santai\" dan sukar meneka anda.",
    "Bertukar antara dua peranan terlalu lama boleh menambah stres."
   ],
   "comm": [
    "Anda bercakap terus terang atau lembut mengikut keadaan: jelas dan terus tentang matlamat dan keputusan, lebih perlahan dan prihatin apabila melibatkan perasaan orang.",
    "Anda biasanya sanggup mendengar semua orang dahulu, tetapi selalunya sudah ada arah dalam fikiran."
   ],
   "commTip": "Untuk memahami jenis Harimau + Koala, anda boleh bertanya terus: \"Kali ini awak lebih pentingkan hasilnya, atau perasaan semua orang?\" Mereka biasanya akan menjawab dengan jujur.",
   "stress": [
    "Ketika tertekan, anda mungkin berayun antara keras dan mengalah: sekejap mahu memutuskan semuanya sendiri, sekejap lagi mengikut sahaja semuanya.",
    "Anda juga mungkin kelihatan tenang di luar, tetapi semakin geram di dalam.",
    "Di sebalik reaksi ini selalunya ada keinginan untuk menjaga tugas dan juga setiap orang."
   ],
   "stressTip": "Kenal pasti dahulu apa yang paling penting kali ini, kemudian putuskan sama ada mahu bertegas atau mengikut. Anda juga boleh memberitahu orang di sekeliling sama ada anda mahu \"terus maju\" atau \"dengar semua orang dahulu\", supaya mereka tidak salah meneka.",
   "env": [
    "Peranan yang perlu menjaga hasil dan juga manusia",
    "Matlamat yang jelas, dengan pasukan stabil yang saling percaya",
    "Memimpin kumpulan yang sama untuk jangka panjang, bukan sentiasa bertukar pasukan"
   ],
   "jobs": "Ketua pasukan, penyelaras projek, pengurus kedai, jurulatih sukan, pengurusan penjagaan, pengurus operasi",
   "tips": [
    "Dengan jenis Merak: Mereka banyak idea dan bergerak pantas. Anda boleh membantu mengubah semangat mereka menjadi matlamat yang jelas.",
    "Dengan jenis Burung Hantu: Mereka mementingkan bukti. Sebelum mendesak keputusan, beri mereka maklumat dan masa berfikir.",
    "Dengan jenis Harimau atau Koala: Anda memahami kedua-duanya, jadi apabila mereka berselisih, anda boleh membantu setiap pihak menyatakan apa yang dipentingkan pihak lain."
   ],
   "note": [
    "Pasangan bertentangan bermaksud skor anda tinggi pada dua kecenderungan yang bertentangan arah.",
    "Jika ini tidak terasa seperti anda, lihat skor setiap haiwan dalam carta di atas dan fikirkan yang mana lebih dekat dengan diri anda setiap hari.",
    "Anda juga boleh menjawab semula ujian selepas beberapa lama."
   ]
  },
  "IC": {
   "name": "Merak + Burung Hantu",
   "code": "Pasangan Bertentangan IC",
   "one": "Anda bersemangat tetapi teliti, dan boleh menjadikan perkara rumit jelas dan menarik.",
   "core": [
    "Anda ada dua sifat yang bertentangan arah: semangat Merak yang terbuka, serta ketepatan dan ketelitian Burung Hantu. Kedua-duanya kuat dalam diri anda.",
    "Dalam teori DISC, kedua-dua kecenderungan ini berada di sisi yang bertentangan: satu terbuka dan memberi tumpuan kepada orang dan suasana, satu lagi pendiam dan memberi tumpuan kepada fakta dan ketepatan.",
    "Anda mungkin memukau di pentas, tetapi sangat teliti semasa membuat persediaan.",
    "Anda juga mungkin ceria dengan orang yang rapat, tetapi sangat cermat tentang butiran di tempat kerja.",
    "Apabila kedua-dua sifat ini bekerjasama dengan baik, anda boleh menghidupkan kandungan pakar, sehingga orang faham dan juga percaya."
   ],
   "good": [
    "Pandai meluahkan dan berkepakaran: Anda boleh menjadikan kandungan pakar mudah difahami dan menarik.",
    "Kreatif dan teliti: Idea anda segar, dan tetap tahan disemak.",
    "Serasi dengan pelbagai orang: Anda mesra dengan orang yang bersemangat dan boleh berbincang mendalam dengan orang yang cermat.",
    "Meyakinkan dengan bukti: Orang rasa anda menarik dan juga boleh dipercayai."
   ],
   "blind": [
    "Kerana mengharapkan banyak daripada diri sendiri, anda mungkin bersedia terlalu lama dan terlepas masa yang sesuai untuk berkongsi.",
    "Anda mementingkan pandangan orang dan juga ketepatan, jadi anda mungkin terlalu keras terhadap diri sendiri.",
    "Apabila teruja, anda banyak idea; apabila tenang semula, anda menolaknya satu demi satu, dan semuanya kekal di tempat yang sama.",
    "Cuba menjaga orang dan butiran sekali gus boleh menghabiskan tenaga dan memenatkan anda."
   ],
   "tension": [
    "Anda mahu meluahkan dengan bebas, tetapi risau ia belum sempurna.",
    "Anda serba salah antara \"kongsi sekarang\" dengan \"semak sekali lagi\".",
    "Orang lain mungkin sukar meneka gaya sebenar anda."
   ],
   "comm": [
    "Anda menerangkan sesuatu dengan hidup dan menarik, dan menyokongnya dengan bukti.",
    "Anda suka berkongsi, tetapi memastikan kandungannya betul dahulu. Apabila ditanya tentang butiran, anda biasanya boleh menjawab.",
    "Di tempat yang asing anda mungkin lebih pendiam, dan hanya menunjukkan sisi ceria selepas mesra."
   ],
   "commTip": "Apabila berbincang dengan jenis Merak + Burung Hantu, tawarkan idea dan juga maklumat, kerana mereka menghargai kedua-duanya. Apabila memberi maklum balas, mulakan dengan apa yang anda hargai, kemudian tunjukkan dengan khusus apa yang boleh diperbaiki.",
   "stress": [
    "Ketika tertekan, anda mungkin membuat persediaan berlebihan dan terus meminda.",
    "Emosi anda juga mungkin lebih turun naik: sekejap penuh tenaga, sekejap lagi rasa belum cukup baik.",
    "Di sebalik reaksi ini selalunya ada keinginan untuk mengagumkan dan juga betul."
   ],
   "stressTip": "Tentukan keadaan mana yang perlu sempurna dan mana yang cukup sekadar siap. Beri diri anda tarikh akhir: \"setakat ini, dan serahkan.\"",
   "env": [
    "Peranan yang menerangkan kandungan pakar kepada orang lain",
    "Ruang untuk kreativiti, serta tumpuan pada kualiti dan kepakaran",
    "Masa untuk bersedia dengan baik, serta peluang untuk membentang dan berkongsi"
   ],
   "jobs": "Jurulatih atau penceramah, perunding, pengurus produk, jualan teknikal, pencipta kandungan pendidikan, penyelidik pengguna",
   "tips": [
    "Dengan jenis Harimau: Mereka mementingkan kepantasan. Beri kesimpulan dan cadangan anda dahulu, tambah butiran apabila ditanya.",
    "Dengan jenis Koala: Mereka suka rentak yang tenang. Kongsi idea baharu satu demi satu dan beri mereka masa untuk menghadamnya.",
    "Dengan jenis Merak atau Burung Hantu: Anda memahami kedua-duanya, jadi anda boleh membantu yang bersemangat menambah bukti dan membantu yang teliti menerangkan idea dengan lebih jelas."
   ],
   "note": [
    "Pasangan bertentangan bermaksud skor anda tinggi pada dua kecenderungan yang bertentangan arah.",
    "Jika ini tidak terasa seperti anda, lihat skor setiap haiwan dalam carta di atas dan fikirkan yang mana lebih dekat dengan diri anda setiap hari.",
    "Anda juga boleh menjawab semula ujian selepas beberapa lama."
   ]
  },
  "CH": {
   "name": "Sesumpah",
   "code": "Seimbang",
   "one": "Anda boleh bertukar gaya mengikut keadaan, dan menemui cara yang sesuai di mana sahaja anda berada.",
   "core": [
    "Skor empat kecenderungan anda sangat hampir, tiada satu pun yang menonjol.",
    "Ini mungkin bermaksud anda boleh menyesuaikan diri dengan keadaan dan orang: tegas apabila keputusan diperlukan, bersemangat apabila suasana perlu diceriakan, sabar apabila orang lain perlukan sokongan, dan teliti apabila ketepatan diperlukan.",
    "Mungkin sukar menggambarkan anda dengan satu perkataan: rakan sekerja melihat anda teratur, rakan rasa anda mudah dibawa berbual, dan keluarga menganggap anda boleh diharap.",
    "Tiada satu label bukan bermakna anda tiada personaliti. Anda cuma cenderung melihat keadaan dahulu, kemudian memilih cara yang paling sesuai."
   ],
   "good": [
    "Mudah menyesuaikan diri: Anda boleh mencari cara yang sesuai dalam pelbagai persekitaran.",
    "Memahami orang yang berbeza: Anda mudah melihat dari sudut pandangan orang lain.",
    "Jambatan semula jadi: Anda boleh membantu orang yang berlainan gaya berkomunikasi dan mencari jalan tengah.",
    "Tenang berdepan perubahan: Apabila keadaan berubah, anda boleh beralih kepada cara lain dan terus melangkah."
   ],
   "blind": [
    "Orang lain mungkin sukar melihat gaya teras anda dan rasa belum benar-benar mengenali anda.",
    "Kadang-kadang anda sendiri tidak pasti cara mana yang sebenarnya anda suka.",
    "Sentiasa menyesuaikan diri dengan persekitaran lama-kelamaan boleh memenatkan.",
    "Kerana semua cara nampak boleh diterima, anda mungkin lebih sukar membuat keputusan apabila perlu mengambil pendirian yang jelas."
   ],
   "comm": [
    "Anda menyesuaikan cara bercakap dengan orang: terus kepada perkara utama dengan orang yang berterus terang, berbual santai dengan orang yang bersemangat, memperlahankan rentak dengan orang yang perlukan masa, dan membincangkan maklumat dengan orang yang mementingkan bukti.",
    "Anda boleh berkomunikasi dengan kebanyakan orang dan sering menjadi tempat orang meminta nasihat."
   ],
   "commTip": "Untuk mengetahui apa yang sebenarnya difikirkan Sesumpah, tanya terus: \"Kalau ikut awak, awak mahu buat macam mana?\" Jangan hanya menilai daripada cara mereka mengikut orang lain.",
   "stress": [
    "Ketika tertekan, anda mungkin tidak pasti cara bertindak balas dan berulang-alik antara beberapa cara.",
    "Anda juga mungkin terlalu mengikut jangkaan orang lain dan melupakan keperluan sendiri.",
    "Di sebalik reaksi ini selalunya ada kebiasaan memikirkan semua orang."
   ],
   "stressTip": "Sekali-sekala, tanya diri sendiri: \"Kalau tidak perlu menyesuaikan diri dengan sesiapa, cara apakah yang paling selesa bagi saya?\"",
   "env": [
    "Persekitaran yang memerlukan kerjasama merentas pasukan dan pelbagai peranan",
    "Kerja yang pelbagai, bertemu orang dan tugas yang berbeza",
    "Situasi yang memerlukan seseorang mencari persetujuan antara pelbagai pendapat"
   ],
   "jobs": "Penyelaras projek, penghubung antara pasukan, perunding, ahli pasukan syarikat pemula, pengurusan operasi, penyelaras acara",
   "tips": [
    "Dengan jenis Harimau: Nyatakan pendirian anda secara terus, dan mereka akan lebih menghormati anda.",
    "Dengan jenis Merak: Anda boleh mengimbangi semangat mereka, dan juga membawa perbualan kembali kepada perkara utama apabila perlu.",
    "Dengan jenis Koala: Fleksibiliti anda membuat mereka tenang. Apabila ada perubahan, beri mereka sedikit lebih masa untuk bersedia.",
    "Dengan jenis Burung Hantu: Mereka menghargai konsistensi. Cuba jangan terlalu kerap mengubah piawaian dan cara yang sudah ditetapkan."
   ],
   "note": [
    "Skor yang hampir sama pada keempat-empatnya mungkin bermaksud anda memang sangat fleksibel.",
    "Mungkin juga kerana anda sedang melalui perubahan dalam hidup atau kerja, atau kerana membayangkan situasi yang berbeza semasa menjawab (contohnya memikirkan kerja untuk sesetengah soalan dan rumah untuk yang lain).",
    "Anda boleh melihat haiwan mana yang sedikit lebih tinggi dalam carta di atas, atau menjawab semula ujian kemudian sambil membayangkan situasi yang sama dari awal hingga akhir."
   ]
  }
 },
 "SUB": {
  "DI": "Ketegasan anda disertai semangat. Apabila menggerakkan sesuatu, anda menggunakan pujukan dan dorongan, bukan hanya arahan.",
  "DS": "Ketegasan anda disertai kesabaran. Anda mementingkan hasil, tetapi juga memikirkan perasaan pasukan dan sanggup menunggu supaya semua orang maju bersama.",
  "DC": "Ketegasan anda disertai ketelitian. Anda cepat membuat keputusan, tetapi mendapatkan maklumat penting dahulu, supaya pantas dan juga betul.",
  "ID": "Semangat anda disertai daya penggerak. Anda bukan sahaja memberi inspirasi, malah memimpin untuk menjadikannya kenyataan.",
  "IS": "Semangat anda disertai kelembutan. Selain menceriakan suasana, anda juga mengambil berat sama ada semua orang berasa selesa.",
  "IC": "Semangat anda disertai perhatian kepada butiran. Apabila berkongsi idea, ada isi yang nyata di sebaliknya, jadi orang rasa anda menarik dan juga boleh dipercayai.",
  "SD": "Ketenangan anda disertai keteguhan. Anda biasanya santai, tetapi berpegang pada prinsip dalam perkara yang penting.",
  "SI": "Ketenangan anda disertai kemesraan. Anda boleh diharap dan mudah bergaul.",
  "SC": "Ketenangan anda disertai ketelitian. Anda bekerja secara praktikal dan berhati-hati, dan tugas yang diberi jarang bermasalah.",
  "CD": "Ketelitian anda disertai ketegasan. Selepas analisis selesai, anda mengubahnya menjadi tindakan, tidak berhenti pada idea.",
  "CI": "Ketelitian anda disertai kepandaian bercakap. Anda boleh menerangkan analisis yang rumit dengan jelas dan mudah.",
  "CS": "Ketelitian anda disertai kesabaran. Anda sanggup mengambil masa untuk melakukan sesuatu dengan baik, dan juga memikirkan perasaan rakan sekerja."
 }
};
