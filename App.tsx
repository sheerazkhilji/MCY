import 'react-native-gesture-handler';
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import BottomTabNavigator from "./navigation/TabNavigator";
import {LoginStackNavigator} from "./navigation/StackNavigator";
import './Components/i18n';
import {I18nManager} from "react-native";
import SplashScreen from './screens/SplashScreen';
import moment from 'moment';
import 'moment/locale/ar-sa';
import { SafeAreaView } from "react-native-safe-area-context";
import store from "./store";
import {Provider} from "react-redux";
 const App = () => {
 const [SplashScreenShow,setSplashScreenShow]=React.useState(true);
 React.useEffect(() => {
  I18nManager.isRTL?moment.locale('ar-sa'):moment.locale('en');
    setTimeout(async() => {
      setSplashScreenShow(false);
    },3000);
  }, [0]);

  if(SplashScreenShow) {return(<SplashScreen/>)}
  return (
    <SafeAreaView style={{flex:1}}>
     <Provider store={store}>
     <NavigationContainer>
     <LoginStackNavigator />
    </NavigationContainer>
    </Provider>
    </SafeAreaView>
  
  );
}
export default App