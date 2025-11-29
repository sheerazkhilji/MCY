import React from "react";
import {ActivityIndicator, View, StyleSheet, Button, Text, SafeAreaView, I18nManager, Alert, TouchableOpacity } from "react-native";
import axios from "axios";
import { ScrollView } from "react-native-gesture-handler";
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import Accordion from 'react-native-collapsible/Accordion';
import { useTranslation } from 'react-i18next';
const ServiceDetails = ({ route, navigation }) => {
  const [ActiveLoader, setActiveLoader] = React.useState(false);
  const [activeSections, setActiveSections] = React.useState([]);
  const [sections, setsections] = React.useState([]);
  const [title, settitle] = React.useState("");
  const [description, setdescription] = React.useState("");
  const [serviceformurl, setserviceformurl] = React.useState("");
  const { t, i18n } = useTranslation();

  React.useEffect(() => {
    GetServiceDetail();
  }, [])

  const GetServiceDetail = async () => {

    setActiveLoader(true);

    await axios({
      method: 'GET',
      url: `https://mcy.gov.ae/${I18nManager.isRTL ? 'ar' : 'en'}/wp-json/wp/v2/services/detail?slug=${route.params.params.sluglink}`,
      headers: {
        "accept": "application/json"
      },
      data: null
    }).then(function (response) {
      setActiveLoader(false);
      settitle(response.data.service_title);
      setdescription(response.data.service_description);
      setserviceformurl(response.data.service_form_url);
      var result = [];
      if (response.data.tabs.length <= 1) {
        result.push({
          title: t("Detail".toUpperCase()),
          content: <>
            <View style={{ display: "flex", paddingHorizontal: 20, paddingTop: 10 }}>
              <Text style={{ fontSize: 18, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('Detail')}</Text>
            </View>

            {route.params.params.sluglink == "rental-of-theatres-halls-and-areas-of-the-ministry" ?
              <>
                <View style={{ display: "flex", paddingHorizontal: 20, paddingTop: 10 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('FEES')}</Text>
                </View>

                {response.data.fees_detail.items.h &&
                  <View style={{ borderWidth: 0.5, marginTop: 10, display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                    {response.data.fees_detail.items.h.map((v, n) =>
                      <View key={n} style={{ flex: 1, borderRightWidth: 0.5, justifyContent: "center", alignItems: "center" }}>
                        <Text style={{ textAlignVertical: "center", paddingHorizontal: 5, fontSize: 13, fontWeight: "700", color: "#000", textAlign: "left" }}>{v.c}</Text>
                      </View>
                    )}
                  </View>
                }

                {response.data.fees_detail.items.b &&
                  response.data.fees_detail.items.b.map((result, n) =>
                    <View key={n} style={{ flex: 1, flexDirection: "row", justifyContent: "space-between" }}>
                      <Text style={{ paddingHorizontal: 5, borderWidth: 0.5, padding: 2, fontSize: 13, flex: 1, fontWeight: "400", color: "#000", textAlignVertical: "center", textAlign: "left" }}>{result[0].c}</Text>
                      <Text style={{ paddingHorizontal: 5, borderWidth: 0.5, padding: 2, fontSize: 13, flex: 1, fontWeight: "400", color: "#000", textAlignVertical: "center", textAlign: "center" }}>{result[1].c}</Text>
                      <Text style={{ paddingHorizontal: 5, borderWidth: 0.5, padding: 2, fontSize: 13, flex: 1, fontWeight: "400", color: "#000", textAlignVertical: "center", textAlign: "center" }}>{result[2].c}</Text>
                    </View>
                  )}
              </>
              :
              <View style={{ borderBottomWidth: 0.5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, paddingTop: 15, flex: 1, flexDirection: "row", justifyContent: "space-between" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('FEES')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    {response.data.fees_detail.items.map((val, i) =>
                      <Text key={i} style={{ fontSize: 12, marginBottom: 6, color: "#000", textAlign: "left" }}>{val.currency + " " + val.amount + " " + val.description}</Text>
                    )}
                  </View>
                </View>
              </View>
            }

            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('FEE TYPE')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.fee_type_type}</Text>
                </View>
              </View>
            </View>

            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('CATEGORY')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.category == null ? "- - - -" : response.data.tabs[0].detail.data.category}</Text>
                </View>
              </View>
            </View>

            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SECTOR')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.sector}</Text>
                </View>
              </View>
            </View>

            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('DEPARTMENT/DIVISION')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.department}</Text>
                </View>
              </View>
            </View>

            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SERVICE TYPE')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.service_type}</Text>
                </View>
              </View>
            </View>

            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SERVICE STRUCTURE')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.structure}</Text>
                </View>
              </View>
            </View>

            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('DIGITAL TRANSFORMATION')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.digital_transformation}</Text>
                </View>
              </View>
            </View>

            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('TARGET CUSTOMER')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.targetCustomer}</Text>
                </View>
              </View>
            </View>

            <View style={{ paddingHorizontal: 20, flex: 1 }}>
              <Text style={{ fontSize: 13, fontWeight: "600", paddingVertical: 8, color: "#000", textAlign: "left" }}>{t('SERVICE CHANNELS')}</Text>
            </View>
            {response.data.tabs[0].detail.data.service_channels &&
              <>
                <View style={{ flex: 1, flexDirection: "row", justifyContent: "space-around", borderWidth: 0.5 }}>
                  {
                    response.data.tabs[0].detail.data.service_channels.h.map((val, i) =>
                      <Text key={i} style={{ fontSize: 11, fontWeight: "700", color: "#000", textAlign: "center", width: 85, paddingVertical: 3 }}>{val.c}</Text>
                    )
                  }
                </View>
                {
                  response.data.tabs[0].detail.data.service_channels.b.map((val, i) =>
                    <View key={i} style={{ flex: 1, flexDirection: "row", justifyContent: "space-around", alignItems: "center", borderWidth: 0.5, paddingVertical: 3 }}>
                      {
                        response.data.tabs[0].detail.data.service_channels.b[i].map((val, i) =>
                          I18nManager.isRTL ?
                            <Text key={i} style={{ fontSize: 12, fontWeight: "600", color: "#000", textAlign: "center", width: 85 }}>{val.c == "نعم" ? "✓" : val.c == "لا" ? "✘" : val.c}</Text>
                            : <Text key={i} style={{ fontSize: 12, fontWeight: "600", color: "#000", textAlign: "center", width: 85 }}>{val.c == "Yes" ? "✓" : val.c == "No" ? "✘" : val.c}</Text>
                        )
                      }
                    </View>
                  )}
              </>
            }
            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SERVICE REQUESTS')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.service_requests == 0 ? t("N/A") : response.data.service_requests}</Text>
                </View>
              </View>
            </View>

            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SUPPLEMENTARY SERVICE')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.supplementary_service == "" ? t("N/A") : response.data.tabs[0].detail.data.supplementary_service}</Text>
                </View>
              </View>
            </View>

            <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
              <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SERVICE LIMITS')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.service_limits == "" ? t("N/A") : response.data.tabs[0].detail.data.service_limits}</Text>
                </View>
              </View>
            </View>

          </>
        });

      }
      else {
        response.data.tabs.map((val, i) => (
          val.title == undefined &&
          result.push({
            title: t(response.data.tabs[0].detail.title.toUpperCase()),
            content: <>
              {route.params.params.sluglink == "rental-of-theatres-halls-and-areas-of-the-ministry" ?
                <>
                  <View style={{ display: "flex", paddingHorizontal: 20 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('FEES')}</Text>
                  </View>
                  <View style={{ borderWidth: 0.5, marginTop: 10, display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                    {response.data.fees_detail.items.h.map((v, n) =>
                      <View key={n} style={{ flex: 1, borderRightWidth: 0.5, justifyContent: "center", alignItems: "center" }}>
                        <Text style={{ textAlignVertical: "center", paddingHorizontal: 5, fontSize: 13, fontWeight: "700", color: "#000", textAlign: "left" }}>{v.c}</Text>
                      </View>
                    )}
                  </View>
                  {
                    response.data.fees_detail.items.b.map((result, n) =>
                      <View key={n} style={{ flex: 1, flexDirection: "row", justifyContent: "space-between"}}>
                        <Text style={{ paddingHorizontal: 5, borderWidth: 0.5, padding: 2, fontSize: 13, flex: 1, fontWeight: "400", color: "#000", textAlignVertical: "center", textAlign: "left" }}>{result[0].c}</Text>
                        <Text style={{ paddingHorizontal: 5, borderWidth: 0.5, padding: 2, fontSize: 13, flex: 1, fontWeight: "400", color: "#000", textAlignVertical: "center", textAlign: "center"}}>{result[1].c}</Text>
                        <Text style={{ paddingHorizontal: 5, borderWidth: 0.5, padding: 2, fontSize: 13, flex: 1, fontWeight: "400", color: "#000", textAlignVertical: "center", textAlign: "center"}}>{result[2].c}</Text>
                      </View>

                    )}
                </>
                : <View style={{ borderBottomWidth: 0.5, borderBottomColor: "#404040" }}>
                  <View style={{ paddingHorizontal: 20, paddingTop: 15, flex: 1, flexDirection: "row", justifyContent: "space-between" }}>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('FEES')}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      {response.data.fees_detail.items.map((val, i) =>
                        <Text key={i} style={{ fontSize: 12, marginBottom: 6, color: "#000", textAlign: "left" }}>{val.currency + " " + val.amount + " " + val.description}</Text>
                      )}
                    </View>
                  </View>
                </View>
              }
              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('FEE TYPE')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.fee_type_type}</Text>
                  </View>
                </View>
              </View>

              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('CATEGORY')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.category == null ? "- - - -" : response.data.tabs[0].detail.data.category}</Text>
                  </View>
                </View>
              </View>

              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SECTOR')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.sector}</Text>
                  </View>
                </View>
              </View>

              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('DEPARTMENT/DIVISION')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.department}</Text>
                  </View>
                </View>
              </View>

              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SERVICE TYPE')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.service_type}</Text>
                  </View>
                </View>
              </View>

              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SERVICE STRUCTURE')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.structure}</Text>
                  </View>
                </View>
              </View>

              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('DIGITAL TRANSFORMATION')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.digital_transformation}</Text>
                  </View>
                </View>
              </View>

              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('TARGET CUSTOMER')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.targetCustomer}</Text>
                  </View>
                </View>
              </View>

              <View style={{ paddingHorizontal: 20, flex: 1 }}>
                <Text style={{ fontSize: 13, fontWeight: "600", paddingVertical: 8, color: "#000", textAlign: "left" }}>{t('SERVICE CHANNELS')}</Text>
              </View>
              <View style={{ flex: 1, flexDirection: "row", justifyContent: "space-around", borderWidth: 0.5 }}>
                {
                  response.data.tabs[0].detail.data.service_channels.h.map((val, i) =>
                    <Text key={i} style={{ fontSize: 11, fontWeight: "700", color: "#000", textAlign: "center", width: 85, paddingVertical: 3 }}>{val.c}</Text>
                  )
                }
              </View>
              {
                response.data.tabs[0].detail.data.service_channels.b.map((val, i) =>
                  <View key={i} style={{ flex: 1, flexDirection: "row", justifyContent: "space-around", alignItems: "center", borderWidth: 0.5, paddingVertical: 3 }}>
                    {
                      response.data.tabs[0].detail.data.service_channels.b[i].map((val, i) =>
                        I18nManager.isRTL ?
                          <Text key={i} style={{ fontSize: 12, fontWeight: "700", color: "#000", textAlign: "center", width: 85 }}> {val.c == "نعم" ? "✓" : val.c == "لا" ? "✘" : val.c}</Text>

                          :
                          <Text key={i} style={{ fontSize: 12, fontWeight: "700", color: "#000", textAlign: "center", width: 85 }}>{val.c == "Yes" ? "✓" : val.c == "No" ? "✘" : val.c}</Text>
                      )
                    }


                  </View>
                )}

              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SERVICE REQUESTS')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.service_requests == 0 ? t("N/A") : response.data.service_requests}</Text>
                  </View>
                </View>
              </View>

              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SUPPLEMENTARY SERVICE')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.supplementary_service == "" ? t("N/A") : response.data.tabs[0].detail.data.supplementary_service}</Text>
                  </View>
                </View>
              </View>

              <View style={{ borderBottomWidth: 0.5, paddingVertical: 5, borderBottomColor: "#404040" }}>
                <View style={{ paddingHorizontal: 20, flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: "#000", textAlign: "left" }}>{t('SERVICE LIMITS')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: "#000", textAlign: "left" }}>{response.data.tabs[0].detail.data.service_limits == "" ? t("N/A") : response.data.tabs[0].detail.data.service_limits}</Text>
                  </View>
                </View>
              </View>

            </>
          }),

      val.title == "Requirements" &&
      result.push({
        title: t(val.title.toUpperCase()),
        content: <>
          {
            response.data.tabs[i].data.map((val, k) =>
              <View key={k} style={{ marginHorizontal: 10, flex: 1, flexDirection: "row", marginBottom: 20 }}>
                <View style={{ padding: 5, position: "relative", flex: .3, backgroundColor: "#e6dcca", marginRight: 5, justifyContent: "center", alignItems: "center" }}>
                  <View style={{ width: 35, height: 35, borderWidth: 1, borderRadius: 50, justifyContent: "center", alignItems: "center" }}>
                    <Text style={{ color: "#000", fontSize: 12 }}>{k + 1}</Text>
                  </View>
                  {response.data.tabs[i].data.slice(-1)[0] == val ? <></> :
                    <View style={{ position: "absolute", bottom: -20 }}>
                      <Text style={{ color: "#000", fontWeight: "400", fontSize: 16 }}>↓</Text>
                    </View>
                  }
                </View>
                <View style={{ flex: 1, backgroundColor: "#e6dcca", justifyContent: "center", padding: 5 }}>
                  <Text style={{ color: "#000", fontSize: 12, lineHeight: 16, textAlign: "left" }}>{val}</Text>
                </View>
              </View>
            )}

        </>
      }),

      val.title == "E-Services Procedure" &&
      result.push({
        title: t(val.title.toUpperCase()),
        content: <>
          {
            response.data.tabs[i].data.map((val, k) =>
              <View key={k} style={{ marginHorizontal: 10, flex: 1, flexDirection: "row", marginBottom: 20 }}>
                <View style={{ padding: 5, position: "relative", flex: .3, backgroundColor: "#e6dcca", marginRight: 5, justifyContent: "center", alignItems: "center" }}>
                  <View style={{ width: 35, height: 35, borderWidth: 1, borderRadius: 50, justifyContent: "center", alignItems: "center" }}>
                    <Text style={{ color: "#000", fontSize: 12 }}>{k + 1}</Text>
                  </View>
                  {response.data.tabs[i].data.slice(-1)[0] == val ? <></> :
                    <View style={{ position: "absolute", bottom: -20 }}>
                      <Text style={{ color: "#000", fontWeight: "400", fontSize: 16 }}>↓</Text>
                    </View>
                  }
                </View>
                <View style={{ flex: 1, backgroundColor: "#e6dcca", justifyContent: "center", padding: 5 }}>
                  <Text style={{ color: "#000", fontSize: 12, lineHeight: 16, textAlign: "left" }}>{val}</Text>
                </View>
              </View>
            )}

        </>
      }),

      val.title == "Attachments" &&
      result.push({
        title: t(val.title.toUpperCase()),
        content: <>
          {
            response.data.tabs[i].data.map((val, k) =>
              <View key={k} style={{ marginHorizontal: 10, flex: 1, marginBottom: 5 }}>
                <View style={{ borderBottomWidth: 0.5 }}>
                  <Text style={{ color: "#000", fontSize: 13, fontWeight: "500", textAlign: "left", marginBottom: 5 }}>{val.title}</Text>
                  <Text style={{ color: "#000", fontSize: 11, marginBottom: 5, paddingLeft: 15, textAlign: "left" }}>{val.description}</Text>
                </View>
              </View>
            )}
        </>
      }),

      val.title == "Delivery Centres" &&
      result.push({
        title: t(val.title.toUpperCase()),
        content: <>
          {
            response.data.tabs[i].data.map((val, k) =>
              <View key={k} style={{ marginHorizontal: 10, flex: 1, marginBottom: 5 }}>
                <View style={{ borderBottomWidth: 0.5, flexDirection: "row", justifyContent: "space-between", paddingRight: 20, alignItems: "center" }}>
                  <Text style={{ color: "#000", fontSize: 14, fontWeight: "500", textAlign: "left", marginBottom: 5 }}>{val.title}</Text>
                  {I18nManager.isRTL ?
                    <Text style={{ color: "#000", fontSize: 12, marginBottom: 5, paddingLeft: 15 }}>{val.description == "نعم" ? "✓" : "✘"}</Text>
                    : <Text style={{ color: "#000", fontSize: 12, marginBottom: 5, paddingLeft: 15 }}>{val.description == "Yes" ? "✓" : "✘"}</Text>
                  }
                </View>
              </View>
            )}
        </>
      }),

      val.title == "Approval" &&
      result.push({
        title: t(val.title.toUpperCase()),
        content: <>
          {response.data.tabs[i].data[""].map((x, l) =>
            <View key={l} style={{ display: "flex", borderWidth: 1, marginHorizontal: 10, padding: 3 }}>
              <View style={{ marginTop: 5 }}>
                <View style={{ padding: 2, display: "flex", alignItems: "center", flexDirection: "row", marginBottom: 10, borderBottomWidth: 1 }}>
                  <Text style={{ color: "#000", fontSize: 14, fontWeight: "500", textAlign: "left", marginRight: 5 }}>{t("NAME") + ' :'}</Text>
                  <Text style={{ color: "#000", fontSize: 14, textAlign: "left" }}>{x.name}</Text>
                </View>
                <View style={{ padding: 2, display: "flex", alignItems: "center", flexDirection: "row", marginBottom: 10, borderBottomWidth: 1 }}>
                  <Text style={{ color: "#000", fontSize: 14, fontWeight: "500", textAlign: "left", marginRight: 5 }}>{t('JOB TITLE') + " :"}</Text>
                  <Text style={{ width: 250, color: "#000", fontSize: 14, textAlign: "left" }}>{x.job_title}</Text>
                </View>

                <View style={{ padding: 2, display: "flex", alignItems: "center", flexDirection: "row", marginBottom: 10, borderBottomWidth: 1 }}>
                  <Text style={{ color: "#000", fontSize: 14, fontWeight: "500", textAlign: "left", marginRight: 5 }}>{t('DATE') + " :"}</Text>
                  <Text style={{ color: "#000", fontSize: 14, textAlign: "left" }}>{moment(x.date).format("MMMM DD, YYYY")}</Text>
                </View>

                <View style={{ padding: 2, display: "flex", alignItems: "center", flexDirection: "row", marginBottom: 10 }}>
                  <Text style={{ color: "#000", fontSize: 14, fontWeight: "500", textAlign: "left", marginRight: 5 }}>{t('SIGNATURE') + " :"}</Text>
                  <Text style={{ color: "#000", fontSize: 14, textAlign: "left" }}>{x.signature == "" ? t("N/A") : x.signature}</Text>
                </View>
              </View>
            </View>
          )}
        </>
      }),

      val.title == "Terms and Conditions" &&
      result.push({
        title: t(val.title.toUpperCase()),
        content: <>
          {response.data.tabs[i].data.map((x, index) =>
            <View key={index} style={{ marginHorizontal: 10, flex: 1, flexDirection: "row", marginBottom: 20 }}>
              <View style={{ padding: 5, position: "relative", flex: .2, backgroundColor: "#e6dcca", marginRight: 5, justifyContent: "center", alignItems: "center" }}>
                <View style={{ width: 35, height: 35, borderWidth: 1, borderRadius: 50, justifyContent: "center", alignItems: "center" }}>
                  <Text style={{ color: "#000", fontSize: 12 }}>{index + 1}</Text>
                </View>
                {response.data.tabs[i].data.slice(-1)[0] == x ? <></> :
                  <View style={{ position: "absolute", bottom: -20 }}>
                    <Text style={{ color: "#000", fontWeight: "400", fontSize: 16 }}>↓</Text>
                  </View>
                }
              </View>
              <View style={{ flex: 1, backgroundColor: "#e6dcca", justifyContent: "center", padding: 5 }}>
                <Text style={{ color: "#000", textAlign: "left", fontSize: 12, lineHeight: 16, textAlign: "left" }}>{x}</Text>
              </View>
            </View>
          )}
        </>
      }),

      val.title == "Accessibility" &&
      result.push({
        title: t(val.title.toUpperCase()),
        content: <>
          {response.data.tabs[i].data.map((x, index) =>
            <View key={index} style={{ marginHorizontal: 10, flex: 1, flexDirection: "row", marginBottom: 20 }}>
              <View style={{ padding: 5, position: "relative", flex: .2, backgroundColor: "#e6dcca", marginRight: 5, justifyContent: "center", alignItems: "center" }}>
                <View style={{ width: 35, height: 35, borderWidth: 1, borderRadius: 50, justifyContent: "center", alignItems: "center" }}>
                  <Text style={{ color: "#000", fontSize: 12 }}>{index + 1}</Text>
                </View>
                {response.data.tabs[i].data.slice(-1)[0] == x ? <></> :
                  <View style={{ position: "absolute", bottom: -20 }}>
                    <Text style={{ color: "#000", fontWeight: "400", fontSize: 16 }}>↓</Text>
                  </View>
                }
              </View>
              <View style={{ flex: 1, backgroundColor: "#e6dcca", justifyContent: "center", padding: 5 }}>
                <Text style={{ color: "#000", textAlign: "left", fontSize: 12, lineHeight: 16 }}>{x.trim()}</Text>
              </View>
            </View>
          )}
        </>
      })
      ));    
     }
    
      setsections(result);
    }).catch(function (error) {
      setActiveLoader(false);
      Alert.alert(
        'Oops!',
        error.message,
        [
          { text: 'OK', onPress: () => console.log('OK Pressed') },
        ]
      );
    }).finally(()=>{setActiveLoader(false)});

  }

  function renderHeader(section, _, isActive) {
    return (
      <View style={styles.accordHeader}>
        <Text style={styles.accordTitle}>{section.title}</Text>
        <Icon name={isActive ? 'chevron-up' : 'chevron-down'}
          size={20} color="#ffffff" />
      </View>
    );
  };

  function renderContent(section, _, isActive) {
    return (
      <View style={styles.accordBody}>
        {section.content}
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#fff",position:"relative" }}>
       
     {ActiveLoader&&
        <View style={{flex:1,justifyContent:"center",alignItems:"center",zIndex:1,position:"absolute",left:0,right:0,top:0,bottom:0}}>
              <ActivityIndicator size={50} color={"#B68A35"} shouldRasterizeIOS={true} />
         </View> 
       }
      <SafeAreaView style={styles.container}>
        {
          serviceformurl != "" &&
          <View style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "stretch" }}>

            <TouchableOpacity onPress={() => {

              if (serviceformurl == "http://eservices.mcy.gov.ae/api/" || serviceformurl == "https://eservices.mcy.gov.ae/api/") {
                navigation.navigate("ServiceRequest", { Url: "https://eservices.mcy.gov.ae" })
              }
              else {
                navigation.navigate("ServiceRequest", { Url: serviceformurl })
              }
            }}
              style={{ padding: 12, flexDirection: "row", justifyContent: "center", backgroundColor: "#B68A35" }}>
              {/* <Icon name={"service"} size={20} color={"#fff"} style={{marginRight:12}}/> */}
              <Text style={{ textAlign: "center", fontSize: 15, textAlignVertical: "center", fontFamily: "fontawesome", fontSize: 16, color: '#ffffff', fontWeight: "500" }}>{t('START SERVICE')}</Text>
            </TouchableOpacity>
          </View>
        }
        <View style={{ paddingHorizontal: 10, paddingVertical: 15 }}>
          <Text style={{ fontSize: 17, paddingBottom: 5, color: "#B68A35", fontWeight: '500', textAlign: "left" }}>{title}</Text>
          <Text style={{ fontSize: 12, lineHeight: 20, color: "#000", textAlign: "left" }}>{description}</Text>
        </View>
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          showsVerticalScrollIndicator={false}
          style={styles.container}>
          <Accordion
            align="bottom"
            sections={sections}
            activeSections={activeSections}
            renderHeader={renderHeader}
            renderContent={renderContent}
            onChange={(sections) => setActiveSections(sections)}
            sectionContainerStyle={styles.accordContainer}
          />
        </ScrollView>
      </SafeAreaView>

    </View>

  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  accordContainer: {
    paddingBottom: 10
  },
  accordHeader: {
    padding: 12,
    backgroundColor: '#B68A35',
    color: '#ffffff',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  accordTitle: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: "500"
  },
  accordBody: {
    paddingTop: 27,
  },

});

export default ServiceDetails;