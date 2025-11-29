import React from "react";
import {Share,Linking, View,Text,ScrollView,Dimensions,TouchableOpacity,I18nManager } from "react-native";
import { Switch } from 'react-native-switch'; 
import {CustomeTopHeader} from "../navigation/CustomeTopHeader";
import RNRestart from 'react-native-restart';
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
  const Menu = ({navigation}) => {
  const [isSwitch, setIsSwitch] = React.useState(I18nManager.isRTL?false:true)
  const refRBSheet = React.useRef();
  const windowHeight = Dimensions.get('window').height;
  const {t, i18n} = useTranslation();
  const onShare = async () => {
    try {
      const result = await Share.share({
        message:
          'https://play.google.com/store/apps/details?id=ae.gov.mckd.debug',
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          
        }
        else {
         
        }
      
      }else if (result.action === Share.dismissedAction) {
      

      }
    } catch (error) {
      alert(error.message);
    }
  };
 const ChangeLanguage=(val)=>{
    
   setIsSwitch(val);

  i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar').then(() => {
    I18nManager.forceRTL(i18n.language === 'ar');
    RNRestart.Restart();
  });

 }

  return (
    <View style={{flex:1,backgroundColor:"#b68a340d"}}>
    <CustomeTopHeader/>
    <ScrollView>
    <View style={{paddingHorizontal:15,paddingTop:20,paddingBottom:25}}>
     <Text style={{fontWeight:"600",fontSize:35,marginBottom:20,color:"#000",textAlign:"left"}}>{t('Main Menu')}</Text>
      <View>
      <TouchableOpacity onPress={()=>{navigation.navigate("About")}} style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:22,color:"#000",textAlign:"left"}}>{t('About the Ministry')}</Text>
      </TouchableOpacity>
      <TouchableOpacity  onPress={()=>{I18nManager.isRTL?navigation.navigate("الخدمات"): navigation.navigate("Services")}} style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:22,color:"#000",textAlign:"left"}}>{t('Services')}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>{I18nManager.isRTL?navigation.navigate("مبادراتنا"):navigation.navigate("Our Initiatives")}} style={{padding:2,marginBottom:10}}>
      <Text style={{fontSize:22,fontFamily:"fontawesome",color:"#000",textAlign:"left"}}>{t('Our Initiatives')}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() =>{
        //  await AsyncStorage.getItem('userToken')!=null
        //  ?
           navigation.navigate("MyRequests")
         //  : navigation.navigate("Login")
        }} 
        style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:22,color:"#000",textAlign:"left"}}>{t('My Requests')}</Text>
      </TouchableOpacity>
      </View>
      <View style={{width:"100%",height:.5,backgroundColor:"gray",marginBottom:10,marginTop:5}}></View>
      <View>
      <TouchableOpacity  onPress={()=>{navigation.navigate("News")}} style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:18,color:"#000",textAlign:"left"}}>{t('News')}</Text>
      </TouchableOpacity>
      <TouchableOpacity  onPress={()=>{navigation.navigate("Event")}} style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:18,color:"#000",textAlign:"left"}}>{t('Event')}</Text>
      </TouchableOpacity>
      {/* <TouchableOpacity style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:18,color:"#000"}}>{t('Contact Us')}</Text>
      </TouchableOpacity>
      </View>
      <View style={{width:"100%",height:.7,backgroundColor:"gray",marginBottom:10,marginTop:5}}></View>
      <View>
      <TouchableOpacity style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:18,color:"#000"}}>{t('Settings')}</Text>
      </TouchableOpacity> */}
      <View style={{flex:1,flexDirection:"row",justifyContent:"space-between"}}>
      <TouchableOpacity disabled={true} style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:18,color:"#000",textAlign:"left"}}>{t('Language')}</Text>
      </TouchableOpacity>
      <Switch
      containerStyle={{marginRight:12,borderWidth:.5}}
      value={isSwitch}
      changeValueImmediately={true}
      onValueChange={(val) =>ChangeLanguage(val)}
      disabled={false}
      activeText={'EN'}
      inActiveText={'عربي'}
      backgroundActive={'#fff'}
      backgroundInactive={'#fff'}
      circleActiveColor={'#000'}
      circleInActiveColor={'#000'}
      inactiveTextStyle={{fontSize:15,color:"#B68A35",textAlign:"center",textAlignVertical:"center"}}
      activeTextStyle={{fontSize:15,color:"#B68A35",textAlign:"center",textAlignVertical:"center"}}
      switchLeftPx={4.7}
      switchRightPx={3.9}
      innerCircleStyle={{height:24,width:24,borderWidth:0,
      shadowColor: 'black',
      shadowOpacity: 0.26,
      shadowOffset: {width:0,height: 2},
      shadowRadius:3,
      elevation: 2}}
      switchWidthMultiplier={2.2}
      barHeight={27}
      circleBorderWidth={0}
      />
      </View>
      <TouchableOpacity onPress={()=>Linking.openURL(`https://mcy.gov.ae/${I18nManager.isRTL?"ar":"en"}/customer-happiness-charter`)} style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:18,color:"#000",textAlign:"left"}}>{t('UAE Government Charter for Future Services')}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>alert("Comming Soon")} style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:18,color:"#000",textAlign:"left"}}>{t('Rate the app')}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>{onShare()}} style={{padding:2,marginBottom:10}}>
        <Text style={{fontSize:18,color:"#000",textAlign:"left"}}>{t('Share the app')}</Text>
      </TouchableOpacity>
      </View>
   </View>
   </ScrollView>
    </View>
  );
};

export default Menu;