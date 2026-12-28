# -*- coding: utf-8 -*-
"""
10.5 Games 65 karakter ses üreticisi (Chatterbox Multilingual V3 - D:\SpeakopatSes).
Her karakterin kendine özgü ses profili vardır (kadın, erkek, genç kız öğrenci, genç erkek öğrenci, özel).
Türkçe (tr) ve İngilizce (en) replikleri ayrı ayrı üretir ve www/doga-ses/<idx>_<tr|en>_<s|k>.m4a olarak kaydeder.
Kaldığı yerden devam edebilir (var olan >1KB .m4a dosyalarını atlar).

Kullanım:
  D:\SpeakopatSes\ortam\Scripts\python.exe scripts\generate-doga-voices.py
  D:\SpeakopatSes\ortam\Scripts\python.exe scripts\generate-doga-voices.py --only 0,2,3,52
"""
import argparse, os, subprocess, sys, time
from pathlib import Path

sys.path.insert(0, 'D:/SpeakopatSes/betik')

OUT_DIR = Path('C:/Users/karab/.gemini/antigravity/scratch/speakopat-deploy/www/doga-ses')
REF_DIR = Path('D:/SpeakopatSes/ornek/refs')
BASE_WAV = Path('D:/SpeakopatSes/ornek/0-ornek.wav')
TMP_WAV = Path('D:/SpeakopatSes/gecici/tmp_line.wav')

