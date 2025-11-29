import React from "react";
import {Share,Linking, View, StyleSheet, Text,TouchableOpacity,Image,ScrollView,Dimensions } from "react-native";
import Icons from 'react-native-vector-icons/FontAwesome';
import {CustomeTopHeader} from "../navigation/CustomeTopHeader";
import {useTranslation} from 'react-i18next';
const SubProject = ({route,navigation}) => {
const screenHeight = Dimensions.get('window').height
const {t, i18n} = useTranslation();
const onShare = async (msg) => {
  try {
    const result = await Share.share({
      message:
      msg,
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
  return (
    <View style={{flex:1,backgroundColor:"#fff",paddingBottom:20}}>
     <CustomeTopHeader/>
       <View style={{backgroundColor:"#fff",paddingHorizontal:10,width:"100%",paddingVertical:5}}>
        <View style={{width:"12%"}}>
        <TouchableOpacity style={{padding:5,marginRight:10}}  onPress={() =>navigation.goBack()}>
        <Icons name={"angle-left"} size={35} color={"#000"} />
       </TouchableOpacity>
        </View>
       </View>
       <ScrollView style={{flex:1,paddingBottom:20}} showsVerticalScrollIndicator={false}>
       <View style={{paddingHorizontal:20,}}>
       <View style={{width:'100%',height:300}}>
        <Image source = {{uri:String(route.params.ProjectData.meta.image)}} style={{position:'absolute',left:0,bottom:0,right:0,top:0,resizeMode:'contain'}} />
       </View>
       <Text style={{color:"#000",marginTop:15,fontWeight:"600",fontSize:32,textAlign:"left"}}>{route.params.ProjectData.title.rendered}</Text>
       <Text style={{paddingBottom:25,color:"#000",marginTop:20,fontWeight:"600",fontSize:16,lineHeight:22,textAlign:"left"}}>{route.params.ProjectData.content.rendered.replace(/<[^>]*>?/gm, '')}</Text>
      <TouchableOpacity onPress={()=>{Linking.openURL(route.params.ProjectData.meta.url)}} style={{marginBottom:20,borderWidth:1,padding:15}}>
        <Text style={{textAlign:"center",fontSize:16,textAlignVertical:"center",color:"#000"}}>{t('VISIT THE SITE')}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>{onShare(route.params.ProjectData.meta.url)}} style={{padding:15,flexDirection:"row",justifyContent:"center",alignItems:"center",borderWidth:1}}>
        <Icons name={"share-alt"} size={22} color={"#000"} style={{marginRight:12}}/>
        <Text style={{textAlign:"center",fontSize:16,textAlignVertical:"center",color:"#000"}}>{t('SHARE')}</Text>
      </TouchableOpacity>
      </View>
      </ScrollView>
    </View>
  );
};


export default SubProject;