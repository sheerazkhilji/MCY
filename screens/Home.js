import React from "react";
import {ActivityIndicator, View, Text, Linking, StyleSheet, Pressable, TouchableOpacity, Image, I18nManager, Alert } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Icons from 'react-native-vector-icons/FontAwesome';
import SliderView from '../Components/SliderView';
import { CustomeTopHeader } from "../navigation/CustomeTopHeader";
import axios from "axios";
import { useTranslation } from 'react-i18next';
const Home = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const [Initiatives, setInitiatives] = React.useState([]);
  const [Categories, setCategories] = React.useState([]);
  const [OnLoader, setOnLoader] = React.useState(false);
  React.useEffect(() => {
     GetAllInitiatives();
  }, []);

  const GetAllCategories = async () => {
    try {
      setOnLoader(true);
      await axios({
        url:"https://mcy.gov.ae/en/wp-json/wp/v2/services/categories",
        method: "GET",
      
      }).then((res) => {
        
        setOnLoader(false);
        
        var categoriesArr = [];
        
        res.data.map(x => {

          // if(x.id==1){

          //  categoriesArr.push({ Id:x.id, label: I18nManager.isRTL ?x.mainServiceNameArabic :x.mainServiceNameEnglish,uri: require("../src/assets/IndexSix.png") })

          // }
          if (x.id == 2) {

            categoriesArr.push({ Id: x.id, label: I18nManager.isRTL ? x.mainServiceNameArabic : x.mainServiceNameEnglish, uri: require("../src/assets/IndexTwo.png") })

          }
          if (x.id == 3) {

            categoriesArr.push({ Id: x.id, label: I18nManager.isRTL ? x.mainServiceNameArabic : x.mainServiceNameEnglish, uri: require("../src/assets/IndexFive.png") })

          }

          if (x.id == 4) {

            categoriesArr.push({ Id: x.id, label: I18nManager.isRTL ? x.mainServiceNameArabic : x.mainServiceNameEnglish, uri: require("../src/assets/IndexOne.png") })

          }

          if (x.id == 5) {

            categoriesArr.push({ Id: x.id, label: I18nManager.isRTL ? x.mainServiceNameArabic : x.mainServiceNameEnglish, uri: require("../src/assets/IndexSix.png") })

          }

          if (x.id == 6) {

            categoriesArr.push({ Id: x.id, label: I18nManager.isRTL ? x.mainServiceNameArabic : x.mainServiceNameEnglish, uri: require("../src/assets/IndexFour.png") })

          }

          if (x.id == 7) {

            categoriesArr.push({ Id: x.id, label: I18nManager.isRTL ? x.mainServiceNameArabic : x.mainServiceNameEnglish, uri: require("../src/assets/indexThree.png") })

          }
        });
        setCategories(categoriesArr);
        
      })
        .catch(function (error) {
          setOnLoader(false);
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
        })
        .finally(function () {
          setOnLoader(false);
        });
    } catch (error) {
      setOnLoader(false);
      console.log('Error', error.message);
    }
  }

  const GetAllInitiatives = async () => {
    try {
      setOnLoader(true);
      await axios({
        url:`https://mcy.gov.ae/${I18nManager.isRTL ? "ar" : "en"}/wp-json/wp/v2/initiatives`,
        method: "GET",
      }).then((res) => {
        setOnLoader(false);
        setInitiatives(res.data);
        GetAllCategories();
      })
        .catch(function (error) {
          setOnLoader(false);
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
        })
        .finally(function () {
          setOnLoader(false);
        });
    } catch (error) {
      setOnLoader(false);
      console.log('Error', error.message);
    }
  }

  const OpenURL = React.useCallback(async (url) => {
    await Linking.openURL(url);
  }, []);

  return (
    <View style={styles.conatainer}>
     
      <CustomeTopHeader />
     
      {OnLoader&&
        <View style={{display:"flex",justifyContent:"center",alignItems:"center",zIndex:1,position:"absolute",left:0,right:0,top:0,bottom:0}}>
         <ActivityIndicator size={50} color={"#B68A35"} shouldRasterizeIOS={true} />
      </View> 
      }
       
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ flex: 1, paddingHorizontal: 15, paddingTop: 20, paddingBottom: 15, backgroundColor: "#b68a340d" }}>
          <Text style={{ fontWeight: "600", fontSize: 25, fontFamily: "fontawesome", marginBottom: 10, color: "#000", textAlign: "left" }}>{t('ABOUT THE MINISTRY')}</Text>
          <Text style={{ textAlign: "left", fontSize: 13, lineHeight: 20, fontFamily: "fontawesome", marginBottom: 10, color: "#000" }}>{t("The Ministry of Culture and Youth works to enrich the cultural ecosystem in the UAE through Supporting the country's cultural, arts and heritage institutions Providing a platform for artistic talent and innovation Promoting cross-cultural dialogues Delivering dynamic productions and experiences that represent the UAE's flourishing and diverse cultural landscape on the national and international levels")}</Text>

          <View style={{ flex: 1, flexDirection: "row", paddingVertical: 20,alignItems:"center"}}>
            <Icons name={"chevron-right"} size={15} color={"#000"} />
            <TouchableOpacity onPress={() => { navigation.navigate("About") }}>
              <Text style={{ textAlignVertical: "center", color: "#000", marginLeft: 5, fontWeight: "600", fontSize: 14, fontFamily: "fontawesome" }}>{t('LEARN MORE')}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ flex: 1, paddingHorizontal: 15, paddingTop: 20, paddingBottom: 0, backgroundColor: "#fff" }}>
          <View style={{ width: "100%" }}>
            <Text style={{ fontWeight: "600", fontSize: 25, color: "#000", fontFamily: "fontawesome", marginBottom: 10, textAlign: "left" }}>{t('Our Initiatives')}</Text>
            {Initiatives && Initiatives.length > 0 &&
              <SliderView Sliderdata={Initiatives} />
            }
            <View style={{ flex: 1, flexDirection: "row", paddingTop: 20, paddingBottom: 30,alignItems:"center" }}>
              <Icons name={"chevron-right"} size={15} color={"#000"} />
              <TouchableOpacity onPress={() => { navigation.navigate(I18nManager.isRTL ? "مبادراتنا" : "Our Initiatives") }}>
                <Text style={{ textAlignVertical: "center", color: "#000", marginLeft: 5, fontWeight: "600", fontSize: 14, fontFamily: "fontawesome" }}>{t('READ MORE')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={{ flex: 1, paddingHorizontal: 15, paddingVertical: 20, backgroundColor: "#b68a340d" }}>
          <View style={{ width: "100%" }}>
            <Text style={{ fontWeight: "600", fontSize: 25, color: "#000", fontFamily: "fontawesome", marginBottom: 10, textAlign: "left" }}>{t('SERVICES')}</Text>
            <Text style={{ textAlign: "justify", fontSize: 14, lineHeight: 25, fontFamily: "fontawesome", marginBottom: 20, color: "#000", textAlign: "left" }}>{t('We aim to provide the best services to enhance our role in promoting and developing the UAE’s cultural economy and to establish our leadership in the cultural and knowledge sector.')}</Text>
          </View>

          {Categories && Categories.length > 0 &&
            Categories.map((res, i) =>
              <View key={i} style={{
                flex: 1, flexDirection: "row", marginBottom: 20, backgroundColor: "#fff", height: 50, padding: 10, borderRadius: 3, shadowColor: 'black', shadowOpacity: 0.26, shadowOffset: { width: 0, height: 2 }, shadowRadius: 3, elevation: 1, backgroundColor: 'white', alignItems: "center"
              }}>
                <Image source={res.uri} style={{ width: 25, height: 30, aspectRatio: 1 }} />
                <TouchableOpacity key={i} onPress={() => { navigation.navigate(I18nManager.isRTL ? "الخدمات" : 'Services', { screen: 'Service', params: { ServicesCategoryId: res.Id } }) }}>
                  <Text numberOfLines={1} style={{ width: 255, marginHorizontal: 10, textAlignVertical: "center", color: "#000", fontWeight: "600", fontSize: 14, fontFamily: "fontawesome", textAlign: "left" }}>{res.label}</Text>
                </TouchableOpacity>
              </View>)}
        </View>
    
        <View style={styles.FooterImage}>

          <Pressable onPress={() => OpenURL(I18nManager.isRTL ? "https://171.ae/ar/?lang=ar" : "https://171.ae/en/?lang=en")}>
            <Image style={{ width: "100%", height: 180, marginBottom: 10 }} resizeMode="cover" source={require('../src/assets/Tawasul.jpeg')} />
          </Pressable>

          <View style={{ borderTopWidth: 1, borderTopColor: "#000", marginHorizontal: 10, flexDirection: "row", justifyContent: "space-around", alignItems: "center" }}>

            <TouchableOpacity style={{ marginTop: 10, flex: 1 }} onPress={() => { OpenURL('tel:171') }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Icons name="phone" size={20} color={"#fff"} style={{ backgroundColor: "#1da653", padding: 6, borderRadius: 5 }} />
                <Text style={{ textAlignVertical: "center", marginLeft: 10, color: "#000", fontWeight: "700", fontSize: 20, fontFamily: "fontawesome" }}>171</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={{ marginTop: 10, flex: 1 }} onPress={() => { OpenURL('https://api.whatsapp.com/send/?phone=97147771777&text&type=phone_num') }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Icons name="whatsapp" size={20} color={"#fff"} style={{ backgroundColor: "#1da653", padding: 6, borderRadius: 5 }} />
                <Text style={{ textAlignVertical: "center", marginLeft: 10, color: "#000", fontWeight: "700", fontSize: 20, fontFamily: "fontawesome" }}>04 7771777</Text>
              </View>
            </TouchableOpacity>

          </View>

        </View>
      </ScrollView>
      <View style={{ position: "absolute", bottom: 15, right: 20 }}>
        <TouchableOpacity style={{ backgroundColor: "#B68A35", padding: 12, borderRadius: 50 }} onPress={() => { navigation.navigate("ChatBot") }}>
          <Image style={{ width: 35, height: 35 }} resizeMode="contain" source={require('../src/assets/chat.png')} />
        </TouchableOpacity>
      </View>
    </View>
  )
};

const styles = StyleSheet.create({
  conatainer: {
    flex: 1,
    backgroundColor: "#fff",
    position: "relative"
  },
  FooterImage: {
    flex: 1,
    marginBottom: 20,
    backgroundColor: "#fff",
  },
});

export default Home;