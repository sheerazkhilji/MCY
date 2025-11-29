import React from "react";
import {RefreshControl,Alert, View,FlatList,SafeAreaView, StyleSheet, Text,TouchableOpacity,TextInput,Pressable,I18nManager} from "react-native";
import Icons from 'react-native-vector-icons/FontAwesome';
import {CustomeTopHeader} from "../navigation/CustomeTopHeader";
import RBSheet from "react-native-raw-bottom-sheet";
import axios from "axios";
import {useTranslation} from 'react-i18next';
import DatePicker from 'react-native-date-picker';
import DropDownPicker from 'react-native-dropdown-picker';
import moment from "moment";
import 'moment/locale/ar-sa';
const AdvancedSearch = ({navigation}) => {
const [refreshing, setRefreshing] = React.useState(false);
const [FromDateOpen, setFromDateOpen] = React.useState(false);
const [FromDate, setFromDate] = React.useState("");
const [ToDateOpen, setToDateOpen] = React.useState(false);
const [ToDate ,setToDate] = React.useState("");
const [ActiveLoader, setActiveLoader] = React.useState(false);
const FilterSearchBarrefRBSheet = React.useRef();
const [ResultCount, setResultCount] = React.useState('0');
const [data, setData] = React.useState([]);
const {t, i18n} = useTranslation();
  
  //------Emirates------\\
  const [ddlEmiratesopen,  setddlEmiratesopen] = React.useState(false);
  const [ddlEmiratesitems, setddlEmiratesitems] = React.useState([
  {label:t("Abu Dahabi"), value:"abu-dhabi"},
  {label:t("Dubai"), value:"dubai"},
  {label:t("Ras Al Khaimah"), value:"ras-al-alkhaimah"},
  {label:t("Umm Al Quwain"), value:"umm-al-quwain"},
  {label:t("Sharjah"), value:"sharjah"},
  {label:t("Fujairah"), value:"fujairah"},
  {label:t("Ajman"), value:"ajman"}]);
  const [ddlEmiratesValue, setddlEmiratesValue] = React.useState('-1');
  //------Emirates------\\
  //------EventType------\\
  const [EventTypeopen,  setEventTypeopen] = React.useState(false);
  const [EventTypeitems, setEventTypeitems] = React.useState([{label:t("Upcoming"), value:"upcoming"},{label:t("Previous"), value:"previous"}]);
  const [EventTypeValue, setEventTypeValue] = React.useState(null);
   //------EventType------\\
 
   function toTimestamp(strDate)
   {
    if(strDate==""||strDate=='')
    {
      return 0;
    }
    else{
      var datum = Date.parse(strDate);
      return datum/1000;
    }

  }

  React.useEffect(() => {
    let IsMounted=true; 
    if(IsMounted)
    {
    I18nManager.isRTL?moment.locale('ar-sa'):moment.locale('en');
    fetchData();
    }
    return(()=>{
      IsMounted=false;
    })
  }, []);

  const ApplyFilter=()=>{
    FilterSearchBarrefRBSheet.current.close();
    fetchData();
  }

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchData();
 }, [0]);

  const fetchData = async () => {
  
    setActiveLoader(true);

    var filters_="";
        var event_type = EventTypeValue;
        var event_from = FromDate;
          if(event_from!=""){	
          event_from = new Date(event_from); 
          event_from =(event_from.getMonth()+1)+'/'+event_from.getDate()+'/'+ event_from.getFullYear();
          event_from =toTimestamp(event_from); 
          
          }

          var event_to = ToDate;
          if(event_to!=""){	
          event_to =new Date(event_to);
          event_to =(event_to.getMonth()+1)+'/'+event_to.getDate()+'/'+ event_to.getFullYear();
          event_to =toTimestamp(event_to); 

        }
        
        var today = new Date();
        var date =(today.getMonth()+1)+'/'+today.getDate()+'/'+ today.getFullYear();
        var time_=  toTimestamp(date);

        if(event_from != "" && event_to == ""){
          
          filters_ ='event_start_ts >= 0  AND  event_start_ts>='+event_from+'';
        }
        if(event_from == "" && event_to != ""){
        
          filters_ ='event_start_ts >= 0  AND  event_start_ts<='+event_to+'';
        }else if(event_from != "" && event_to != ""){
          filters_ ='event_start_ts > 0  AND  event_start_ts>='+event_from + ' AND event_start_ts<='+event_to+'';
        }

        if(event_from == "" && event_to == ""){
          if(event_type=="all"){
        
            filters_ ='event_start_ts >= 0';
          }
          if(event_type=="previous"){
            filters_ ='event_start_ts < '+time_+'';
          }
          if(event_type=="upcoming"){
            filters_ ='event_start_ts > '+time_+'';
          }
      }

        if(ddlEmiratesValue!="-1")
        {
        if(filters_!="")
        filters_=  filters_  + ' AND emirate:'+ddlEmiratesValue+'';
        else
        filters_ ='emirate:'+ddlEmiratesValue+'';
        }
        var data="";

        if(filters_!="")
        {
        data=JSON.stringify({"params":`filters=${filters_}&hitsPerPage=1000&query=`})

        }else{

        data=JSON.stringify({"params":`hitsPerPage=1000&query=`})
        }

     await axios({
      method: 'post',
      url:`https://8uqg63lmug-dsn.algolia.net/1/indexes/MCKDBETA${I18nManager.isRTL?"AR":"EN"}searchable_posts/query`,
      headers: { 
        'x-algolia-application-id': '8UQG63LMUG', 
        'x-algolia-api-key': '54718c1991e57d0119475d559ba76d3c', 
        'Content-Type': 'application/json'
      },
      data:data
     })
    .then(function (response) {
      setData(response.data.hits);
      response.data.hits.length>0?setResultCount(response.data.hitsPerPage):setResultCount(0);
      setActiveLoader(false);
      setRefreshing(false);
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
            {text: 'OK', onPress: () => console.log('OK Pressed')},  
        ]  
    );  
    });
  };

  return (
    <SafeAreaView style={styles.container}>
       <CustomeTopHeader/>
       <View style={{display:"flex",flexDirection:"row",justifyContent:"space-between",paddingHorizontal:20,paddingVertical:15,backgroundColor:"#F5F5F5"}}>
       <Icons name={"search"} size={20} color={"#B68A35"} />
       <TouchableOpacity  onPress={()=>{FilterSearchBarrefRBSheet.current.open()}} style={{padding:2,justifyContent:"center"}}>
            <Text style={{textAlign:"center",fontSize:14,textAlignVertical:"center",fontFamily:"fontawesome",color:"#B68A35"}}>{t('ADVANCED SEARCH')}</Text>
         </TouchableOpacity>
       </View>
       <View style={{paddingHorizontal:20,paddingVertical:20}}>
        <Text  style={{fontSize:25,fontFamily:"fontawesome",color:"#000",textAlign:"left"}}>{ResultCount}{" "}{t('Result for ""')}</Text>
      </View>
      <FlatList
          data={data}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              style={{flex:1}}
            />
           }
           keyExtractor={(item) => item.post_id}
           renderItem={({item}) => (        
           <TouchableOpacity onPress={()=>{
            if(data.post_type=="services")
            {
            try
            {
             var sluglink=item.permalink.split("/services/")[1].split('/')[0];
             navigation.navigate("ServiceDetails",{params:{"sluglink":sluglink}})
            }
            catch(error)
            {
              console.log(error.message);
            }
            }
            else if(item.post_type=="events")
            {
               navigation.navigate("SubEvent",{"Data":item})
            }
            else if(item.post_type=="news")
            {
              navigation.navigate("SubNews",{"Data":item})
            }
            else{
             navigation.navigate("PageWebView",{params:{"Url_Link":item.permalink}})
            }
         
            }} style={{paddingHorizontal:20,paddingVertical:20,borderBottomColor: '#d2d2d2',borderBottomWidth:.5,}}>
            <View>
            <Text numberOfLines={1} style={{fontSize:20, color:"#B68A35",fontFamily:"fontawesome",marginBottom:10,textAlign:"left"}}>{item.post_title}</Text>
            <Text numberOfLines={2} style={{fontSize:16, color:"#000",fontFamily:"fontawesome",textAlign:"left"}}>{item.content}</Text>
            </View>
            </TouchableOpacity>
         
         )}
        />

      <RBSheet
          ref={FilterSearchBarrefRBSheet}
          height={400}
          openDuration={250}
          closeOnDragDown={true}
          closeOnPressMask={false}
          customStyles={{
          draggableIcon: {
            backgroundColor: "#000"
          }
        }}
        >

        <View style={{paddingHorizontal:15,paddingVertical:5}}>
         <Text style={{color:"#000",fontSize:25,fontFamily:"fontawesome",textAlign:"left"}}>{t('Advanced Search')}</Text>
        </View>

        <View style={{display:"flex",flexDirection:"row",justifyContent:"space-between",paddingHorizontal:15,paddingVertical:15}}>
        <View style={{flex:1,marginRight:5,zIndex:1}}>
        <Text style={{color:"#000",fontSize:16,fontFamily:"fontawesome",marginBottom:10,textAlign:"left"}}>{t("From")}</Text>
        <Pressable style={[{height:40,padding:10,borderWidth:1,borderColor:"#d1d1d1",textAlign:"left"}]} onPress={()=>{setFromDateOpen(true)}}>
        <Text style={{color:"#000",fontSize:16,fontFamily:"fontawesome",textAlign:"left"}}>{FromDate==""?"":moment(FromDate).format("DD MMM YYYY")}</Text>
        </Pressable>
         <DatePicker
            modal
            mode="date"
            locale={I18nManager.isRTL?'ar':'en'}
            open={FromDateOpen}
            date={FromDate==""?new Date():new Date(FromDate)}
            onConfirm={(val) => {
             setFromDateOpen(false)
             setFromDate(val);
            }}
            onCancel={() => {
             setFromDateOpen(false)
            }}
          />
        </View>
        
        <View style={{flex:1,marginLeft:5}}>
        <Text style={{color:"#000",fontSize:16,fontFamily:"fontawesome",marginBottom:10,textAlign:"left"}}>{t("To")}</Text>
        <Pressable style={[{height:40,padding:10,borderWidth:1,borderColor:"#d1d1d1",textAlign:"left"}]} onPress={()=>{setToDateOpen(true)}}>
        <Text style={{color:"#000",fontSize:16,fontFamily:"fontawesome",textAlign:"left"}}>{ToDate==""?"":moment(ToDate).format("DD MMM YYYY")}</Text>
        </Pressable>
         <DatePicker
            modal
            mode="date"
            locale={I18nManager.isRTL?'ar':'en'}
            open={ToDateOpen}
            date={ToDate==""?new Date():new Date(ToDate)}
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

        <View style={{paddingHorizontal:15,zIndex:1}}>
        <DropDownPicker
              open={ddlEmiratesopen}
              value={ddlEmiratesValue}
              dropDownDirection={"TOP"}
              items={ddlEmiratesitems}
              setOpen={setddlEmiratesopen}
              setValue={setddlEmiratesValue}
              setItems={setddlEmiratesitems}
              onChangeValue={item=>{setddlEmiratesValue(item)}}
              maxHeight={250}
              listMode="SCROLLVIEW" 
              textStyle={{textAlignVertical:"center",textAlign:"left"}}
              placeholder={t("Emirate")}
              listItemContainerStyle={{marginBottom:10}}
              style={{borderRadius:0,marginBottom:15,borderColor:"#ced4da",backgroundColor:"#f5f5f5"}} 
            />
        </View>

        <View style={{paddingHorizontal:15,zIndex:1}}>
        <DropDownPicker
              open={EventTypeopen}
              value={EventTypeValue}
              dropDownDirection={"BOTTOM"}
              items={EventTypeitems}
              setOpen={setEventTypeopen}
              setValue={setEventTypeValue}
              setItems={setEventTypeitems}
              onChangeValue={item=>{setEventTypeValue(item)}}
              maxHeight={250}
              listMode="SCROLLVIEW" 
              textStyle={{textAlignVertical:"center",textAlign:"left"}}
              placeholder={t("Event Type")}
              listItemContainerStyle={{marginBottom:10}}
              style={{borderRadius:0,marginBottom:15,borderColor:"#ced4da",backgroundColor:"#f5f5f5"}} 
             
            />
        </View>
        
        <View style={{marginHorizontal:15,marginVertical:10}}>
        <Pressable style={[{padding:15,backgroundColor:"#B68A35",justifyContent:"center",alignItems:"center"}]} onPress={() =>{ApplyFilter()}} android_ripple={{ color: '#d2d2d2'}}>
        <Text style={{color:"#fff",fontSize:16,fontFamily:"fontawesome"}}>{t('Apply Search')}</Text>
        </Pressable>
        </View>

      </RBSheet>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:"#fff"
  },
dropdown: {
  height: 50,
  width: "100%",
  borderWidth:1,borderColor:"#ced4da",
  paddingHorizontal:10,
  marginBottom:15,
  backgroundColor:"#f5f5f5"

},
imageStyle: {
  width: 25,
  height: 25,
},
selectedTextStyle: {
  fontSize: 16,
  marginLeft:10,
  color:"#000",
},
iconStyle: {
  width: 25,
  height: 25,
},
});

export default AdvancedSearch;