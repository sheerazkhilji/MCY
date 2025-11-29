import React from "react";
import { View, StyleSheet,TouchableOpacity,ActivityIndicator,I18nManager,Text} from "react-native";
import { WebView } from 'react-native-webview';
import Icons from 'react-native-vector-icons/FontAwesome';
import { SafeAreaView } from "react-native";

const MyRequests = ({navigation}) => {
  const webViewRef = React.useRef();
  const backButtonHandler = () => {
    if (webViewRef.current) webViewRef.current.goBack()
  }
  const frontButtonHandler = () => {
    if (webViewRef.current) webViewRef.current.goForward()
  }
  const Spinner = () => (
    <View style={styles.activityContainer}>
      <ActivityIndicator size={50} color={"#B68A35"} />
    </View>
);
  return (
   <SafeAreaView style={{flex:1,backgroundColor:"#fff"}}>
   
       <View style={{backgroundColor:"#fff",paddingHorizontal:10,width:"100%",paddingVertical:5}}>
        <View style={{width:"12%"}}>
        <TouchableOpacity style={{padding:5,marginRight:10}}  onPress={() =>navigation.goBack()}>
        <Icons name={"angle-left"} size={35} color={"#000"} />
       </TouchableOpacity>
        </View>
       </View>
       <WebView source={{uri:`https://portal.mcy.gov.ae/${I18nManager.isRTL?"ar":"en"}/login?ismobileView=1`}}
        allowUniversalAccessFromFileURLs={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        bounces={false}
        renderLoading={Spinner}
        startInLoadingState={true}
        mixedContentMode={'always'}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        scalesPageToFit
        ref={webViewRef}
       />

      {/* <View style={styles.tabBarContainer}>
        <TouchableOpacity onPress={backButtonHandler}>
          <Text style={styles.button}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={frontButtonHandler}>
          <Text style={styles.button}>Forward</Text>
        </TouchableOpacity>
      </View> */}
      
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
  },
  tabBarContainer: {
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#B68A35'
  },
  button: {
    color: 'white',
    fontSize: 15,
  }
});

export default MyRequests;