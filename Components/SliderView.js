import React from 'react';
import {FlatList, Pressable, Text,I18nManager} from 'react-native';
import { View, StyleSheet, ScrollView, Dimensions,Image } from 'react-native';
import { SvgUri } from 'react-native-svg';
const { width } = Dimensions.get('window');
import { useNavigation } from '@react-navigation/native';
const previewCount = 3;

const itemWidth = width/(previewCount + .9);

const startScroll = (itemWidth*1/10);


const SliderView = (prop) => {
    const navigation = useNavigation();
    const flatlistRef = React.useRef();
    React.useEffect(() => {
        if (flatlistRef.current) flatlistRef.current.scrollToOffset({
            offset:startScroll, animated: false
        });
    }, [flatlistRef]);


    const snapToOffsetsLikeGooglePlay = prop.Sliderdata.map((x, i) => {
        return ((i * itemWidth) + startScroll)
    })

    const snapToOffsets = prop.Sliderdata.map((x, i) => {
        return ((i * (itemWidth) * previewCount) + startScroll)
    })
    return (
        <FlatList
            ref={flatlistRef}
            style={styles.container}
            pagingEnabled={true}
            horizontal= {true}
            showsHorizontalScrollIndicator={false}
            decelerationRate={0}
            snapToOffsets={snapToOffsets}
            snapToAlignment={"center"}
            data={prop.Sliderdata}
            renderItem={({item, index}) => (
                <Pressable onPress={()=>navigation.navigate("SubProject",{"ProjectData":item})}>
                <View style={styles.view}>
                 <Image   style = {{flex:1,borderTopLeftRadius:5,borderTopRightRadius:5}}resizeMode="cover" source = {{uri:item.meta.image=="https://mcy.gov.ae/en/wp-content/uploads/sites/2/2022/02/Reading-Month-22-Web-Banners-03.jpg"?"http://redbrickhousenursery.com/wp-content/uploads/2013/11/dummy-image-square.jpg":item.meta.image.toString()}} />
                 <View style={{flexDirection:"row",paddingHorizontal:12,paddingBottom:20,paddingTop:20}}>
                 <SvgUri width="50" height="45" uri={String(item.meta.icon_url=="https://mcy.gov.ae/en/wp-content/uploads/sites/2/2022/02/Reading-Month-22-Web-Banners-03.jpg"?"":item.meta.icon_url)} />
                 <Text style={{width:160,marginLeft:15, textAlignVertical:"center" ,color:"#000",fontWeight:"600",fontSize:18,fontFamily:"fontawesome"}}>{I18nManager.isRTL?item.title.rendered:item.title.rendered}</Text>
                </View>
                </View>
                </Pressable>
            )}/>
    );

}



export default SliderView;


const styles = StyleSheet.create({
    view: {
        marginTop: 10,
        backgroundColor: '#fff',
        width: itemWidth+170,
        margin: 10,
        height: 300,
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