import React from "react";
import { View, StyleSheet,TouchableOpacity,ActivityIndicator} from "react-native";
import { WebView } from 'react-native-webview';
import Icons from 'react-native-vector-icons/FontAwesome';
import { SafeAreaView } from "react-native-safe-area-context";
const ServiceRequest = ({route,navigation }) => {

  const Spinner = () => (
    <View style={styles.activityContainer}>
      <ActivityIndicator size={50} color={"#B68A35"} />
    </View>
);

const handleShouldStartLoadWithRequest = (event) => {
  const { url } = event;
  if (url.startsWith('mckd://')) {
    // Handle the custom URL scheme here
    // You can use Linking or any other appropriate method to handle the URL
    return false; // Prevent the WebView from loading the URL
  }
  return true; // Allow the WebView to load other URLs
};

  return (
  
   <SafeAreaView style={{flex:1,backgroundColor:"#fff"}}>
       <View style={{backgroundColor:"#fff",paddingHorizontal:10,width:"100%",paddingVertical:5}}>
        <View style={{width:"12%"}}>
        <TouchableOpacity style={{padding:5,marginRight:10}}  onPress={() =>navigation.goBack()}>
        <Icons name={"angle-left"} size={35} color={"#000"} />
       </TouchableOpacity>
        </View>
       </View>
       <WebView source={{ uri:route.params.Url+"?ismobileView=1"}}
       originWhitelist={['http://*', 'https://*', 'mckd://*']}
        allowUniversalAccessFromFileURLs={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        bounces={false}
        renderLoading={Spinner}
        startInLoadingState={true}
        mixedContentMode={'always'}
        showsHorizontalScrollIndicator={false}
        onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
        scalesPageToFit
       />
    </SafeAreaView>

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
  }
});

export default ServiceRequest;