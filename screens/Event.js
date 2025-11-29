import React from "react";
import {ActivityIndicator, RefreshControl, FlatList, View, SafeAreaView, Alert, Text, StyleSheet, TouchableOpacity, Image, Pressable, TextInput, I18nManager } from "react-native";
import { CustomeTopHeader } from "../navigation/CustomeTopHeader";
import Icons from 'react-native-vector-icons/FontAwesome';
import axios from "axios";
import moment from "moment";
import 'moment/locale/ar-sa';
import RBSheet from "react-native-raw-bottom-sheet";
import { useTranslation } from 'react-i18next';
import DatePicker from 'react-native-date-picker';
import DropDownPicker from 'react-native-dropdown-picker';
const Event = ({ navigation }) => {
  const [data, setData] = React.useState([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const refRBSheet = React.useRef();
  const { t, i18n } = useTranslation();
  const [ActiveLoader, setActiveLoader] = React.useState(false);
  const [FromDateOpen, setFromDateOpen] = React.useState(false);
  const [FromDate, setFromDate] = React.useState("");
  const [ToDateOpen, setToDateOpen] = React.useState(false);
  const [ToDate, setToDate] = React.useState("");
  //------Emirates------\\
  const [ddlEmiratesopen, setddlEmiratesopen] = React.useState(false);
  const [ddlEmiratesitems, setddlEmiratesitems] = React.useState([
    { label: t("Abu Dahabi"), value: "abu-dhabi" },
    { label: t("Dubai"), value: "dubai" },
    { label: t("Ras Al Khaimah"), value: "ras-al-alkhaimah" },
    { label: t("Umm Al Quwain"), value: "umm-al-quwain" },
    { label: t("Sharjah"), value: "sharjah" },
    { label: t("Fujairah"), value: "fujairah" },
    { label: t("Ajman"), value: "ajman" }]);
  const [ddlEmiratesValue, setddlEmiratesValue] = React.useState('-1');
  //------Emirates------\\
  //------EventType------\\
  const [EventTypeopen, setEventTypeopen] = React.useState(false);
  const [EventTypeitems, setEventTypeitems] = React.useState([{ label: t("Upcoming"), value: "upcoming" }, { label: t("Previous"), value: "previous" }]);
  const [EventTypeValue, setEventTypeValue] = React.useState(null);
  //------EventType------\\


  React.useEffect(() => {
    let IsMounted = true;

    if (IsMounted) {
      I18nManager.isRTL ? moment.locale('ar-sa') : moment.locale('en');
      fetchData();

    }
    return (() => {
      IsMounted = false;
    })

  }, [0]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchData();
  }, [0]);

  function toTimestamp(strDate) {
    if (strDate == "" || strDate == '') {
      return 0;
    }
    else {
      var datum = Date.parse(strDate);
      return datum / 1000;
    }

  }


  const fetchData = async () => {

    setActiveLoader(true);

    var filters_ = "";
    var event_type = EventTypeValue;
    var event_from = FromDate;
    if (event_from != "") {
      event_from = new Date(event_from);
      event_from = (event_from.getMonth() + 1) + '/' + event_from.getDate() + '/' + event_from.getFullYear();
      event_from = toTimestamp(event_from);

    }

    var event_to = ToDate;
    if (event_to != "") {
      event_to = new Date(event_to);
      event_to = (event_to.getMonth() + 1) + '/' + event_to.getDate() + '/' + event_to.getFullYear();
      event_to = toTimestamp(event_to);

    }

    var today = new Date();
    var date = (today.getMonth() + 1) + '/' + today.getDate() + '/' + today.getFullYear();
    var time_ = toTimestamp(date);

    if (event_from != "" && event_to == "") {

      filters_ = 'event_start_ts >= 0  AND  event_start_ts>=' + event_from + '';
    }
    if (event_from == "" && event_to != "") {

      filters_ = 'event_start_ts >= 0  AND  event_start_ts<=' + event_to + '';
    } else if (event_from != "" && event_to != "") {
      filters_ = 'event_start_ts > 0  AND  event_start_ts>=' + event_from + ' AND event_start_ts<=' + event_to + '';
    }

    if (event_from == "" && event_to == "") {
      if (event_type == "all") {

        filters_ = 'event_start_ts >= 0';
      }
      if (event_type == "previous") {
        filters_ = 'event_start_ts < ' + time_ + '';
      }
      if (event_type == "upcoming") {
        filters_ = 'event_start_ts > ' + time_ + '';
      }
    }

    if (ddlEmiratesValue != "-1") {
      if (filters_ != "")
        filters_ = filters_ + ' AND emirate:' + ddlEmiratesValue + '';
      else
        filters_ = 'emirate:' + ddlEmiratesValue + '';
    }
    var data = "";

    if (filters_ != "") {
      data = JSON.stringify({ "params": `filters=${filters_}&hitsPerPage=1000&page=0` })

    } else {

      data = JSON.stringify({ "params": `hitsPerPage=1000&page=0` })
    }

    await axios({
      method: 'post',
      url: `https://8uqg63lmug-dsn.algolia.net/1/indexes/MCKDBETA${I18nManager.isRTL ? "AR" : "EN"}posts_events/query`,
      headers: {
        'x-algolia-application-id': '8UQG63LMUG',
        'x-algolia-api-key': '54718c1991e57d0119475d559ba76d3c',
        'Content-Type': 'application/json'
      },
      data: data

    }).then(function (response) {
      setData(response.data.hits);
      setRefreshing(false);
      setActiveLoader(false);
      setddlEmiratesValue('-1')
      setEventTypeValue(null);
      setFromDate("");
      setToDate("");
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

    fetchData();
  }

  return (

    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff",position:"relative" }}>
      <CustomeTopHeader />
      {ActiveLoader&&
        <View style={{flex:1,justifyContent:"center",alignItems:"center",zIndex:1,position:"absolute",left:0,right:0,top:0,bottom:0}}>
              <ActivityIndicator size={50} color={"#B68A35"} shouldRasterizeIOS={true} />
         </View> 
       }
      <View style={{ alignItems: "center", paddingHorizontal: 15, paddingVertical: 5, marginTop: 15, borderBottomColor: "#d2d2d2", borderBottomWidth: .5, display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
        <View>
          <Text style={{ fontWeight: "600", fontSize: 35, marginBottom: 10, color: "#000", textAlign: "left" }}>{t('Events')}</Text>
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
            <Pressable onPress={() => { navigation.navigate("SubEvent", { "Data": item }) }}>
              <View style={styles.view}>
                <Image resizeMode="cover" style={{ backgroundColor: "#B68A35", width: '100%', height: 250, marginBottom: 20 }} source={{ uri: String(item.thumbnails.full.url) }} />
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
                  <Text numberOfLines={3} style={{ fontSize: 15, color: "#000", textAlign: "left" }}>{item.content}</Text>
                </View>

                <View style={{ flex: 1, flexDirection: "row", paddingBottom: 20, paddingHorizontal: 20,alignItems:"center"}}>
                  <Icons name={"chevron-right"} size={15} color={"#000"} />
                  <TouchableOpacity onPress={() => { navigation.navigate("SubEvent", { "Data": item }) }}>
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
        height={500}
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
          <Text style={{ color: "#000", fontSize: 20, paddingTop: 10, textAlign: "left" }}>{t("FILTER")}</Text>
        </View>

        <View style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 15, paddingVertical: 15 }}>

          <View style={{ flex: 1, marginRight: 5 }}>
            <Pressable onPress={() => { setFromDateOpen(true) }} pointerEvents={"box-only"}>
              <TextInput style={{ textAlign: I18nManager.isRTL ? "right" : "left", position: "relative", zIndex: 1, borderWidth: 1, borderColor: "#ced4da", padding: 8, backgroundColor: "#f5f5f5", borderRadius: 1, color: "#000" }}
                value={FromDate == "" ? "" : moment(FromDate).format("DD MMM YYYY")}
                editable={false}
                placeholder={t("From")} />
            </Pressable>
            <DatePicker
              modal
              mode="date"
              locale={I18nManager.isRTL ? 'ar' : 'en'}
              open={FromDateOpen}
              date={FromDate == "" ? new Date() : new Date(FromDate)}
              onConfirm={(val) => {
                setFromDateOpen(false)
                setFromDate(val);
              }}
              onCancel={() => {
                setFromDateOpen(false)
              }}
            />
          </View>

          <View style={{ flex: 1, marginLeft: 5 }}>
            <Pressable onPress={() => { setToDateOpen(true) }} pointerEvents={"box-only"}>
              <TextInput style={{ textAlign: I18nManager.isRTL ? "right" : "left", position: "relative", zIndex: 1, borderWidth: 1, borderColor: "#ced4da", padding: 8, backgroundColor: "#f5f5f5", borderRadius: 1, color: "#000" }}
                value={ToDate == "" ? "" : moment(ToDate).format("DD MMM YYYY")}
                editable={false}
                placeholder={t("To")} />
            </Pressable>
            <DatePicker
              modal
              mode="date"
              locale={I18nManager.isRTL ? 'ar' : 'en'}
              open={ToDateOpen}
              date={ToDate == "" ? new Date() : new Date(ToDate)}
              onConfirm={(val) => {
                setToDateOpen(false)
                setToDate(val);
              }}
              onCancel={() => {
                setToDateOpen(false)
              }}
            />
          </View>

        </View>

        <View style={{ paddingHorizontal: 15, zIndex: 3 }}>
          <DropDownPicker
            open={ddlEmiratesopen}
            value={ddlEmiratesValue}
            dropDownDirection={"BOTTOM"}
            items={ddlEmiratesitems}
            setOpen={setddlEmiratesopen}
            setValue={setddlEmiratesValue}
            setItems={setddlEmiratesitems}
            onChangeValue={item => { setddlEmiratesValue(item) }}
            maxHeight={250}
            listMode="SCROLLVIEW"
            textStyle={{ textAlignVertical: "center", textAlign: "left" }}
            placeholder={t("Emirate")}
            listItemContainerStyle={{ marginBottom: 10 }}
            zIndex={3000}
            zIndexInverse={3000}
            style={{ borderRadius: 0, marginBottom: 15, borderColor: "#ced4da", backgroundColor: "#f5f5f5" }}
          />
        </View>

        <View style={{ paddingHorizontal: 15, zIndex: 2 }}>
          <DropDownPicker
            open={EventTypeopen}
            value={EventTypeValue}
            dropDownDirection={"BOTTOM"}
            items={EventTypeitems}
            setOpen={setEventTypeopen}
            setValue={setEventTypeValue}
            setItems={setEventTypeitems}
            onChangeValue={item => { setEventTypeValue(item) }}
            maxHeight={250}
            listMode="SCROLLVIEW"
            textStyle={{ textAlignVertical: "center", textAlign: "left" }}
            placeholder={t("Event Type")}
            listItemContainerStyle={{ marginBottom: 10 }}
            zIndex={1000}
            zIndexInverse={3000}
            style={{ borderRadius: 0, marginBottom: 15, borderColor: "#ced4da", backgroundColor: "#f5f5f5" }}

          />
        </View>

        <View style={{ marginHorizontal: 15, marginVertical: 10, zIndex: 1 }}>
          <Pressable style={[{ padding: 15, backgroundColor: "#B68A35", justifyContent: "center", alignItems: "center" }]} onPress={() => { ApplyFilter() }} android_ripple={{ color: '#d2d2d2' }}>
            <Text style={{ color: "#fff", fontSize: 16, textAlign: "left" }}>{t("Apply Filter")}</Text>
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
    borderWidth: 0.2,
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
export default Event;