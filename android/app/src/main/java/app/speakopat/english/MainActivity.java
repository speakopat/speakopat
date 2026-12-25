package app.speakopat.english;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.Plugin;
public class MainActivity extends BridgeActivity {
    @Override public void onCreate(Bundle savedInstanceState) {
        registerPlugin(NearbyBattlePlugin.class);
        registerPlugin(SpkTtsPlugin.class);
        try { registerPlugin(Class.forName("app.speakopat.english.MonetizationPlugin").asSubclass(Plugin.class)); }
        catch (ClassNotFoundException ignored) { }
        super.onCreate(savedInstanceState);
    }
}