import React from "react";
import { View, StyleSheet,TouchableOpacity,ActivityIndicator,I18nManager,Text} from "react-native";
import { WebView } from 'react-native-webview';
import Icons from 'react-native-vector-icons/FontAwesome';
import { SafeAreaView } from "react-native-safe-area-context";

const CustomerPulse = ({navigation}) => {
  
  const Spinner = () => (
    <View style={styles.activityContainer}>
      <ActivityIndicator size={50} color={"#B68A35"} />
    </View>
);
  return (
    <SafeAreaView style={{flex:1,backgroundColor:"#fff"}}>
       <View style={{paddingHorizontal:15,width:"100%"}}>
        <View style={{width:"12%"}}>
        <TouchableOpacity style={{padding:5}}  onPress={() =>navigation.goBack()}>
        <Icons name={"angle-left"} size={35} color={"#000"} />
       </TouchableOpacity>
      </View>
       </View>
       
       <WebView source={{uri:`https://survey.customerpulse.gov.ae/F/Af/?lang=${I18nManager.isRTL?"ar":"en"}`}}
        allowUniversalAccessFromFileURLs={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        bounces={false}
        renderLoading={Spinner}
        startInLoadingState={true}
        mixedContentMode={'always'}
        showsHorizontalScrollIndicator={false}
        scalesPageToFit={true}
        style={{flex:1}}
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

export default CustomerPulse;