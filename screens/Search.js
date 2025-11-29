import React, {useState, useEffect,memo, useMemo } from 'react';
import {ActivityIndicator, StyleSheet, Text,Pressable,Alert, TouchableOpacity, View,I18nManager,FlatList } from 'react-native';
import Autocomplete from 'react-native-autocomplete-input';
import axios from "axios";
import { SafeAreaView } from 'react-native-safe-area-context';
import Icons from 'react-native-vector-icons/FontAwesome';
import { useTranslation } from 'react-i18next';
 const Search = ({navigation}) => {
 const { t, i18n } = useTranslation();
 const [ActiveLoader, setActiveLoader] = React.useState(false);
  // Used to set Main JSON Data.
  const [MainJSON, setMainJSON] = useState([]);

  // Used to set Filter JSON Data.
  const [FilterData, setFilterData] = useState([]);
  
  // Used to set Selected Item in State.
  const [selectedItem, setselectedItem] = useState({});

  useEffect(() => {
  let IsMounted = true;
  if (IsMounted) {
    setActiveLoader(true);  
    axios({
      method: 'post',
      url: `https://8uqg63lmug-dsn.algolia.net/1/indexes/MCKDBETA${I18nManager.isRTL ? 'AR' : 'EN'
        }searchable_posts/query`,
      headers: {
        'x-algolia-application-id': '8UQG63LMUG',
        'x-algolia-api-key': '54718c1991e57d0119475d559ba76d3c',
        'Content-Type': 'application/json',
      },
      data: JSON.stringify({ params: 'hitsPerPage=1000&query=' }),
    })
      .then(function (response) {
        setMainJSON(response.data.hits);
        setActiveLoader(false);  
      })
      .catch(function (error) {
        setActiveLoader(false);  
        Alert.alert('Oops!', error.message, [
          { text: 'OK', onPress: () => console.log('OK Pressed') },
        ]);
      }).finally(()=> setActiveLoader(false));
    }

      return (() => {
        IsMounted = false;
      })
  }, [0]);

  const SearchDataFromJSON = (query) => {
    if (query) {
      //Making the Search as Case Insensitive.
      const regex = new RegExp(`${query.trim()}`, 'i');
      setFilterData(
        MainJSON.filter((data) => data.post_title.search(regex) >= 0)
      );
    } else {
     
      setFilterData([]);
      
    }
  };

  return (
        <SafeAreaView style={styles.MainContainer}>
         {ActiveLoader&&
        <View style={{flex:1,justifyContent:"center",alignItems:"center",zIndex:1,position:"absolute",left:0,right:0,top:0,bottom:0}}>
              <ActivityIndicator size={50} color={"#B68A35"} shouldRasterizeIOS={true} />
         </View> 
          }
         <View style={{paddingHorizontal:20,paddingVertical:15,display:"flex",alignItems:"flex-end"}}>
          <Pressable
              onPress={() => {{navigation.goBack()}}}
              android_ripple={{ color: '#d2d2d2' }}>
              <Icons name={"window-close"} size={25} color={"#B68A35"} />
            </Pressable>
         </View>
          <Autocomplete
          cursorColor={'#B68A35'}
          textAlign={I18nManager.isRTL?"right":"left"}
          clearButtonMode='always'
          autoCapitalize="none"
          autoCorrect={false}
          containerStyle={styles.AutocompleteStyle}
          listContainerStyle={{width:"100%",height:"100%"}}
          inputContainerStyle={styles.inputstyle}
          placeholderTextColor={"#B68A35"}
          data={FilterData}
          defaultValue={
           JSON.stringify(selectedItem) === '{}' ?
            '' :
            selectedItem.post_title
          }
          onChangeText={(text) => SearchDataFromJSON(text)}
          placeholder={t("Type The Search Keyword...")}
          flatListProps={{
          style:{height:"100%",marginHorizontal:0,borderWidth:0,borderColor:"transparent",marginVertical:30},
            keyExtractor: (_, idx) => idx,
            renderItem: ({ item }) =>
               <TouchableOpacity
                onPress={() => {
                  setselectedItem(item);
                  setFilterData([]);
                   navigation.pop();
                  if (item.post_type == 'services') {
                    try {
                      var sluglink = item.permalink
                        .split('/services/')[1]
                        .split('/')[0];
                      navigation.navigate('ServiceDetails', {
                        params: { sluglink: sluglink },
                      });
                    } catch (error) {
                      console.log(error.message);
                    }
                  } else if (item.post_type == 'events') {
                    navigation.navigate('SubEvent', { Data: item });
                  } else if (item.post_type == 'news') {
                    navigation.navigate('SubNews', { Data: item });
                  } else {
                    navigation.navigate('PageWebView', {
                      params: { Url_Link: item.permalink },
                    });
                  }
                }}
                key={item.post_id}
                style={{
                  paddingHorizontal: 10,
                  paddingVertical: 12,
                  borderBottomColor: '#d2d2d2',
                  borderBottomWidth: 0.5,
                }}>
                <View>
                  <Text
                    style={{ fontSize: 16, color: '#000', fontFamily: 'fontawesome', textAlign: "left" }}>
                    {item.post_title}
                  </Text>
                </View>
              </TouchableOpacity>
          }}
        />
        
      </SafeAreaView>

  );
};

const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor:"#ffff",
    position:"relative"
  },
  AutocompleteStyle: {
    flex: 1,
    paddingBottom:12,
  },
  inputstyle:{
   paddingLeft:8,
   borderColor:"#B68A35",
   backgroundColor:"#fff",
   paddingVertical:5,
   borderWidth:.8,
  
  }
});

export default Search;