import React from "react";
import {Share,Linking, View, StyleSheet, Text,TouchableOpacity,Image,ScrollView,Dimensions } from "react-native";
import Icons from 'react-native-vector-icons/FontAwesome';
import {CustomeTopHeader} from "../navigation/CustomeTopHeader";
import moment from "moment";
import MapView, { Marker,PROVIDER_GOOGLE } from 'react-native-maps';
const SubEvent = ({route,navigation}) => {
  const customStyle = [
    {
      elementType: 'geometry',
      stylers: [
        {
          color: '#242f3e',
        },
      ],
    },
    {
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#ffb606',
        },
      ],
    },
    {
      elementType: 'labels.text.stroke',
      stylers: [
        {
          color: '#242f3e',
        },
      ],
    },
    {
      featureType: 'administrative.locality',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#ffb606',
        },
      ],
    },
    {
      featureType: 'poi',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#d59563',
        },
      ],
    },
    {
      featureType: 'poi.park',
      elementType: 'geometry',
      stylers: [
        {
          color: '#263c3f',
        },
      ],
    },
    {
      featureType: 'poi.park',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#00ff00',
        },
      ],
    },
    {
      featureType: 'road',
      elementType: 'geometry',
      stylers: [
        {
          color: '#38414e',
        },
      ],
    },
    {
      featureType: 'road',
      elementType: 'geometry.stroke',
      stylers: [
        {
          color: '#212a37',
        },
      ],
    },
    {
      featureType: 'road',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#9ca5b3',
        },
      ],
    },
    {
      featureType: 'road.highway',
      elementType: 'geometry',
      stylers: [
        {
          color: '#746855',
        },
      ],
    },
    {
      featureType: 'road.highway',
      elementType: 'geometry.stroke',
      stylers: [
        {
          color: '#1f2835',
        },
      ],
    },
    {
      featureType: 'road.highway',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#f3d19c',
        },
      ],
    },
    {
      featureType: 'transit',
      elementType: 'geometry',
      stylers: [
        {
          color: '#2f3948',
        },
      ],
    },
    {
      featureType: 'transit.station',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#d59563',
        },
      ],
    },
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [
        {
          color: '#17263c',
        },
      ],
    },
    {
      featureType: 'water',
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#515c6d',
        },
      ],
    },
    {
      featureType: 'water',
      elementType: 'labels.text.stroke',
      stylers: [
        {
          color: '#17263c',
        },
      ],
    },
  ];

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
       <Text style={{color:"#000",fontWeight:"600",fontSize:32,paddingBottom:12}}>{route.params.Data.post_title}</Text>
      
       <Text style={{paddingBottom:25,color:"#000",fontWeight:"600", fontSize:14.60,lineHeight:20,textAlign:"left"}}>{route.params.Data.content.split('\n')}</Text>
      <View style={{flex:1,flexDirection:"row",justifyContent:"space-between",paddingVertical:15,borderBottomWidth:0.2,borderBottomColor:"#d2d2d2"}}>
        <Text style={{color:"#B68A35",fontWeight:"600",fontSize:16}}>DATE</Text>
        <Text>{moment.unix(route.params.Data.event_start_ts).format("MMMM DD,YYYY")}</Text>
      </View>
      <View style={{flex:1,flexDirection:"row",justifyContent:"space-between",paddingVertical:15,borderBottomWidth:0.2,borderBottomColor:"#d2d2d2"}}>
        <Text style={{color:"#B68A35",fontWeight:"600",fontSize:16}}>TIME</Text>
        <Text>10:00 am</Text>
      </View>
      <View style={{flex:1,flexDirection:"row",justifyContent:"space-between",paddingVertical:15}}>
        <Text style={{color:"#B68A35",fontWeight:"600",fontSize:16}}>ORGANIZER</Text>
        <Text>{route.params.Data.organizer}</Text>
      </View>
      </View>

       <View style={styles.container}>
     <MapView
       //provider={PROVIDER_GOOGLE}
       style={styles.map}
       userLocationCalloutEnabled={true}
       customMapStyle={customStyle}
       region={{
         latitude: route.params.Data._geoloc.lat,
         longitude: route.params.Data._geoloc.lng,
         latitudeDelta: 0.1,
         longitudeDelta: 0.1,
       }}
     >
      <Marker
        coordinate={{latitude:route.params.Data._geoloc.lat, longitude: route.params.Data._geoloc.lng}}
        pinColor={"#B68A35"}
        title={route.params.Data.post_title}
      />
     </MapView>
      <View style={{position:"absolute",bottom:0,width:"100%",height:40,backgroundColor:"#f5f5f5",flexDirection:"row",justifyContent:"space-around",alignItems:"center"}}>
        <Text>LONGITUDE{" "} {route.params.Data._geoloc.lng}</Text>
        <Text>LATITUDE{" "} {route.params.Data._geoloc.lat}</Text>
      </View>
   </View> 

    <View style={{paddingHorizontal:20}}>
      <TouchableOpacity onPress={()=>{onShare(route.params.Data.permalink)}} style={{padding:15,flexDirection:"row",justifyContent:"center",borderWidth:1}}>
        <Icons name={"share-alt"} size={22} color={"#000"} style={{marginRight:12}}/>
        <Text style={{textAlign:"center",fontSize:16,textAlignVertical:"center",color:"#000"}}>SHARE</Text>
      </TouchableOpacity>
      </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
  width:"100%",
  height:300,
  marginBottom:30,
  position:"relative"
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default SubEvent;