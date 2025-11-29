import React from "react";
import { View,Image, StatusBar, ActivityIndicator,I18nManager} from "react-native";

const SplashScreen= ({ navigation }) => {
  return (
    <View style={{flex:1,backgroundColor:"#000000c9",justifyContent:"center",alignItems:"center"}}>
      <StatusBar translucent={true} barStyle={"light-content"} backgroundColor={"#000000c9"}/>
      <View style={{marginBottom:25}}>
      <ActivityIndicator size={50} color={"#B68A35"} shouldRasterizeIOS={true} />
     </View> 
      <View style={{}}>
      {
        I18nManager.isRTL?<Image style = {{width:250, height:50}} resizeMode="cover" source = {require('../src/assets/bg_symbol_app_ar.png')} />
        :<Image style = {{width:250, height:62}} resizeMode="cover" source = {require('../src/assets/logo.png')} />
      }
     </View>
     <View style={{marginTop:25}}>
          <View style={{
          width: 180,
          height: 200,
          aspectRatio: 1 * 1.4,

          }}>
          <Image
          source = {require('../src/assets/ic_3_start.png')} 

          style={{

          resizeMode: 'contain',
          width: '100%',
          height: '100%'

          }}
          />
      </View>
          
     </View>
    </View>

  );
};

export default SplashScreen;