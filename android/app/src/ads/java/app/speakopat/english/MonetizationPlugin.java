package app.speakopat.english;

import android.os.Bundle;
import android.view.Gravity;
import android.widget.FrameLayout;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.ads.*;
import com.google.android.ump.*;

@CapacitorPlugin(name="Monetization")
public class MonetizationPlugin extends Plugin {
    private AdView banner;
    private int generation=0;
    private boolean initialized=false;
    private void clearBanner(){
        if(banner!=null){
            if(banner.getParent() instanceof android.view.ViewGroup)
                ((android.view.ViewGroup)banner.getParent()).removeView(banner);
            banner.destroy();banner=null;
        }
    }
    @PluginMethod public void show(PluginCall call){
        getActivity().runOnUiThread(()->{
            final int token=++generation;
            if(banner!=null){call.resolve();return;}
            ConsentInformation info=UserMessagingPlatform.getConsentInformation(getContext());
            ConsentRequestParameters params=new ConsentRequestParameters.Builder().setTagForUnderAgeOfConsent(false).build();
            info.requestConsentInfoUpdate(getActivity(),params,()->{
                if(token!=generation){call.resolve();return;}
                UserMessagingPlatform.loadAndShowConsentFormIfRequired(getActivity(),error->{
                    if(token!=generation){call.resolve();return;}
                    if(error!=null||!info.canRequestAds()){call.reject(error!=null?error.getMessage():"Reklam izni yok.");return;}
                    RequestConfiguration config=new RequestConfiguration.Builder()
                      .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_G)
                      .setTagForChildDirectedTreatment(RequestConfiguration.TAG_FOR_CHILD_DIRECTED_TREATMENT_TRUE).build();
                    MobileAds.setRequestConfiguration(config);
                    if(initialized){showBanner(call,token);return;}
                    MobileAds.initialize(getContext(),status->getActivity().runOnUiThread(()->{
                        initialized=true;if(token==generation)showBanner(call,token);else call.resolve();
                    }));
                });
            },error->{if(token==generation)call.reject(error.getMessage());else call.resolve();});
        });
    }
    private void showBanner(PluginCall call,int token){
        if(token!=generation){call.resolve();return;}
        clearBanner();
        int id=getContext().getResources().getIdentifier("spk_ad_unit_id","string",getContext().getPackageName());
        if(id==0){call.reject("Reklam birimi yapılandırılmadı.");return;}
        String unit=BuildConfig.DEBUG?"ca-app-pub-3940256099942544/6300978111":getContext().getString(id);
        banner=new AdView(getContext());banner.setAdUnitId(unit);
        int width=(int)(getActivity().getResources().getDisplayMetrics().widthPixels/getActivity().getResources().getDisplayMetrics().density);
        banner.setAdSize(AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(getActivity(),width));
        FrameLayout content=getActivity().findViewById(android.R.id.content);
        FrameLayout.LayoutParams lp=new FrameLayout.LayoutParams(-2,-2,Gravity.BOTTOM|Gravity.CENTER_HORIZONTAL);
        content.addView(banner,lp);
        Bundle extras=new Bundle();extras.putString("npa","1");
        AdRequest request=new AdRequest.Builder().addNetworkExtrasBundle(com.google.ads.mediation.admob.AdMobAdapter.class,extras).build();
        banner.loadAd(request);call.resolve();
    }
    @PluginMethod public void hide(PluginCall call){getActivity().runOnUiThread(()->{generation++;clearBanner();call.resolve();});}
    @PluginMethod public void privacy(PluginCall call){
        getActivity().runOnUiThread(()->UserMessagingPlatform.showPrivacyOptionsForm(getActivity(),error->{
            if(error!=null)call.reject(error.getMessage());else call.resolve();
        }));
    }
    @Override protected void handleOnDestroy(){generation++;clearBanner();}
}
