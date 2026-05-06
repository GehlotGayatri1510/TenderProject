import React from 'react';
import { Navigate } from "react-router-dom";

// DashBoard
import Dashboard from '../Pages/Dashboard/Index';

// Import Authentication pages
import Login from "../Pages/Authentication/Login";
import ForgetPasswordPage from "../Pages/Authentication/ForgetPassword";
import Logout from "../Pages/Authentication/Logout";
import Register from "../Pages/Authentication/Register";
import UserProfile from "../Pages/Authentication/user-profile";
import AddEdit_UserMaster from "../Pages/Masters/AddEdit_UserMaster";
import NewJoiningForm from '../Pages/JoiningForm/NewJoiningForm';
import PageList_LedgerMaster from '../Pages/Masters/PageList_LedgerMaster';
import AddEdit_LedgerMaster from '../Pages/Masters/AddEdit_LedgerMaster';
import PageList_BankAccountMaster from '../Pages/Masters/PageList_BankAccountMaster';
import AddEdit_BankAccountMaster from '../Pages/Masters/AddEdit_BankAccountMaster';
import PageList_PostGroupMaster from '../Pages/Masters/PageList_PostGroupMaster';
import AddEdit_PostGroupMaster from '../Pages/Masters/AddEdit_PostGroupMaster';
import PageList_PostMaster from '../Pages/Masters/PageList_PostMaster';
import AddEdit_PostMaster from '../Pages/Masters/AddEdit_PostMaster';
import PageList_StaffMaster from '../Pages/Masters/PageList_StaffMaster';
import AddEdit_StaffMaster from '../Pages/Masters/AddEdit_StaffMaster';
import Reports_StaffDetails from '../Pages/Reports/Reports_StaffDetails';
import PageList_DepartmentMaster from '../Pages/Masters/PageList_DepartmentMaster';
import AddEdit_DepartmentMaster from '../Pages/Masters/AddEdit_DepartmentMaster';
import OtpScreen from '../Pages/Authentication/OtpScreen'
import PageList_FirmMaster from '../Pages/Masters/PageList_FirmMaster';
import AddEdit_FirmMaster from '../Pages/Masters/AddEdit_FirmMaster';
import PageList_PartnerMaster from '../Pages/Masters/PageList_PartnerMaster';
import AddEdit_PartnerMaster from '../Pages/Masters/AddEdit_PartnerMaster';
import PageList_Tender from '../Pages/Tender/PageList_Tender';
import AddEdit_TenderForm from '../Pages/Tender/AddEdit_TenderForm';
import AddEdit_AssignPost from '../Pages/Masters/AddEdit_AssignPost'; 
import Post_OldStartList from '../Pages/TenderWork/Post_OldStartList';
import Post_OldSuspense from '../Pages/TenderWork/Post_OldSuspense';
import Post_OldDue from '../Pages/TenderWork/Post_OldDue';
import Post_ViewOldSecurity from '../Pages/TenderWork/Post_ViewOldSecurity';
import Post_OldEnd from '../Pages/TenderWork/Post_OldEnd';
import AddEdit_TenderDepartmentMaster from '../Pages/Masters/AddEdit_TenderDepartmentMaster';
import AddEdit_YearMaster from '../Pages/Masters/AddEdit_YearMaster';
import PageList_TenderDepartmentMaster from '../Pages/Masters/PageList_TenderDepartmentMaster';
import PageList_YearMaster from '../Pages/Masters/PageList_YearMaster';
import PageList_CityMaster from '../Pages/Masters/PageList_CItyMaster';
import PageList_FileMaster from '../Pages/Masters/PageList_FileMaster';
import PageList_WorkTypeMaster from '../Pages/Masters/PageList_WorkTypeMaster';
import AddEdit_CityMaster from '../Pages/Masters/AddEdit_CityMaster';
import AddEdit_FileMaster from '../Pages/Masters/AddEdit_FileMaster';
import AddEdit_WorkTypeMaster from '../Pages/Masters/AddEdit_WorkTypeMaster';
import AddEdit_FirmPartnerMaster from '../Pages/Masters/AddEdit_FirmPartnerMaster';
import PageList_FirmPartnerMaster from '../Pages/Masters/PageList_FirmPartnerMaster';
import PaymentReceived from '../Pages/DueWork/PaymentReceived';
import PaymentDemandVerify from '../Pages/DueWork/PaymentDemandVerify';
import PaymentSent from '../Pages/DueWork/PaymentSent';
import NewTender from '../Pages/New Tender/NewTender';
import TenderFightSearch from '../Pages/New Tender/TenderFightSearch';
import DeleteView from '../Pages/New Tender/DeleteView';
import TimeForNextTender from '../Pages/New Tender/TimeForNextTender';
import OldTender from '../Pages/TenderWork/OldTender';
import TenderAllSearch from '../Pages/New Tender/TenderAllSearch';
import ReadyForAction from '../Pages/New Tender/ReadyForAction';
import TenderSearchForm from '../Pages/TenderRunSecurityDeposit/TenderSearchForm';
import WorkStartForm from '../Pages/TenderRunSecurityDeposit/WorkStartForm';
import Department from '../Pages/TenderRunSecurityDeposit/Department';
import CountdownTimer from '../Pages/TenderRunSecurityDeposit/CountDown';
import EmdSecurityDepositReport from '../Pages/Reports/EmdSecurityDepositReport';
import TsbCurrentReport from '../Pages/Reports/TsbCurrentReport';
import TsbLeftReport from '../Pages/Reports/TsbLeftReport';
import FinancialYearReport from '../Pages/TenderView/FinancialYearReport';
import CreateBank from '../Pages/Bank/CreateBank';
import BankDetails from '../Pages/Bank/BankDetails';
import BankAllSearch from '../Pages/Bank/BankAllSearch';
import LabourSearch from '../Pages/LabourRecord/LabourSearch';
import ViewDueWork from '../Pages/LabourRecord/ViewDueWork';
import PageList_UserMaster from '../Pages/Masters/PageList_UserMaster';
import FieldPost from '../Pages/JoiningForm/FieldPost';
import TenderCopyView from '../Pages/TenderView/TenderCopyView';
import StaffDetails from '../Pages/JoiningForm/StaffDetails';
import DueTenderSearch from '../Pages/New Tender/DueTenderSearch';
import PageList_LeftStaff from '../Pages/Masters/PageList_LeftStaff';
import AttendenceReport from '../Pages/LabourRecord/AttendenceReport';
import AllPaymentReport from '../Pages/Reports/AllPaymentReport';
import DailyWorking1 from '../Pages/DailyWorking/DailyWorking1';
import ViewDueWorkStartForm from '../Pages/TenderRunSecurityDeposit/ViewDueWorkStartForm';
import TenderFightSearch2 from '../Pages/New Tender/TenderFightSearch2';
import DueOldStartList from '../Pages/TenderWork/DueOldStartList';
import ViewSecurityDepositReport from '../Pages/TenderRunSecurityDeposit/ViewSecurityDepositReport';
import ViewDueOldStartList from '../Pages/TenderWork/ViewDueOldStartList';
import DueWorkLabour from '../Pages/LabourRecord/DueWorkLabour'
import ReceivedBillAmt from '../Pages/Billing/ReceivedBillAmt';
import ViewBills from '../Pages/Billing/ViewBills';

