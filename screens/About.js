import React from "react";
import { View, StyleSheet, Text,TouchableOpacity,ScrollView,Image } from "react-native";
import Icons from 'react-native-vector-icons/FontAwesome';
import {CustomeTopHeader} from "../navigation/CustomeTopHeader";
import {useTranslation} from 'react-i18next';
const About = ({ navigation }) => {
const {t, i18n} = useTranslation();
  return (
    <View style={{flex:1,backgroundColor:"#fff"}}>
      <CustomeTopHeader/>
      <View style={{backgroundColor:"#fff",paddingHorizontal:10,width:"100%",paddingVertical:5}}>
        <View style={{width:"12%"}}>
        <TouchableOpacity style={{padding:5,marginRight:10}}  onPress={() =>navigation.goBack()}>
        <Icons name={"angle-left"} size={35} color={"#000"} />
       </TouchableOpacity>
        </View>
      </View>
      <ScrollView style={{flex:1}}>
      <View style={{flex:1,paddingHorizontal:15,paddingBottom:15}}>
      <Text style={{fontWeight:"600",fontSize:30,fontFamily:"fontawesome",marginBottom:25,color:"#000",textAlign:"left"}}>{t('About the Ministry')}</Text>
      <Text style={{textAlign:"left",fontSize:13,lineHeight:25,fontFamily:"fontawesome",marginBottom:10,color:"#000"}}>{t("The Ministry of Culture and Youth (MCY) works to\nenrich the cultural ecosystem in the UAE through:\n• Supporting the country's cultural, arts and heritage\ninstitutions\n• Providing a platform for artistic talent and\ninnovation\n• Promoting cross-cultural dialogues\n• Delivering dynamic productions and experiences\nthat represent the UAE's flourishing and diverse \ncultural landscape on the national and international levels")}</Text>
{/*     
      <View style={{paddingVertical:15,display:"flex", flexDirection:"row",justifyContent:"space-between"}}>
          <View style={{flex:1,alignItems:"center"}}>
          <Image style={{width:65,height:65,marginBottom:15}}source={require('../src/assets/ic_art_heritage.png')}/>
          <Text style={{textAlign:"center",fontSize:14,fontFamily:"fontawesome",marginBottom:10,color:"#000",lineHeight:19}}>{t('KNOWLEDGE &\nCULTURE\nPOLICIES')}</Text>
          </View>
          <View style={{flex:1,alignItems:"center"}}>
          <Image style={{width:65,height:65,marginBottom:15}}source={require('../src/assets/ic_handshake.png')}/>
          <Text  style={{textAlign:"center",fontSize:14,fontFamily:"fontawesome",marginBottom:10,color:"#000",lineHeight:19}}>{t('ARTS & \nHERITAGE')}</Text>
          </View>
          <View style={{flex:1,alignItems:"center"}}>
          <Image style={{width:65,height:65,marginBottom:15}}source={require('../src/assets/ic_creative.png')}/>
          <Text  style={{textAlign:"center",fontSize:14,fontFamily:"fontawesome",marginBottom:10,color:"#000",lineHeight:19}}>{t('CULTURAL & \nCREATIVE \nINDUSTRIE')}</Text>
          </View>
         </View> */}

    <View style={{paddingBottom:10,marginTop:10}}>
    <Text style={{textAlign:"left",fontSize:13,lineHeight:25,fontFamily:"fontawesome",marginBottom:10,color:"#000"}}>{t('MCY has two pioneering national mandates, these\nare:\n• Preserving cultural achievements and developing\nknowledge as an element of sustainability and a\npillar of a knowledge based economy.\n• Supporting cultural and artistic activities and\nproduction of knowledge in the UAE, conserving\ntangible and intangible heritage, encouraging art movements, and raising awareness of educational\nand social roles, in partnership with national and international cultural and arts institutions.')}</Text>
    </View>
    </View>
    </ScrollView>
    </View>

  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  },
});

export default About;