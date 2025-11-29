import React from "react";
import {Share,Linking, View, StyleSheet, Text,TouchableOpacity,Image,ScrollView,Dimensions } from "react-native";
import Icons from 'react-native-vector-icons/FontAwesome';
import {CustomeTopHeader} from "../navigation/CustomeTopHeader";
const SubNews = ({route,navigation}) => {
const screenHeight = Dimensions.get('window').height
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
       <View style={{paddingHorizontal:20}}>
       <Image style = {{backgroundColor:"#B68A35",width:"100%",height:250}}resizeMode="cover" source = {{uri:String(route.params.Data.thumbnails.full.url)}} />
       <Text style={{textAlign:"left",color:"#000",marginTop:15,fontWeight:"600",fontSize:18}}>{route.params.Data.post_date_formatted}</Text>
       <Text style={{color:"#000",fontWeight:"600",fontSize:30,paddingBottom:12,textAlign:"left"}}>{route.params.Data.post_title}</Text>
      
       <Text style={{paddingBottom:25,color:"#000",fontWeight:"600", fontSize:14.60,lineHeight:20,textAlign:"left"}}>{route.params.Data.content.split('\n')}</Text>

      <TouchableOpacity onPress={()=>{onShare(route.params.Data.permalink)}} style={{padding:15,flexDirection:"row",justifyContent:"center",borderWidth:1}}>
        <Icons name={"share-alt"} size={22} color={"#000"} style={{marginRight:12}}/>
        <Text style={{textAlign:"center",fontSize:16,textAlignVertical:"center",color:"#000"}}>SHARE</Text>
      </TouchableOpacity>
      </View>
      </ScrollView>
    </View>
  );
};


export default SubNews;