package app.speakopat.english;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/** Telefonun kendi okuma sesi. www/mobile-tts.js bunu tarayıcıdaki speechSynthesis gibi sunar. */
@CapacitorPlugin(name = "SpkTts")
public class SpkTtsPlugin extends Plugin {
    private TextToSpeech tts;
    private int state = 0; // 0 hazırlanıyor, 1 hazır, -1 yok
    private final List<Runnable> waiting = new ArrayList<>();

    @Override public void load() {
        tts = new TextToSpeech(getContext(), status -> {
            List<Runnable> run;
            synchronized (waiting) {
                state = status == TextToSpeech.SUCCESS ? 1 : -1;
                run = new ArrayList<>(waiting);
                waiting.clear();
            }
            for (Runnable r : run) r.run();
        });
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { event("start", id); }
            @Override public void onDone(String id) { event("end", id); }
            @Override public void onError(String id) { event("error", id); }
            @Override public void onError(String id, int code) { event("error", id); }
        });
    }
    private void event(String type, String id) {
        JSObject out = new JSObject();
        out.put("type", type);
        out.put("id", id);
        notifyListeners("tts", out);
    }
    private void whenReady(Runnable r) {
        synchronized (waiting) {
            if (state == 0) { waiting.add(r); return; }
        }
        r.run();
    }
    @PluginMethod public void voices(PluginCall call) {
        whenReady(() -> {
            JSArray list = new JSArray();
            Set<Voice> all = null;
            try { if (state == 1) all = tts.getVoices(); } catch (RuntimeException ignored) { }
            if (all != null) for (Voice v : all) {
                if (v == null || v.getLocale() == null) continue;
                String language = v.getLocale().getLanguage();
                if (!language.equals("en") && !language.equals("tr") && !language.equals("it")) continue;
                if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                JSObject o = new JSObject();
                o.put("name", v.getName());
                o.put("lang", v.getLocale().toLanguageTag());
                o.put("network", v.isNetworkConnectionRequired());
                list.put(o);
            }
            JSObject out = new JSObject();
            out.put("voices", list);
            call.resolve(out);
        });
    }
    @PluginMethod public void speak(PluginCall call) {
        whenReady(() -> {
            if (state != 1) { call.reject("Okuma sesi yok."); return; }
            String id = call.getString("id", "s"), wanted = call.getString("voice", "");
            Voice voice = null;
            try {
                if (!wanted.isEmpty()) for (Voice v : tts.getVoices()) if (wanted.equals(v.getName())) { voice = v; break; }
            } catch (RuntimeException ignored) { }
            if (voice != null) tts.setVoice(voice);
            else if (tts.setLanguage(Locale.forLanguageTag(call.getString("lang", "en-GB"))) < TextToSpeech.LANG_AVAILABLE) { call.reject("Bu dil telefonda yok."); return; }
            tts.setSpeechRate(clamp(call.getFloat("rate", 1f)));
            tts.setPitch(clamp(call.getFloat("pitch", 1f)));
            Bundle params = new Bundle();
            params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, Math.max(0f, Math.min(1f, call.getFloat("volume", 1f))));
            if (tts.speak(call.getString("text", ""), TextToSpeech.QUEUE_FLUSH, params, id) == TextToSpeech.SUCCESS) call.resolve();
            else call.reject("Okunamadı.");
        });
    }
    private static float clamp(float v) { return Math.max(0.3f, Math.min(2.5f, v)); }
    @PluginMethod public void stop(PluginCall call) {
        if (state == 1) tts.stop();
        call.resolve();
    }
    @Override protected void handleOnDestroy() {
        if (tts != null) { tts.stop(); tts.shutdown(); }
    }
}
