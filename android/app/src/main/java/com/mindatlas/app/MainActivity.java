package com.mindatlas.app;

import android.os.Bundle;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import androidx.activity.OnBackPressedCallback;

import com.getcapacitor.BridgeActivity;
import com.google.android.libraries.ads.mobile.sdk.MobileAds;
import com.google.android.libraries.ads.mobile.sdk.common.AdRequest;
import com.google.android.libraries.ads.mobile.sdk.common.FullScreenContentError;
import com.google.android.libraries.ads.mobile.sdk.common.PreloadConfiguration;
import com.google.android.libraries.ads.mobile.sdk.initialization.InitializationConfig;
import com.google.android.libraries.ads.mobile.sdk.interstitial.InterstitialAd;
import com.google.android.libraries.ads.mobile.sdk.interstitial.InterstitialAdEventCallback;
import com.google.android.libraries.ads.mobile.sdk.interstitial.InterstitialAdPreloader;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

public class MainActivity extends BridgeActivity {
    private static final String TAG = "MindAtlas";
    private static final String APP_ID = "ca-app-pub-9855696182652225~3726378546";
    private static final String UNIT = "ca-app-pub-9855696182652225/4003736831";

    private boolean jsAdded;
    private boolean canRequestAds;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView webView = getBridge() == null ? null : getBridge().getWebView();
                if (webView == null) {
                    finish();
                    return;
                }
                webView.evaluateJavascript(
                    "(function(){if(window.__mindAtlasHardwareBack){window.__mindAtlasHardwareBack();return '1';}return '0';})()",
                    value -> {
                        if (value != null && value.contains("0")) {
                            if (webView.canGoBack()) webView.goBack();
                            else finish();
                        }
                    }
                );
            }
        });
        gatherConsent();
    }

    @Override
    public void onStart() {
        super.onStart();
        if (jsAdded || getBridge() == null || getBridge().getWebView() == null) return;
        getBridge().getWebView().addJavascriptInterface(new AdsJs(), "MindAtlasAds");
        jsAdded = true;
    }

    private void gatherConsent() {
        UserMessagingPlatform.getConsentInformation(this).requestConsentInfoUpdate(
            this,
            new ConsentRequestParameters.Builder().build(),
            () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(this, formError -> {
                if (formError != null) Log.w(TAG, "UMP form: " + formError.getMessage());
                initAds();
            }),
            requestConsentError -> {
                Log.w(TAG, "UMP: " + requestConsentError.getMessage());
                initAds();
            }
        );
    }

    private void initAds() {
        canRequestAds = UserMessagingPlatform.getConsentInformation(this).canRequestAds();
        if (!canRequestAds) {
            Log.i(TAG, "UMP: ads not requested; continuing to Home.");
            return;
        }
        InitializationConfig config = new InitializationConfig.Builder(APP_ID).build();
        MobileAds.initialize(this, config, status -> startPreload());
    }

    private void startPreload() {
        if (!canRequestAds) return;
        try {
            AdRequest request = new AdRequest.Builder(UNIT).build();
            InterstitialAdPreloader.start(UNIT, new PreloadConfiguration(request));
        } catch (RuntimeException error) {
            Log.w(TAG, "preload failed: " + error.getMessage());
        }
    }

    private void notifyWeb(String status) {
        WebView webView = getBridge() == null ? null : getBridge().getWebView();
        if (webView == null) return;
        webView.post(() -> webView.evaluateJavascript(
            "window.__mindAtlasAdDone && window.__mindAtlasAdDone('" + status + "')",
            null
        ));
    }

    private void showFromWeb() {
        if (!canRequestAds) {
            notifyWeb("unavailable");
            return;
        }
        InterstitialAd ad = InterstitialAdPreloader.pollAd(UNIT);
        if (ad == null) {
            notifyWeb("noAdPreloaded");
            startPreload();
            return;
        }
        ad.setAdEventCallback(new InterstitialAdEventCallback() {
            @Override
            public void onAdDismissedFullScreenContent() {
                notifyWeb("dismissed");
                startPreload();
            }

            @Override
            public void onAdFailedToShowFullScreenContent(FullScreenContentError error) {
                Log.w(TAG, "show failed: " + error.getMessage());
                notifyWeb("error");
                startPreload();
            }
        });
        ad.show(this);
    }

    private class AdsJs {
        @JavascriptInterface
        public void show(String name) {
            runOnUiThread(() -> showFromWeb());
        }

        @JavascriptInterface
        public void exit() {
            runOnUiThread(() -> finish());
        }
    }
}
