import React from "react";
import { View, ActivityIndicator, Dimensions,Text, StyleSheet, TouchableOpacity,Image, Pressable,I18nManager,Alert } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import {CustomeTopHeader} from "../navigation/CustomeTopHeader";
import axios from "axios";
import { SvgUri } from 'react-native-svg';
import {useTranslation} from 'react-i18next';
const Projects = ({ navigation }) => {
const [ActiveLoader, setActiveLoader] = React.useState(false);
const {t, i18n} = useTranslation();
const [data, setData] = React.useState([]);
var screenWidth = Dimensions.get('window').width;
React.useEffect(() => {

  let IsMounted=true;
  if(IsMounted){
   fetchData();
  }
    return(()=>{
      IsMounted=false;  
     })
  }, []);

  const fetchData = async () => {
  setActiveLoader(true);
   await axios({
      method: 'Get',
      url: `https://mcy.gov.ae/${I18nManager.isRTL?"ar":"en"}/wp-json/wp/v2/initiatives`,
     })
    .then(function (response) {
      setData(response.data);
      setActiveLoader(false);
    })
    .catch(function (error) {
      setActiveLoader(false);
      Alert.alert(  
        'Oops!',  
        error.message,  
        [  
            {text: 'OK', onPress: () => console.log('OK Pressed')},  
        ]  
    );  
    });
  };
  return (
     <>
      <CustomeTopHeader/>
      {ActiveLoader&&
        <View style={{flex:1,justifyContent:"center",alignItems:"center",zIndex:1,position:"absolute",left:0,right:0,top:0,bottom:0}}>
              <ActivityIndicator size={50} color={"#B68A35"} shouldRasterizeIOS={true} />
         </View> 
        }
      <ScrollView style={{flex:1,position:"relative"}} showsVerticalScrollIndicator={false}>
       <View style={{paddingHorizontal:15,paddingTop:20,paddingBottom:25,backgroundColor:"#b68a340d"}}>
       <Text style={{fontWeight:"600",fontSize:35,marginBottom:10,color:"#000",textAlign:"left"}}>{t('Our Initiatives')}</Text>
        {data.map((res,index) =>
         <Pressable  key={index} onPress={()=>navigation.navigate("SubProject",{"ProjectData":res})}>
         <View style={styles.view} key={index}>
         <View style={{width:'100%',height:300}}>
          <Image source= {{uri:String(res.meta.image=="https://mcy.gov.ae/en/wp-content/uploads/sites/2/2022/02/Reading-Month-22-Web-Banners-03.jpg"?"http://redbrickhousenursery.com/wp-content/uploads/2013/11/dummy-image-square.jpg":res.meta.image)}} style={{position:'absolute',left:0,bottom:0,right:0,top:0,resizeMode:'contain'}} />
        </View>
         <View style={{flexDirection:"row",paddingHorizontal:12,paddingBottom:20,alignItems:"center"}}>
             <SvgUri width="50" height="45" uri={String(res.meta.icon_url=="https://mcy.gov.ae/en/wp-content/uploads/sites/2/2022/02/Reading-Month-22-Web-Banners-03.jpg"?"":res.meta.icon_url)} />
            <Text style={{width:180,marginLeft:22,textAlign:"left",textAlignVertical:"center" ,color:"#000",fontWeight:"600",fontSize:20}}>{res.title.rendered}</Text>
         </View>
         </View>
       </Pressable>
       )}
      </View>
     </ScrollView>
     </>
  )
};

const styles = StyleSheet.create({
  view: {
      marginTop: 20,
      backgroundColor: '#fff',
      width:"100%",
      height:370,
      borderRadius: 5,
      position:"relative",
      shadowColor: "#000",
      shadowOffset:{
      width: 0,
      height: 1,
      },
      shadowOpacity: 0.20,
      shadowRadius: 1.41,
      elevation: 2,
  }
});
export default Projects;