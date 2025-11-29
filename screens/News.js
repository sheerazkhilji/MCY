import React from "react";
import {ActivityIndicator, RefreshControl, FlatList, Alert, View, SafeAreaView, Button, Text, StyleSheet, TouchableOpacity, Image, Pressable, TextInput, I18nManager } from "react-native";
import { CustomeTopHeader } from "../navigation/CustomeTopHeader";
import Icons from 'react-native-vector-icons/FontAwesome';
import axios from "axios";
import moment from "moment";
import 'moment/locale/ar-sa';
import RBSheet from "react-native-raw-bottom-sheet";
import { useTranslation } from 'react-i18next';
import DatePicker from 'react-native-date-picker';
const News = ({ navigation }) => {
  const [ActiveLoader, setActiveLoader] = React.useState(false);
  const [data, setData] = React.useState([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const refRBSheet = React.useRef();
  const { t, i18n } = useTranslation();
  const [FromDateOpen, setFromDateOpen] = React.useState(false);
  const [FromDate, setFromDate] = React.useState(moment(new Date(moment().toDate())).format("YYYY-MM-DD"));
  const [ToDateOpen, setToDateOpen] = React.useState(false);
  const [ToDate, setToDate] = React.useState(moment(new Date(moment(new Date(),"YYYY-MM-DD").add(5, 'days'))));
  
  React.useEffect(() => {
    let IsMounted = true;
    if (IsMounted) {
    I18nManager.isRTL ? moment.locale('ar-sa') : moment.locale('en');
    fetchData();
   }
    return (() => {
      IsMounted = false;
    })
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchData();
  }, []);

  function toTimestamp(strDate) {
 
      var datum = Date.parse(strDate);

      return datum / 1000;
    
  }

  const fetchData = async () => {

    setActiveLoader(true);

    await axios({
      method: 'post',
      url: `https://8uqg63lmug-dsn.algolia.net/1/indexes/MCKDBETA${I18nManager.isRTL ? "AR" : "EN"}posts_news/query`,
      headers: {
        'x-algolia-application-id': '8UQG63LMUG',
        'x-algolia-api-key': '54718c1991e57d0119475d559ba76d3c',
        'Content-Type': 'application/json'
      },
      data:JSON.stringify({ "params": "hitsPerPage=1000&page=0" })
    })
      .then(function (response) {
        setData(response.data.hits);
        setRefreshing(false);
        setActiveLoader(false);
      })
      .catch(function (error) {
        setActiveLoader(false);
        Alert.alert(
          'Oops!',
          error.message,
          [
            { text: 'OK', onPress: () => console.log('OK Pressed') },
          ]
        );
      });
  };

 const ApplyFilter = () => {
   
    refRBSheet.current.close();
   
    FetchDataFilterByDate();
}

  const FetchDataFilterByDate = async () => {

    setActiveLoader(true);

    await axios({
      method: 'post',
      url: `https://8uqg63lmug-dsn.algolia.net/1/indexes/MCKDBETA${I18nManager.isRTL ? "AR" : "EN"}posts_news/query`,
      headers: {
        'x-algolia-application-id': '8UQG63LMUG',
        'x-algolia-api-key': '54718c1991e57d0119475d559ba76d3c',
        'Content-Type': 'application/json'
      },
      data:JSON.stringify({"params":`query=&filters=post_date > 0 AND post_date>=${toTimestamp(FromDate)} AND post_date<=${toTimestamp(ToDate)} &hitsPerPage=20&page=0`})
    })
      .then(function (response) {
        setData(response.data.hits);
        setRefreshing(false);
        setActiveLoader(false);
      })
      .catch(function (error) {
        setActiveLoader(false);
        Alert.alert(
          'Oops!',
          error.message,
          [
            { text: 'OK', onPress: () => console.log('OK Pressed') },
          ]
        );
      });
  };

const NULL_CHEKER=(val)=>{

  if(val==0||val=="0"||val==undefined||val=="undefine"||val==null||val=="null"||val==""||val==''){

    return "/";
  }
  else{
   return val;
  }
}
  return (

    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff",position:"relative" }}>
      <CustomeTopHeader />
      {ActiveLoader&&
        <View style={{flex:1,justifyContent:"center",alignItems:"center",zIndex:1,position:"absolute",left:0,right:0,top:0,bottom:0}}>
              <ActivityIndicator size={50} color={"#B68A35"} shouldRasterizeIOS={true} />
         </View> 
       }
       <View style={{ borderBottomWidth: .5, borderBottomColor: "#d2d2d2", paddingHorizontal: 15, paddingVertical: 5, marginVertical: 5, display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <View>
          <Text style={{ fontWeight: "600", fontSize: 35, marginBottom: 10, color: "#000", textAlign: "left" }}>{t('News')}</Text>
        </View>
        <View>
          <TouchableOpacity onPress={() => { refRBSheet.current.open() }} style={{ padding: 2, justifyContent: "center" }}>
            <Text style={{ textAlign: "center", fontSize: 18, textAlignVertical: "center", color: "#B68A35" }}>{t('FILTER')}</Text>
          </TouchableOpacity>
        </View>
       </View>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={data}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            style={{ flex: 1 }}
          />
        }
        keyExtractor={(item) => item.post_id}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: 15, paddingBottom: 15 }}>
            <Pressable onPress={() => { navigation.navigate("SubNews", { "Data": item }) }}>
              <View style={styles.view}>
                <Image resizeMode="cover" style={{ backgroundColor: "#B68A35", width: '100%', height: 250, marginBottom: 20 }} source={{ uri:NULL_CHEKER(item.thumbnails.full.url )}} />
                <View style={{ flex: 1, flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20 }}>
                  <View style={{ paddingRight: 22 }}>
                    <Text style={{ fontSize: 20, color: "#B68A35", textAlign: "center" }}>{moment.unix(item.post_date).format("MMM").toUpperCase()}</Text>
                    <Text style={{ fontSize: 25, color: "#000", textAlign: "center" }}>{moment.unix(item.post_date).format("DD")}</Text>
                    <Text style={{ fontSize: 16, color: "#c4c4c4", textAlign: "center" }}>{moment.unix(item.post_date).format("YYYY")}</Text>
                  </View>
                  <View>
                    <Text style={{ width: 230, fontSize: 22, fontWeight: "500", color: "#000", textAlign: "left" }}>{item.post_title}</Text>
                  </View>
                </View>
                <View style={{ paddingHorizontal: 20, paddingVertical: 20 }}>
                  <Text numberOfLines={3} style={{ textAlign: "left", fontSize: 15, color: "#000" }}>{item.content}</Text>
                </View>

                <View style={{ flex: 1, flexDirection: "row", paddingBottom: 20, paddingHorizontal: 20,alignItems:"center" }}>
                  <Icons name={"chevron-right"} size={15} color={"#000"} />
                  <TouchableOpacity onPress={() => { navigation.navigate("SubNews", { "Data": item }) }}>
                    <Text style={{ textAlignVertical: "center", textAlign: "left", color: "#000", marginLeft: 5, fontWeight: "600", fontSize: 14 }}>{t('READ MORE')}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Pressable>
          </View>
        )}
      />

      <RBSheet
        ref={refRBSheet}
        height={250}
        openDuration={250}
        closeOnDragDown={true}
        closeOnPressMask={false}
        customStyles={{
          draggableIcon: {
            backgroundColor: "#000"
          }
        }}
      >

        <View style={{ paddingHorizontal: 15, paddingVertical: 5 }}>
          <Text style={{ color: "#000", fontSize: 20, paddingTop: 10, textAlign: "left" }}>{t('FILTER')}</Text>
        </View>
        <View style={{ display: 'flex', flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 15, paddingVertical: 15 }}>


          <Pressable onPress={() => setFromDateOpen(true)} style={{ flex: 1, marginRight: 5 }}>

            <View pointerEvents="none">
              <TextInput style={{ textAlign: I18nManager.isRTL ? "right" : "left", position: "relative", zIndex: 1, borderWidth: 1, borderColor: "#ced4da", padding: 8, backgroundColor: "#f5f5f5", borderRadius: 1, color: "#000" }}
                value={moment(FromDate).format("DD MMM YYYY")}
                editable={false}
                placeholder={t("From")} />
                <DatePicker
                  modal
                  mode="date"
                  open={FromDateOpen}
                  date={new Date(FromDate)}
                  locale={I18nManager.isRTL ? 'ar' : 'en'}
                  onConfirm={(val) => {
                    setFromDateOpen(false);
                    setFromDate(val);
                  }}
                  onCancel={() => {
                    setFromDateOpen(false)
                  }}
                />
            </View>
          </Pressable>

          <Pressable onPress={() => { setToDateOpen(true) }} style={{ flex: 1, marginRight: 5 }}>

            <View pointerEvents="none">

              <TextInput style={{ textAlign: I18nManager.isRTL ? "right" : "left", position: "relative", zIndex: 1, borderWidth: 1, borderColor: "#ced4da", padding: 8, backgroundColor: "#f5f5f5", borderRadius: 1, color: "#000" }}
                value={moment(ToDate).format("DD MMM YYYY")}
                editable={false}
                placeholder={t("To")} />
              <DatePicker
                modal
                mode="date"
                open={ToDateOpen}
                 date={new Date(ToDate)}
                locale={I18nManager.isRTL ? 'ar' : 'en'}
                onConfirm={(val) => {
                  setToDateOpen(false)
                  setToDate(val);
                }}
                onCancel={() => {
                  setToDateOpen(false)
                }}
              />
            </View>
          </Pressable>


        </View>
        <View style={{ marginHorizontal: 15, marginVertical: 10 }}>
          <Pressable style={[{ padding: 15, backgroundColor: "#B68A35", justifyContent: "center", alignItems: "center" }]} onPress={() => { ApplyFilter() }} android_ripple={{ color: '#d2d2d2' }}>
            <Text style={{ color: "#fff", fontSize: 16, textAlign: "left" }}>{t('Apply Filter')}</Text>
          </Pressable>

        </View>

      </RBSheet>
    </SafeAreaView>

  )
};




const styles = StyleSheet.create({
  view: {
    marginTop: 20,
    backgroundColor: '#fff',
    width: "100%",
    height: 'auto',
    borderRadius: 5,
    position: "relative",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,

  }
});
export default News;