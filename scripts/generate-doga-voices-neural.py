# -*- coding: utf-8 -*-
"""10.5 Games karakter sesleri: doğal nöral sesler (edge-tts, internet ister). Replikler generate-doga-voices.py içindeki CHARS'tan okunur.
Tek erkek örneğini tizleştirmek yerine her karaktere cinsiyetine/yaşına uygun GERÇEK bir ses atanır; perde yalnızca hafifçe oynatılır.
Kullanım: python generate-doga-voices-neural.py <çıktı klasörü> [--only 0,2] """
import ast, asyncio, subprocess, sys, tempfile
from pathlib import Path
import edge_tts
src = (Path(__file__).parent/'generate-doga-voices.py').read_text(encoding='utf8')
CHARS = next(ast.literal_eval(n.value) for n in ast.parse(src).body if isinstance(n, ast.Assign) and n.targets[0].id == 'CHARS')
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
only = {int(x) for x in sys.argv[sys.argv.index('--only')+1].split(',')} if '--only' in sys.argv else None
EN = {'genc_erkek': ['en-US-AndrewNeural','en-US-BrianNeural','en-GB-ThomasNeural','en-US-GuyNeural','en-US-RogerNeural','en-IE-ConnorNeural'],
      'erkek': ['en-US-ChristopherNeural','en-GB-RyanNeural','en-US-EricNeural','en-US-SteffanNeural','en-AU-WilliamMultilingualNeural','en-US-GuyNeural','en-GB-ThomasNeural'],
      'genc_kiz': ['en-US-AvaNeural','en-US-EmmaNeural','en-GB-MaisieNeural','en-US-AnaNeural','en-GB-LibbyNeural','en-US-JennyNeural'],
      'kadin': ['en-GB-SoniaNeural','en-US-AriaNeural','en-US-MichelleNeural','en-IE-EmilyNeural']}
KIZ, OZEL = {'genc_kiz','kadin'}, {'robo':'erkek','marti':'genc_erkek','pati':'genc_kiz'}
YAVAS = {'32_tr_k','21_tr_s','30_tr_k','33_tr_k','9_tr_k','16_tr_k','16_en_k','20_tr_k'} # çok kısa ya da yutulan replikler: tane tane
TABAN = {'genc_erkek': 20, 'erkek': -6, 'genc_kiz': 22, 'kadin': -4} # Hz
def plan():
    say = {}
    for c in CHARS:
        i, cid, g = c[:3]; g = OZEL.get(cid, g); n = say.get(g, 0); say[g] = n + 1
        perde = TABAN[g] + [0, 9, -8, 15, -13, 5, -4][n % 7]; hiz = [4, -3, 8, 0, 11, -6][n % 6]
        tr = 'tr-TR-EmelNeural' if g in KIZ else 'tr-TR-AhmetNeural'
        for dil, tur, metin in (('tr','s',c[8]), ('en','s',c[9]), ('tr','k',c[10]), ('en','k',c[11])):
            enp = [0, 5, -4][n // len(EN[g]) % 3]
            yield i, cid, f'{i}_{dil}_{tur}', metin, tr if dil == 'tr' else EN[g][n % len(EN[g])], perde if dil == 'tr' else enp, -14 if f'{i}_{dil}_{tur}' in YAVAS else hiz
def isle(mp3, m4a, robot):
    # baş/son sessizliğini kırp, tek geçiş yerine ölçülü seviye; aşırı sıkıştırma yok
    af = 'silenceremove=start_periods=1:start_silence=0.03:start_threshold=-48dB,areverse,silenceremove=start_periods=1:start_silence=0.12:start_threshold=-48dB,areverse,highpass=f=70,'
    if robot: af += 'highpass=f=180,lowpass=f=5200,flanger=delay=2:depth=1.5:speed=6,'
    olc = subprocess.run(['ffmpeg','-hide_banner','-i',mp3,'-af',af+'volumedetect','-f','null','-'],capture_output=True,text=True,errors='ignore').stderr
    v = {k: float(olc.split(k+': ')[1].split(' dB')[0]) for k in ('mean_volume','max_volume')}
    kazanc = min(-18 - v['mean_volume'], -1.5 - v['max_volume'] + 3)
    subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i',mp3,'-af',af+f'volume={kazanc:.1f}dB,alimiter=limit=0.84:level=false,afade=t=in:d=0.008','-c:a','aac','-b:a','64k','-ar','24000','-ac','1','-movflags','+faststart',str(m4a)],check=True)
async def main():
    sem, hata = asyncio.Semaphore(4), []
    async def bir(i, cid, ad, metin, ses, perde, hiz, tmp):
        async with sem:
            for d in range(4):
                try:
                    p = f'{tmp}/{ad}.mp3'; await edge_tts.Communicate(metin, ses, rate=f'{hiz:+d}%', pitch=f'{perde:+d}Hz').save(p)
                    await asyncio.to_thread(isle, p, out/f'{ad}.m4a', cid == 'robo'); return
                except Exception as e: son = e; await asyncio.sleep(1.5*(d+1))
            hata.append((ad, ses, str(son)[:160]))
    with tempfile.TemporaryDirectory() as tmp:
        L = [x for x in plan() if (only is None or x[0] in only) and not (out/f'{x[2]}.m4a').exists()]
        await asyncio.gather(*(bir(*x, tmp) for x in L)); print('istenen', len(L), 'hata', len(hata), hata[:8])
asyncio.run(main())
