import React from "react";
import { View, StyleSheet,TouchableOpacity,ActivityIndicator,I18nManager,Text} from "react-native";
import { WebView } from 'react-native-webview';
import Icons from 'react-native-vector-icons/FontAwesome';

const PageWebView = ({route,navigation}) => {
  const Spinner = () => (
    <View style={styles.activityContainer}>
      <ActivityIndicator size={50} color={"#B68A35"} />
    </View>
);
  return (
   <View style={{flex:1,backgroundColor:"#fff"}}>
       <View style={{backgroundColor:"#fff",paddingHorizontal:10,width:"100%",paddingVertical:5}}>
        <View style={{width:"12%"}}>
        <TouchableOpacity style={{padding:5,marginRight:10}}  onPress={() =>navigation.goBack()}>
        <Icons name={"angle-left"} size={35} color={"#000"} />
       </TouchableOpacity>
        </View>
       </View>
       <WebView source={{uri:route.params.params.Url_Link+"?header-footer=true"}}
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

export default PageWebView;