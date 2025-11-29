import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';
export const GetIndividualDropDownData = createAsyncThunk(
  'Individual/GetIndividualDropDownData',
  async (_, {dispatch}) => {
    try {
      dispatch(actions.loading(true));
      const response = await axios.get(`https://api.mcy.gov.ae/prodsrvcswp/MCKDRegistration/CustomerIntegration.svc/LoadIndividualRegistrationForm?languageCode=1033`);

      dispatch(
        actions.GetAllGender(response.data.LoadIndividualRegistrationFormResult.Gender),
      );
      dispatch(
        actions.GetAllCultureCenter(response.data.LoadIndividualRegistrationFormResult.CulturalCenter),
      );
      dispatch(
        actions.GetAllEmirate(response.data.LoadIndividualRegistrationFormResult.Emirates),
      );

      dispatch(actions.loading(false));
    } catch (error) {
      dispatch(actions.loading(false));
      dispatch(actions.errorOccurred(error.message));
    }
  },
);

// export const FormSubmition = createAsyncThunk(
//   'Marriage/FormSubmition',
//   async (_Formobj, {dispatch}) => {
//     try {
//       dispatch(actions.loading(true));
//       dispatch(actions.Issuccess(null));
      
//       const data = {
//         CreatedBy:String(_Formobj._userId),
//         Description:_Formobj._formData.Description,
//         FKInstaceID:Number(_Formobj._InstanceId),
//         HasSpouseInfo:_Formobj._formData.HasSpouseInfo,
//         MarriageDate: null,
//         Title: _Formobj._formData.Title,
//         spouse: {
//           CompanyName:_Formobj._formData.Company!=undefined?_Formobj._formData.Company:"",
//           CreatedBy:String(_Formobj._userId),
//           DateOfBirth:_Formobj._formData.DateofBirth!=undefined?_Formobj._formData.DateofBirth:null,
//           Documents: "",
//           FK_InstanceID:Number(_Formobj._InstanceId),
//           FullName:_Formobj._formData.FullName!=undefined?_Formobj._formData.FullName:"",
//           MeetingFamilyOutcome: "",
//           ProceedFurthur: "",
//           Saving:_Formobj._formData.SavingAccount!=undefined?Number(_Formobj._formData.SavingAccount):0,
//           SourceOfIncome:_Formobj._formData.SourceOfIncome!=undefined?_Formobj._formData.SourceOfIncome:"Employed",
//           TimeOfWorkInMonths:_Formobj._formData.InMonths!=undefined?Number(_Formobj._formData.InMonths):0,
//         },
//       };

//       const FormPost = await axios.post(
//         "https://api-cms-uat-01.azurewebsites.net/api/Marriage/InitiateMarriageRequest",
//         data,
//         {
//           method: 'POST',
//           maxBodyLength: Infinity,
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         },
//       );

//       if (FormPost.data.statusCode == 200) {
      
//         const MoveNextStep = await axios.post('https://api-cms-uat-01.azurewebsites.net/api/WorkFlow/WFMoveNextStep?instanceID=' +_Formobj._InstanceId+'&wfActionCode='+"SUBMIT"+'&userID='+_Formobj._userId+'&selectedUserID='+0+'&Comments='+"Initiated",{
//           method: 'POST',
//           headers: {
//             'Content-Type': "application/json; charset=utf-8",
//           },
//         });

//          if (MoveNextStep.data.statusCode == 200) 
//          {
//             dispatch(actions.loading(false));
//             dispatch(actions.Issuccess("Data Save Successfully!"));
//             dispatch(actions.Issuccess(null));
//          }
//          else
//          {
//           dispatch(actions.loading(false));
//           dispatch(actions.errorOccurred(MoveNextStep.data.data));
//          }
//       }
//       else 
//       {
//         dispatch(actions.loading(false));
//         dispatch(actions.errorOccurred(FormPost.data.data));
//       }
//       dispatch(actions.loading(false));
//       dispatch(actions.Issuccess(null));
//     } catch (error) {
//       dispatch(actions.Issuccess(null));
//       dispatch(actions.loading(false));
//       dispatch(actions.errorOccurred(error.message));
//     }
//   },
// );

const IndividualSlice = createSlice({
  name: 'Individual',
  initialState: {
    DDLGender:[],
    DDLCultureCenter:[],
    DDLEmirate:[],
    loading: false,
    error: null,
  },
  reducers: {
    loading: (state, action) => {
      state.loading = action.payload;
    },
    GetAllGender: (state, action) => {
      state.DDLGender = action.payload;
    },
    GetAllCultureCenter: (state, action) => {
      state.DDLCultureCenter = action.payload;
    },
    GetAllEmirate: (state, action) => {
      state.DDLEmirate = action.payload;
    },
    errorOccurred: (state, action) => {
      state.error = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(GetIndividualDropDownData.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(GetIndividualDropDownData.fulfilled, state => {
        state.loading = false;
      })
      .addCase(GetIndividualDropDownData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // .addCase(FormSubmition.pending, state => {
      //   state.loading = true;
      //   state.error = null;
      // })
      // .addCase(FormSubmition.fulfilled, state => {
      //   state.loading = false;
      // })
      // .addCase(FormSubmition.rejected, (state, action) => {
      //   state.loading = false;
      //   state.error = action.error.message;
      // });
  },
});

export const {actions, reducer} = IndividualSlice;
export default reducer;