# (idx, id, grup, semitone, formant_w, exag, cfg, seed, tr_sec, en_sec, tr_kazan, en_kazan)
# grup: 'erkek', 'kadin', 'genc_erkek', 'genc_kiz', 'ozel'
CHARS = [
    (0,  "emircan",   "genc_erkek",  2.4, 0.45, 0.58, 0.50, 101, "Hazırım!", "Ready!", "İşte bu!", "That is how it is done!"),
    (1,  "formali",   "genc_erkek",  2.0, 0.42, 0.55, 0.50, 102, "Forma üstümde!", "Shirt on, let's go!", "Takım kazandı!", "Team win!"),
    (2,  "kiz",       "genc_kiz",    6.6, 0.48, 0.58, 0.50, 103, "Sıra bende!", "My turn!", "Çok kolaydı!", "Too easy!"),
    (3,  "ahmet",     "erkek",      -2.8, 0.46, 0.48, 0.55, 104, "Koridorda koşmak yok!", "No running in the hall!", "Ders bitti!", "Class dismissed!"),
    (4,  "ozan",      "erkek",      -0.6, 0.44, 0.55, 0.52, 105, "Kitapları açın!", "Open your books!", "Harika, on birinci sınıf!", "Excellence, grade eleven!"),
    (5,  "poyraz",    "erkek",      -3.3, 0.48, 0.60, 0.50, 106, "Demir alın!", "Anchors up!", "Liman bizim!", "The harbour is ours!"),
    (6,  "robo",      "ozel",        0.2, 0.35, 0.30, 0.60, 107, "Sistem hazır.", "System ready.", "Görev tamam.", "Mission complete."),
    (7,  "marti",     "ozel",        4.0, 0.50, 0.68, 0.48, 108, "Gökyüzü benim!", "The sky is mine!", "Kanatlar kazandı!", "Wings win!"),
    (8,  "simit",     "erkek",      -1.8, 0.45, 0.62, 0.50, 109, "Taze simit!", "Fresh simit!", "Afiyet olsun!", "Enjoy your meal!"),
    (9,  "baran",     "genc_erkek",  2.8, 0.46, 0.60, 0.48, 110, "Sarı lacivert geldi!", "Yellow and navy, let's go!", "Gol gibi maç!", "What a match!"),
    (10, "utkan",     "genc_erkek",  1.8, 0.44, 0.56, 0.50, 111, "Potaya bak!", "Watch the hoop!", "Üçlük!", "Three points!"),
    (11, "elis",      "genc_kiz",    6.2, 0.46, 0.52, 0.52, 112, "Planım hazır!", "I have a plan!", "Plan tuttu!", "The plan worked!"),
    (12, "ferda",     "genc_kiz",    7.0, 0.50, 0.60, 0.50, 113, "Yıldızlar benimle!", "The stars are with me!", "Parladık!", "We shine!"),
    (13, "yavuz",     "genc_erkek",  2.2, 0.45, 0.60, 0.50, 114, "Smaç geliyor!", "Here comes the smash!", "Yere indi!", "Down it goes!"),
    (14, "dafne",     "genc_kiz",    6.4, 0.47, 0.55, 0.52, 115, "Deney başlasın!", "Let the experiment begin!", "Formül doğru!", "The formula works!"),
    (15, "akay",      "erkek",      -2.2, 0.45, 0.52, 0.55, 116, "Büyük düşün!", "Think big!", "Transfer tamam!", "The deal is done!"),
    (16, "escobar",   "erkek",      -1.0, 0.43, 0.65, 0.48, 117, "Hola! Ders başlıyor!", "Hola! Class begins!", "Olé!", "Olé!"),
    (17, "duran",     "erkek",      -2.4, 0.47, 0.52, 0.54, 118, "Bandırma için!", "For Bandırma!", "Kurdeleyi kesiyoruz!", "Time to cut the ribbon!"),
    (18, "angus",     "erkek",      -3.0, 0.49, 0.64, 0.48, 119, "Eldivenler hazır!", "Gloves on!", "Nakavt!", "Knockout!"),
    (19, "boran",     "erkek",      -4.2, 0.52, 0.50, 0.55, 120, "Bal nerede?", "Where is the honey?", "Kış uykusu zamanı.", "Time to hibernate."),
    (20, "pati",      "ozel",        7.4, 0.52, 0.66, 0.48, 121, "Miyav! Beni gördün mü?", "Meow! Did you see me?", "Dokuz canım var!", "I have nine lives!"),
    (21, "ritim",     "erkek",       0.6, 0.42, 0.65, 0.48, 122, "Sesi aç!", "Turn it up!", "Bu parça bizim!", "This track is ours!"),
    (22, "ada",       "genc_kiz",    6.8, 0.48, 0.58, 0.50, 123, "Kalkışa hazır!", "Ready for lift-off!", "Yörüngedeyiz!", "We are in orbit!"),
    (23, "redder",    "erkek",       0.9, 0.44, 0.68, 0.46, 124, "Yayındayız! Kaçacak yer yok!", "We are live! Nowhere to hide!", "Klipleyin bunu!", "Clip that!"),
    (24, "osman",     "erkek",      -1.4, 0.45, 0.48, 0.56, 125, "Optik formlar hazır mı?", "Are your answer sheets ready?", "Beş yüz tam puan!", "Five hundred, full marks!"),
    (25, "elisv",     "genc_kiz",    6.5, 0.47, 0.62, 0.48, 126, "Servis benden!", "My serve!", "Set, maç, Elis!", "Set, match, Elis!"),
    (26, "ecem",      "genc_kiz",    7.2, 0.49, 0.60, 0.50, 127, "Dinle, aynısını yapayım!", "Listen, I can copy that!", "Kopyası aslını geçti!", "The copy beat the original!"),
    (27, "mira",      "genc_kiz",    6.0, 0.46, 0.58, 0.50, 128, "Depo dolu, yola çıkıyoruz!", "Full tank, off we go!", "İstasyonun onuru kurtuldu!", "The station's honour is safe!"),
    (28, "tekin",     "genc_erkek",  2.6, 0.45, 0.50, 0.54, 129, "Açıyı ölçtüm!", "I have measured the angle!", "Doksan derece doğru!", "Ninety degrees of right!"),
    (29, "ugur",      "genc_erkek",  3.0, 0.46, 0.58, 0.50, 130, "İpi gevşet, başlıyoruz!", "Let the string go!", "Hep geri gelirim!", "I always come back!"),
    (30, "ayaz",      "genc_erkek",  1.6, 0.43, 0.58, 0.50, 131, "Siyah beyaz geldi!", "Black and white is here!", "Kartal gibi!", "Like an eagle!"),
    (31, "kaya",      "genc_erkek",  2.1, 0.44, 0.52, 0.54, 132, "Yükleniyor!", "Loading!", "Yüzde yüz!", "One hundred percent!"),
    (32, "alinc",     "genc_erkek",  3.2, 0.47, 0.55, 0.52, 133, "Soruyu okudum bile!", "I have already read the question!", "Tam net!", "Full marks!"),
    (33, "efsa",      "genc_kiz",    5.9, 0.45, 0.62, 0.48, 134, "Gardını al!", "Guard up!", "Raunt benim!", "This round is mine!"),
    (34, "simay",     "genc_kiz",    7.5, 0.50, 0.65, 0.48, 135, "Kamera kayıtta!", "Camera rolling!", "Bu vlog efsane oldu!", "What a vlog!"),
    (35, "bahri",     "erkek",      -3.5, 0.48, 0.50, 0.55, 136, "Feneri yaktım!", "The lamp is lit!", "Yolunuz aydınlık olsun!", "May your way be bright!"),
    (36, "zeytin",    "kadin",       3.8, 0.44, 0.54, 0.54, 137, "Gel evladım, gel!", "Come here, my dear!", "Afiyetle büyüyün!", "Grow up strong!"),
    (37, "kamil",     "erkek",      -2.6, 0.46, 0.56, 0.52, 138, "Su tam kıvamında!", "The water is just right!", "Sıhhatler olsun!", "Enjoy your bath!"),
    (38, "derya",     "kadin",       5.0, 0.46, 0.58, 0.50, 139, "Nefesini tut!", "Hold your breath!", "Deniz bizimle!", "The sea is with us!"),
    (39, "drpoyraz",  "erkek",      -3.1, 0.47, 0.64, 0.48, 140, "Rüzgâr bana itaat eder!", "The wind obeys me!", "Kuzey kazandı!", "The north has won!"),
    (40, "lodos",     "erkek",      -1.6, 0.45, 0.58, 0.50, 141, "Pusula döndü!", "The compass has turned!", "Hava ısındı!", "It is getting warm!"),
    (41, "esnek",     "erkek",       0.3, 0.43, 0.60, 0.50, 142, "Biraz uzayayım!", "Let me stretch a little!", "Kopmadım!", "I did not snap!"),
    (42, "kapidag",   "erkek",      -3.8, 0.50, 0.62, 0.50, 143, "Kapıdağ gürlüyor!", "Kapıdağ is rumbling!", "Sürü güvende!", "The flock is safe!"),
    (43, "kaptanb",   "erkek",      -2.0, 0.46, 0.60, 0.50, 144, "Bandırma için, omuz omuza!", "For Bandırma, side by side!", "Liman güvende!", "The harbour is safe!"),
    (44, "borman",    "erkek",      -3.4, 0.49, 0.58, 0.52, 145, "Zırh hazır, lamba açık!", "Armour ready, lamp on!", "Yerin altından zirveye!", "From underground to the top!"),
    (45, "potur",     "erkek",      -0.3, 0.44, 0.62, 0.50, 146, "Asam nerede?", "Where is my wand?", "Hamur kabardı!", "The dough has risen!"),
    (46, "bordo",     "erkek",      -2.9, 0.48, 0.64, 0.48, 147, "Toplar hazır!", "Cannons ready!", "Ufuk bizim!", "The horizon is ours!"),
    (47, "ladybordo", "kadin",       4.6, 0.46, 0.54, 0.54, 148, "Gece bana emanet!", "The night is in my care!", "Zarafet kazandı!", "Grace wins!"),
    (48, "ayda",      "genc_kiz",    5.7, 0.45, 0.42, 0.56, 149, "Sessizim ama hazırım.", "Quiet, but ready.", "Konuşmaya gerek yok.", "No need to say a word."),
    (49, "firat",     "erkek",      -0.9, 0.44, 0.58, 0.50, 150, "Akort tamam, başlıyoruz!", "All tuned up, let's play!", "Bis isteyen var mı?", "Anyone for an encore?"),
    (50, "burak",     "erkek",      -1.2, 0.45, 0.56, 0.52, 151, "Erdek'e hoş geldiniz!", "Welcome to Erdek!", "Çaylar benden!", "Tea is on me!"),
    (51, "rifki",     "genc_erkek",  2.9, 0.46, 0.58, 0.50, 152, "Zemin parladı, dikkat et!", "Shiny floor, watch your step!", "Yüzümü gördüm, tertemiz!", "I can see my face in it!"),
    (52, "arzu",      "kadin",       5.3, 0.47, 0.56, 0.52, 153, "Dile benden ne dilersen!", "Make a wish!", "Dilek kabul oldu!", "Your wish came true!"),
    (53, "niyazi",    "genc_erkek",  1.9, 0.44, 0.54, 0.52, 154, "Dilekçem hazır!", "My petition is ready!", "Onaylandı!", "Approved!"),
    (54, "nergis",    "kadin",       5.6, 0.48, 0.52, 0.54, 155, "Çiçeklere basmayın!", "Mind the flowers!", "Bahçe yine açtı!", "The garden is in bloom!"),
    (55, "sarp",      "genc_erkek",  3.4, 0.47, 0.62, 0.48, 156, "Beni bulamazsın!", "You can't find me!", "Sobe!", "Found you!"),
    (56, "kenan",     "erkek",      -1.9, 0.46, 0.62, 0.50, 157, "Bugün final günü!", "Today is final day!", "Kupa bizim!", "The trophy is ours!"),
    (57, "filiz",     "genc_kiz",    6.9, 0.48, 0.62, 0.48, 158, "Yerlerinize, hazır!", "On your marks, set!", "Altın madalya!", "Gold medal!"),
    (58, "tevfik",    "erkek",      -2.3, 0.46, 0.48, 0.56, 159, "Önce tedbir!", "Safety first!", "Sıfır kaza!", "Zero accidents!"),
    (59, "yigit",     "genc_erkek",  2.5, 0.45, 0.58, 0.50, 160, "Yedeğim var!", "I brought a spare!", "B planı tuttu!", "Plan B worked!"),
    (60, "cay",       "erkek",      -1.5, 0.45, 0.48, 0.56, 161, "Çay içer misiniz?", "A cup of tea?", "Tam saatinde, saat beş!", "Right on time, five o'clock!"),
    (61, "yagmur",    "genc_kiz",    7.1, 0.49, 0.60, 0.50, 162, "Yağmur mu? Bayılırım!", "Rain? I love it!", "Güneş açtı!", "The sun is out!"),
    (62, "bircan",    "erkek",      -0.4, 0.44, 0.60, 0.50, 163, "Yoklama: Bircan? Burada!", "Roll call: Bircan? Here!", "Okulca kazandık!", "The whole school won!"),
    (63, "besir",     "erkek",       0.1, 0.44, 0.45, 0.56, 164, "Bunu bana sen öğrettin.", "You taught me this one.", "Çırak ustayı geçti.", "The apprentice wins today."),
    (64, "seymen",    "erkek",       0.5, 0.45, 0.56, 0.52, 165, "Son vapura yetiştim!", "I caught the last ferry!", "Bu kartpostalı abime yollayacağım!", "This one goes on a postcard!"),
]

