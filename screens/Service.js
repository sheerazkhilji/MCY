import React from "react";
import {ActivityIndicator, View, StyleSheet, Text, ScrollView, Image, I18nManager, Alert } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import Icons from 'react-native-vector-icons/FontAwesome';
import { CustomeTopHeader } from "../navigation/CustomeTopHeader";
import axios from "axios";
import DropDownPicker from 'react-native-dropdown-picker';
import { Rating } from 'react-native-elements';
import { useTranslation } from 'react-i18next';
import { decode } from 'html-entities';
import { useIsFocused } from '@react-navigation/native';
const Service = ({ route, navigation }) => {
  const isFocused = useIsFocused();
  const { t, i18n } = useTranslation();
  const [ActiveLoader, setActiveLoader] = React.useState(false);
  const [RequestCard, setRequestCard] = React.useState([]);
  const [data, setData] = React.useState([]);
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(null);
  const [Categories, setCategories] = React.useState([]);

  React.useEffect(() => {
     setOpen(false);
  }, [isFocused])

  React.useEffect(() => {
    GetAllCategories();
  }, [route.params])

  const GetAllCategories = async () => {
    try {
      setActiveLoader(true);
      await axios.get("https://mcy.gov.ae/en/wp-json/wp/v2/services/categories", {
        headers: {
          "accept": "application/json"
        }
      }).then((res) => {
        
          var categoriesArr=[];
          res.data.map(x=>{

            // if(x.id==1){
              
            //  categoriesArr.push({ Id:x.id, label: I18nManager.isRTL ?x.mainServiceNameArabic :x.mainServiceNameEnglish,value:x.id,icon:()=>})

            // }
            if(x.id==2){
              
              categoriesArr.push({ Id:x.id, label: I18nManager.isRTL ?x.mainServiceNameArabic :x.mainServiceNameEnglish,value:x.id,icon:() => <Image source={require("../src/assets/IndexTwo.png")} style={{ width: 30, height: 30, aspectRatio: 1 }} />})
 
             }
             if(x.id==3){
              
              categoriesArr.push({ Id:x.id, label: I18nManager.isRTL ?x.mainServiceNameArabic :x.mainServiceNameEnglish,value:x.id,icon:() => <Image source={require("../src/assets/IndexFive.png")} style={{ width: 30, height: 30, aspectRatio: 1 }} />})
 
             }

             if(x.id==4){
              
              categoriesArr.push({ Id:x.id, label: I18nManager.isRTL ?x.mainServiceNameArabic :x.mainServiceNameEnglish,value:x.id,icon:() => <Image source={require("../src/assets/IndexOne.png")} style={{ width: 30, height: 30, aspectRatio: 1 }} />})
 
             }

             if(x.id==5){
              
              categoriesArr.push({ Id:x.id, label: I18nManager.isRTL ?x.mainServiceNameArabic :x.mainServiceNameEnglish,value:x.id,icon:() => <Image source={require("../src/assets/IndexSix.png")} style={{ width: 30, height: 30, aspectRatio: 1 }} />})
 
             }

             if(x.id==6){
              
              categoriesArr.push({ Id:x.id, label: I18nManager.isRTL ?x.mainServiceNameArabic :x.mainServiceNameEnglish,value:x.id,icon:() => <Image source={require("../src/assets/IndexFour.png")} style={{ width: 30, height: 30, aspectRatio: 1 }} />})
 
             }

             if(x.id==7){
              
              categoriesArr.push({ Id:x.id, label: I18nManager.isRTL ?x.mainServiceNameArabic :x.mainServiceNameEnglish,value:x.id,icon:() => <Image source={require("../src/assets/indexThree.png")} style={{ width: 30, height: 30, aspectRatio: 1 }} /> })
 
             }
          });
          setCategories(categoriesArr);
          setActiveLoader(false);
          GetAllServices();
        }).catch(function (error) {
          setActiveLoader(false);
          if (error.response) {
            console.log("Response", error.response.data);
            console.log("Response", error.response.status);
            console.log("Response", error.response.headers);
          }
          else if (error.request) {
            console.log("Request", error.request);
          } else {
            console.log('Error', error.message);
          }
        });
    } catch (error) {
      setActiveLoader(false);
      console.log('Error', error.message);
    }
  }

const GetAllServices= async()=>{
  try {
   setActiveLoader(true);
   await axios.get(`https://mcy.gov.ae/${I18nManager.isRTL ? "ar" : "en"}/wp-json/wp/v2/services?per_page=100`,
      {
        headers: {
          "accept": "application/json"
        }
      }).then((response) => {
         setData(response.data);   
         setValue(route.params == undefined ?"4": route.params.ServicesCategoryId);
         setActiveLoader(false);
      }).catch((error) => {
        setActiveLoader(false);
        console.log(error.message)
      });
  } catch (error) {
    setActiveLoader(false);
    console.log('Error', error.message);
  }
}

const FilterService = (Id) => {
  var result = data.filter(x => x.service_category.id == Id);
   setRequestCard(result);
}

  return (
    <>
      <CustomeTopHeader />
      
      {ActiveLoader&&
        <View style={{flex:1,justifyContent:"center",alignItems:"center",zIndex:1,position:"absolute",left:0,right:0,top:0,bottom:0}}>
              <ActivityIndicator size={50} color={"#B68A35"} shouldRasterizeIOS={true} />
         </View> 
        }
      <ScrollView style={styles.conatainer} showsVerticalScrollIndicator={false}>
          
          <View style={{ flex: 1, paddingTop: 20 }}>
          <View style={{ paddingHorizontal: 15, flex: 1 }}>
            <Image style={{ width: "100%", height: 200 }} resizeMode="cover" source={{ uri: 'https://mcy.gov.ae/en/wp-content/uploads/sites/2/2022/07/MCY-Delegation-at-Washington-DC-1-1.jpg' }} />
          </View>
          <View style={{ paddingHorizontal: 15, marginTop: 15 }}>
            <Text style={{ fontWeight: "600", fontSize: 30, fontFamily: "fontawesome", color: "#000", textAlign: "left" }}>{t("SERVICES")}</Text>
            <Text style={{ textAlign: "left", fontSize: 14, lineHeight: 20, fontFamily: "fontawesome", color: "#000" }}>{t('We aim to provide the best services to enhance our role in promoting and developing the UAE’s cultural economy and to establish our leadership in the cultural and knowledge sector.')}</Text>
          </View>
          <View style={{ marginVertical: 15, paddingHorizontal: 15, zIndex: 1 }}>
            <DropDownPicker
              open={open}
              placeholder=''
              value={value}
              dropDownDirection={"AUTO"}
              items={Categories}
              setOpen={setOpen}
              setValue={setValue}
              setItems={setCategories}
              onChangeValue={item => {FilterService(item)}}
              maxHeight={350}
              dropDownContainerStyle={styles.dropdown}
              listMode="SCROLLVIEW"
              textStyle={{ textAlignVertical: "center", textAlign: "left" }}
              listItemContainerStyle={{ marginBottom: 10 }}
              style={{ elevation: 2, borderWidth: .2, borderRadius: 0 }}

            />
          </View>
          <View style={{ width: "100%", height: .5, backgroundColor: "#d2d2d2", marginBottom: 30, marginTop: 5 }}></View>
        </View>
        {
          RequestCard.map((res, I) =>

            <View key={I} style={{
              zIndex: -1, flex: 1, marginHorizontal: 15, backgroundColor: "#fff", shadowColor: "#000000",
              shadowOffset: {
                width: 0,
                height: 3,
              },
              shadowOpacity: 0.18,
              shadowRadius: 4.59,
              elevation: 2, marginBottom: 20, borderRadius: 10
            }}>
              <View style={{ flex: 1, flexDirection: "row", justifyContent: 'flex-start', marginTop: 10, padding: 10, alignItems: "center", borderBottomWidth: .3, borderBottomColor: "#d2d2d2" }}>
                {Categories.find(x => x.Id == res.service_category.id).icon()}
                <Text numberOfLines={1} style={{ width: 275, marginLeft: 10, textTransform: 'capitalize', textAlign: "left" }}>{I18nManager.isRTL ? res.service_category.mainServiceNameArabic : res.service_category.mainServiceNameEnglish}</Text>
              </View>

              <View style={{ paddingHorizontal: 12, paddingVertical: 15 }}>
                <Text numberOfLines={2} style={{ fontSize: 25, textTransform: 'capitalize', textAlign: "left" }}>{decode(res.title.rendered)}</Text>
              </View>

              <View style={{ paddingHorizontal: 12, paddingBottom: 10, flex: 1, flexDirection: "row", justifyContent: "space-between" }}>
                <View style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                  <Rating
                    type={"custom"}
                    ratingCount={5}
                    imageSize={14}
                    startingValue={res.meta.rating.avg}
                    readonly={true}
                    ratingColor={"#B68A35"}
                    ratingBackgroundColor={"#d2d2d2"}
                    tintColor={"#fff"} />
                  <Text numberOfLines={2} style={{ fontSize: 13 }}> ({res.meta.rating.count})</Text>
                </View>

                <Text numberOfLines={2} style={{ fontSize: 16, fontWeight: "600", textAlign: "left" }}>{res.meta.fees.amount}</Text>
              </View>

              <View style={{ paddingHorizontal: 12, paddingBottom: 20, flex: 1, flexDirection: "row", justifyContent: "space-between" }}>
                <Text numberOfLines={2} style={{ fontSize: 15, textAlign: "left" }}>{t('SERVICE RATING')}</Text>
                <Text numberOfLines={2} style={{ fontSize: 15, position: "relative", left: -40, textAlign: "left" }}>{res.meta.fees.description.toUpperCase()}</Text>
              </View>

              <View style={{ paddingHorizontal: 12, paddingBottom: 25, borderBottomWidth: .3, borderBottomColor: "#d2d2d2" }}>
                <Text style={{ fontSize: 16, textTransform: 'capitalize', textAlign: "left" }}>{decode(res.content.rendered.replace(/<[^>]*>?/gm, ''))}</Text>
              </View>

              <View style={{ paddingHorizontal: 12, paddingBottom: 25, paddingTop: 20 }}>
                <TouchableOpacity onPress={() => { navigation.navigate("ServiceDetails", { params: { "sluglink": res.slug } }) }} style={{ marginBottom: 20, borderWidth: 1, padding: 15 }}>
                  <Text style={{ textAlign: "center", fontSize: 15, textAlignVertical: "center", fontFamily: "fontawesome", color: "#000" }}>{t('LEARN MORE')}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {
                   navigation.navigate("ServiceRequest", { Url: res.meta.service_form_url })
                  }}
                  style={{ padding: 15, flexDirection: "row", justifyContent: "center",alignItems:"center", backgroundColor: "#B68A35" }}>
                  <Icons name={"envelope"} size={20} color={"#fff"} style={{ marginRight: 12 }} />
                  <Text style={{ textAlign: "center", fontSize: 15, textAlignVertical: "center", fontFamily: "fontawesome", color: "#fff" }}>{t('SERVICE REQUEST')}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )
        }
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  conatainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    position:"relative",
  },
  dropdown: {
    paddingVertical: 12,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.21,
    shadowRadius: 6.65,
    elevation: 9,

  },

});

export default Service;