const authProtectedRoutes = [

  // dashboard
  { path: "/dashboard", component: <Dashboard /> },
  { path: "/count", component: <CountdownTimer /> },

  // Profile
  { path: "/userprofile", component: <UserProfile /> },
  { path: "/ReceivedBillAmt", component: <ReceivedBillAmt /> },
  { path: "/ViewBills", component: <ViewBills /> },
   
  { path: "/AddUser", component: <AddEdit_UserMaster /> },
  { path: "/EditUser", component: <AddEdit_UserMaster /> },
  { path: "/UserMaster", component: <PageList_UserMaster /> },

  { path: "/AddLedger", component: <AddEdit_LedgerMaster/> },
  { path: "/EditLedger", component: <AddEdit_LedgerMaster/> },
  { path: "/LedgerMaster", component: <PageList_LedgerMaster/> },

  // { path: "/AddBankAccount", component: <AddEdit_BankAccountMaster/> },
  // { path: "/EditBankAccount", component: <AddEdit_BankAccountMaster/> },
  { path: "/BankAccountMaster", component: <PageList_BankAccountMaster/> },

  { path: "/AddPostGroup", component: <AddEdit_PostGroupMaster/> },
  { path: "/EditPostGroup", component: <AddEdit_PostGroupMaster/> },
  { path: "/PostGroupMaster", component: <PageList_PostGroupMaster/> },

  { path: "/AddPostMaster", component: <AddEdit_PostMaster/> },
  { path: "/EditPostMaster", component: <AddEdit_PostMaster/> },
  { path: "/PostMaster", component: <PageList_PostMaster/> },

  { path: "/AddStaff", component: <AddEdit_StaffMaster/> },
  { path: "/EditStaff", component: <AddEdit_StaffMaster/> },
  { path: "/StaffMaster", component: <PageList_StaffMaster/> },

  { path: "/AddDepartment", component: <AddEdit_DepartmentMaster/> },
  { path: "/EditDepartment", component: <AddEdit_DepartmentMaster/> },
  { path: "/DepartmentMaster", component: <PageList_DepartmentMaster/> },

  { path: "/AddFirm", component: <AddEdit_FirmMaster/> },
  { path: "/EditFirm", component: <AddEdit_FirmMaster/> },
  { path: "/FirmMaster", component: <PageList_FirmMaster/> },

  { path: "/AddPartner", component: <AddEdit_PartnerMaster/> },
  { path: "/EditPartner", component: <AddEdit_PartnerMaster/> },
  { path: "/PartnerMaster", component: <PageList_PartnerMaster/> },

  { path: "/AddTender", component: <AddEdit_TenderForm/> },
  { path: "/EditTender", component: <AddEdit_TenderForm/> },
  { path: "/TenderMaster", component: <PageList_Tender/> },

  { path: "/AddYear", component: <AddEdit_YearMaster/> },
  { path: "/EditYear", component: <AddEdit_YearMaster/> },
  { path: "/YearMaster", component: <PageList_YearMaster/> },

  { path: "/AddTenderDepartment", component: <AddEdit_TenderDepartmentMaster/> },
  { path: "/EditTenderDepartment", component: <AddEdit_TenderDepartmentMaster/> },
  { path: "/TenderDepartmentMaster", component: <PageList_TenderDepartmentMaster/> },

  { path: "/CityMaster", component: <PageList_CityMaster/> },
  { path: "/AddCity", component: <AddEdit_CityMaster/> },
  { path: "/EditCity", component: <AddEdit_CityMaster/> },
  
  { path: "/WorkTypeMaster", component: <PageList_WorkTypeMaster/> },
  { path: "/AddWorkType", component: <AddEdit_WorkTypeMaster/> },
  { path: "/EditWorkType", component: <AddEdit_WorkTypeMaster/> },

  { path: "/FileMaster", component: <PageList_FileMaster/> },
  { path: "/AddFile", component: <AddEdit_FileMaster/> },
  { path: "/EditFile", component: <AddEdit_FileMaster/> },

  { path: "/FirmPartnerMaster", component: <PageList_FirmPartnerMaster/> },
  { path: "/AddFirmPartner", component: <AddEdit_FirmPartnerMaster/> },
  { path: "/EditFirmPartner", component: <AddEdit_FirmPartnerMaster/> },

  //New Tender
  { path: "/NewTender", component: <NewTender/> },
  { path: "/DeleteView", component: <DeleteView/> },
  { path: "/TenderAllSearch", component: <TenderAllSearch /> },
  { path: "/TimeForNextTender", component: <TimeForNextTender/> },
  { path: "/TenderFightSearch", component: <TenderFightSearch/> },
  { path: "/TenderFightSearch2", component: <TenderFightSearch2/> },
  { path: "/TenderSearchForm", component: <TenderSearchForm/> },
  { path: "/ReadyForAction", component: <ReadyForAction/> },
  { path: "/Department1", component: <Department/> },
  { path: "/WorkStartForm", component: <WorkStartForm/> },
  { path: "/DueTenderSearch", component: <DueTenderSearch/> },
  { path: "/ViewDueWork", component: <ViewDueWorkStartForm/> },
  
  //Reports
  { path: "/StaffDetail", component: <Reports_StaffDetails/> },
  { path: "/LeftStaff", component: <PageList_LeftStaff/> },
  { path: "/AssignPost", component: <AddEdit_AssignPost/> },
  { path: "/EmdSecurityDepositReport", component: <EmdSecurityDepositReport/> },
  { path: "/TsbLeftReport", component: <TsbLeftReport/> },
  { path: "/TsbCurrentReport", component: <TsbCurrentReport/> },
  { path: "/FinancialYearReport", component: <FinancialYearReport/> },
  { path: "/AllPaymentReport", component: <AllPaymentReport/> },
  { path: "/ViewSecurityDepositReport", component: <ViewSecurityDepositReport/> },

  //Old Tender 
  { path: "/OldStartList", component: <Post_OldStartList/> },
  { path: "/OldSuspense", component: <Post_OldSuspense/> },
  { path: "/OldDue", component: <Post_OldDue/> },
  { path: "/ViewOldSecurity", component: <Post_ViewOldSecurity/> },
  { path: "/OldEnd", component: <Post_OldEnd/> },
  { path: "/OldTender", component: <OldTender/> },
  { path: "/DueOldStartList", component: <DueOldStartList/> },
  { path: "/ViewDueOldStartList", component: <ViewDueOldStartList/> },
 
  //Due Work
  { path: "/PaymentReceived", component: <PaymentReceived/> },
  { path: "/PaymentDemandVerify", component: <PaymentDemandVerify/>},
  { path: "/PaymentSent", component: <PaymentSent/> }, 

  //Tender View 
  { path: "/TenderCopyView", component: <TenderCopyView/> },  

  //Bank
  { path: "/CreateBank", component: <CreateBank/> }, 
  { path: "/BankDetails", component: <BankDetails/> }, 
  { path: "/BankAllSearch", component: <BankAllSearch/> }, 

  //Labour Record
  { path: "/LabourSearch", component: <LabourSearch/> }, 
  { path: "/ViewDueWork", component: <ViewDueWork/> }, 
  { path: "/NewJoiningForm", component: <NewJoiningForm/> }, 
  { path: "/FieldPost", component: <FieldPost/> }, 
  { path: "/StaffDetails", component: <StaffDetails/> }, 
  { path: "/AttendenceReport", component: <AttendenceReport/> }, 

  //Daily Working
  { path: "/DailyWorking1", component: <DailyWorking1/> }, 
 
  
  // this route should be at the end of all other routes
  // eslint-disable-next-line react/display-name
  {
    path: "/",
    exact: true,
    component: <Navigate to="/dashboard" />,
  },
];

const publicRoutes = [

  // Authentication Page
  { path: "/logout", component: <Logout /> },
  { path: "/login", component: <Login /> },
  { path: "/OTP", component: <OtpScreen/> },
  { path: "/forgot-password", component: <ForgetPasswordPage /> },
  { path: "/register", component: <Register /> },
];

export { authProtectedRoutes, publicRoutes };
