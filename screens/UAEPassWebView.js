import React from "react";
import { View, StyleSheet,TouchableOpacity,ActivityIndicator,I18nManager,Text} from "react-native";
import { WebView } from 'react-native-webview';
import Icons from 'react-native-vector-icons/FontAwesome';

const UAEPassWebView = ({route,navigation}) => {
  const Spinner = () => (
    <View style={styles.activityContainer}>
      <ActivityIndicator size={50} color={"#B68A35"} />
    </View>
);

const onNavigationStateChange = (navState) => {
  // Update the URL information for the specific WebView
  // const updatedWebViewData = [...webViewData];
  // updatedWebViewData[webViewId] = navState.url;
  // setWebViewData(updatedWebViewData);

   

     if(navState.url.includes("https://portal.mcy.gov.ae/en/staging/uaepass/redirect")){
      var code=navState.url.split("?")[1].split("&")[0].split("code=")[1];
       console.log(code);
       //navigation.navigate("Login",{params:{code}})
     }

     console.log("Url",navState.url);
  
};
  return (
   <View style={{flex:1,backgroundColor:"#fff"}}>
       <WebView source={{uri:"https://portal.mcy.gov.ae/en/staging/uaepass/auth"}}
        originWhitelist={['*']}
        allowUniversalAccessFromFileURLs={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        bounces={false}
        renderLoading={Spinner}
        startInLoadingState={true}
        mixedContentMode={'always'}
        showsHorizontalScrollIndicator={false}
        scalesPageToFit={true}
        onNavigationStateChange={(navState) => onNavigationStateChange(navState)}
       />
    </View>

  );
};

const styles = StyleSheet.create({
  activityContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%'
  },
  tabBarContainer: {
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#B68A35'
  }
});

export default UAEPassWebView;