def encode_m4a(wav_path: Path, out_path: Path, is_robot: bool = False):
    af = "silenceremove=start_periods=1:start_silence=0.04:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_silence=0.06:start_threshold=-42dB,areverse,loudnorm=I=-16:TP=-1.5:LRA=11"
    if is_robot:
        af = "highpass=f=220,lowpass=f=3600,flanger=delay=2:depth=1.5:speed=6," + af
    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(wav_path),
        "-af", af,
        "-c:a", "aac", "-b:a", "48k", "-ar", "24000", "-ac", "1",
        str(out_path)
    ]
    subprocess.run(cmd, check=True)

def build_ref(base_w, sr, semitone, fw, out_ref: Path):
    import librosa, soundfile as sf
    if out_ref.exists() and out_ref.stat().st_size > 10000:
        return
    if abs(semitone) < 0.05:
        sf.write(str(out_ref), base_w, sr)
        return
    r = librosa.resample(base_w, orig_sr=sr, target_sr=int(sr / (2 ** (semitone * fw / 12.0))))
    r = librosa.effects.time_stretch(r, rate=len(r) / len(base_w))
    r = librosa.effects.pitch_shift(r, sr=sr, n_steps=semitone * (1.0 - fw))
    sf.write(str(out_ref), r, sr)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", help="Comma-separated character indices, e.g. 0,2,3,52")
    ap.add_argument("--limit", type=int, default=0, help="Max characters to process")
    args = ap.parse_args()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    REF_DIR.mkdir(parents=True, exist_ok=True)

    selected = CHARS
    if args.only:
        want = {int(x.strip()) for x in args.only.split(",") if x.strip()}
        selected = [c for c in CHARS if c[0] in want]
    if args.limit > 0:
        selected = selected[:args.limit]

    # Filter out characters whose 4 m4a files are all already generated
    todo = []
    for c in selected:
        idx = c[0]
        files = [OUT_DIR / f"{idx}_{lang}_{kind}.m4a" for lang in ("tr", "en") for kind in ("s", "k")]
        if any(not f.exists() or f.stat().st_size < 1000 for f in files):
            todo.append(c)

    if not todo:
        print("Tüm seçili karakter sesleri zaten üretilmiş.")
        return

    print(f"Üretilecek karakter sayısı: {len(todo)} ({len(todo)*4} satıra kadar)", flush=True)
    from yukle import yukle, uret
    import soundfile as sf

    m = yukle()
    base_w, base_sr = sf.read(str(BASE_WAV))
    if base_w.ndim > 1:
        base_w = base_w.mean(axis=1)

    t0 = time.time()
    done_lines = 0
    for c in todo:
        idx, cid, grup, semi, fw, exag, cfg, seed, tr_s, en_s, tr_k, en_k = c
        ref_wav = REF_DIR / f"{idx:02d}_{cid}.wav"
        build_ref(base_w, base_sr, semi, fw, ref_wav)
        m.prepare_conditionals(str(ref_wav), exaggeration=exag)
        print(f"\n[{idx:02d}] {cid} ({grup}, semi={semi:+.1f})", flush=True)

        jobs = [
            ("tr", "s", tr_s, seed),
            ("en", "s", en_s, seed + 1000),
            ("tr", "k", tr_k, seed + 2000),
            ("en", "k", en_k, seed + 3000),
        ]
        for lang, kind, text, sd in jobs:
            out_m4a = OUT_DIR / f"{idx}_{lang}_{kind}.m4a"
            if out_m4a.exists() and out_m4a.stat().st_size >= 1000:
                continue
            max_sec = max(3.4, len(text) * 0.13)
            best_w = None
            for attempt in range(5):
                try:
                    w = uret(m, text, lang, str(TMP_WAV), exaggeration=exag, cfg_weight=cfg, temperature=max(0.45, 0.72 - attempt * 0.08), tohum=sd + attempt * 31)
                except Exception as ex:
                    print(f"   ! üretim hatası ({ex}), farklı tohumla tekrar deneniyor...", flush=True)
                    continue
                dur = len(w) / m.sr
                if best_w is None or len(w) < len(best_w):
                    best_w = w
                if dur <= max_sec:
                    break
                print(f"   ! uzun kuyruk ({dur:.1f}s > {max_sec:.1f}s), tekrar deneniyor...", flush=True)
            if best_w is None:
                print(f"   ! ATLANDI: {out_m4a.name}", flush=True)
                continue
            sf.write(str(TMP_WAV), best_w, m.sr)
            encode_m4a(TMP_WAV, out_m4a, is_robot=(cid == "robo"))
            done_lines += 1
            print(f"   -> {out_m4a.name} ({out_m4a.stat().st_size // 1024} KB)", flush=True)

    print(f"\nTamamlandı: {done_lines} yeni ses dosyası, toplam {(time.time()-t0)/60:.1f} dk.", flush=True)

if __name__ == "__main__":
    main()
