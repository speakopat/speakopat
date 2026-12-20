package app.speakopat.english;

import android.Manifest;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import com.google.android.gms.nearby.Nearby;
import com.google.android.gms.nearby.connection.*;
import com.google.android.gms.tasks.Tasks;
import java.nio.charset.StandardCharsets;

@CapacitorPlugin(name = "NearbyBattle", permissions = {
    @Permission(alias="bluetooth", strings={Manifest.permission.BLUETOOTH_ADVERTISE,Manifest.permission.BLUETOOTH_CONNECT,Manifest.permission.BLUETOOTH_SCAN}),
    @Permission(alias="wifi", strings={"android.permission.NEARBY_WIFI_DEVICES"}),
    @Permission(alias="location", strings={Manifest.permission.ACCESS_COARSE_LOCATION,Manifest.permission.ACCESS_FINE_LOCATION})
})
public class NearbyBattlePlugin extends Plugin {
    private static final String SERVICE = "app.speakopat.english.BATTLE_SCHOOL";
    private String endpointName = "Speakopat";
    private ConnectionsClient client() { return Nearby.getConnectionsClient(getContext()); }
    private void event(String type, String id, String value, String key) {
        JSObject out = new JSObject(); out.put("type",type); if(id!=null)out.put("id",id);
        if(value!=null)out.put(key,value); notifyListeners("battleEvent",out);
    }
    private String[] permissions() {
        if(Build.VERSION.SDK_INT >= 32) return new String[]{"bluetooth","wifi"};
        if(Build.VERSION.SDK_INT >= 31) return new String[]{"bluetooth","location"};
        return new String[]{"location"};
    }
    @PluginMethod public void start(PluginCall call) {
        for(String alias:permissions()) if(getPermissionState(alias)!=PermissionState.GRANTED) {
            requestPermissionForAliases(permissions(),call,"permissionsReady"); return;
        }
        startDiscovery(call);
    }
    @PermissionCallback private void permissionsReady(PluginCall call) {
        for(String alias:permissions()) if(getPermissionState(alias)!=PermissionState.GRANTED) {
            call.reject("Yakın cihaz izinleri verilmedi."); return;
        }
        startDiscovery(call);
    }
    private void startDiscovery(PluginCall call) {
        String name=call.getString("name","Öğrenci"); endpointName=name;
        ConnectionsClient c=client(); c.stopAdvertising(); c.stopDiscovery(); c.stopAllEndpoints();
        Tasks.whenAll(c.startAdvertising(name,SERVICE,lifecycle,new AdvertisingOptions.Builder().setStrategy(Strategy.P2P_POINT_TO_POINT).build()),
          c.startDiscovery(SERVICE,discovery,new DiscoveryOptions.Builder().setStrategy(Strategy.P2P_POINT_TO_POINT).build()))
          .addOnSuccessListener(v->call.resolve())
          .addOnFailureListener(e->{c.stopAdvertising();c.stopDiscovery();call.reject(e.getMessage());});
    }
    private final EndpointDiscoveryCallback discovery = new EndpointDiscoveryCallback() {
        @Override public void onEndpointFound(String id, DiscoveredEndpointInfo info) { event("found",id,info.getEndpointName(),"name"); }
        @Override public void onEndpointLost(String id) { event("lost",id,null,null); }
    };
    private final ConnectionLifecycleCallback lifecycle = new ConnectionLifecycleCallback() {
        @Override public void onConnectionInitiated(String id, ConnectionInfo info) {
            event("init",id,info.getAuthenticationDigits(),"pin");
        }
        @Override public void onConnectionResult(String id, ConnectionResolution result) {
            if(result.getStatus().isSuccess()) event("connected",id,null,null);
            else event("error",id,result.getStatus().getStatusMessage(),"message");
        }
        @Override public void onDisconnected(String id) { event("disconnected",id,null,null); }
    };
    private final PayloadCallback payloads = new PayloadCallback() {
        @Override public void onPayloadReceived(String id, Payload payload) {
            if(payload.getType()!=Payload.Type.BYTES || payload.asBytes()==null || payload.asBytes().length>32)return;
            String code=new String(payload.asBytes(),StandardCharsets.UTF_8);
            if(code.matches("[A-F0-9]{12}"))event("code",id,code,"code");
        }
        @Override public void onPayloadTransferUpdate(String id, PayloadTransferUpdate update) {}
    };
    @PluginMethod public void connect(PluginCall call) {
        String id=call.getString("id"); if(id==null){call.reject("Missing endpoint");return;}
        client().requestConnection(endpointName,id,lifecycle)
          .addOnSuccessListener(v->call.resolve()).addOnFailureListener(e->call.reject(e.getMessage()));
    }
    @PluginMethod public void accept(PluginCall call) {
        String id=call.getString("id"); if(id==null){call.reject("Missing endpoint");return;}
        client().acceptConnection(id,payloads).addOnSuccessListener(v->call.resolve()).addOnFailureListener(e->call.reject(e.getMessage()));
    }
    @PluginMethod public void reject(PluginCall call) {
        String id=call.getString("id"); if(id==null){call.reject("Missing endpoint");return;}
        client().rejectConnection(id).addOnSuccessListener(v->call.resolve()).addOnFailureListener(e->call.reject(e.getMessage()));
    }
    @PluginMethod public void send(PluginCall call) {
        String id=call.getString("id"), code=call.getString("code");
        if(id==null||code==null||!code.matches("[A-F0-9]{12}")){call.reject("Invalid code");return;}
        client().sendPayload(id,Payload.fromBytes(code.getBytes(StandardCharsets.UTF_8)))
          .addOnSuccessListener(v->call.resolve()).addOnFailureListener(e->call.reject(e.getMessage()));
    }
    @PluginMethod public void stop(PluginCall call) {
        stopAll(); call.resolve();
    }
    private void stopAll(){ConnectionsClient c=client();c.stopAdvertising();c.stopDiscovery();c.stopAllEndpoints();}
    @Override protected void handleOnPause(){stopAll();}
}
