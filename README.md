# FINAL_PROJECT_IONIC_FIX
# IONIC
npm install
ionic capacitor add android
ionic capacitor build android
npx cap open android

ANDROID STUDIO
===================
FILE -> PROJECT STRUCTURE -> 'ANDROID GRADLE PLUGIN VERSION' =  7.4.2 -  >' 
FILE -> SETTINGS -> BUILD, EXCEPTION, DEPLOYMENT -> BUILD TOOLS -> GRADLE -> PILIH GRADLE JDK > 17  

# ERROR ANDROID STUDIO GRADLE
//REPLACE
 import org.apache.cordova.Whitelist;

//TO
 import org.apache.cordova.AllowList;

//REPLACE
Whitelist whitelist = (Whitelist)gwl.invoke(webView);
shouldAllowRequest = whitelist.isUrlWhiteListed(source); 

//TO
AllowList whitelist = (AllowList)gwl.invoke(webView);
shouldAllowRequest = whitelist.isUrlAllowListed(source);  


# ANDROID MANIFEST 

android:requestLegacyExternalStorage="true"

  <uses-permission android:name="android.permission.INTERNET" />
  <uses-permission android:name="android.permission.CAMERA" />
  <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
  <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
  <uses-feature android:name="android.hardware.location.gps" />
  <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE"/>
  <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
