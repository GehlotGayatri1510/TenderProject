const SidebarData = [
  {
    label: "Menu",
    isMainMenu: true,
  },
  {
    label: "Dashboard",
    icon: "bx bx-home-alt icon nav-icon text-success",
    issubMenubadge: true,
    bgcolor: "bg-success",
    url: "/dashboard",
  },

  {
    label: "Masters",
    icon: "bx bx-cog icon nav-icon text-success",
    subItem: [
      { sublabel: "Ledger Master", link: "/LedgerMaster" },
      { sublabel: "BankAccount Master", link: "/BankAccountMaster" },
      { sublabel: "PostGroup Master", link: "/PostGroupMaster" },
      { sublabel: "Post Master", link: "/PostMaster" },
      { sublabel: "Joining Form", link: "/JoiningForm" },
      { sublabel: "Staff Master", link: "/StaffMaster" },
      { sublabel: "Department Master", link: "/DepartmentMaster" },
      { sublabel: "Assign Post/SubPost", link: "/AssignPost" },
      { sublabel: "Partner Master", link: "/PartnerMaster" },
      { sublabel: "Firm Master", link: "/FirmMaster" },
      { sublabel: "Staff Detail", link: "/StaffDetail" },
    ],
  },
  {
    label: "Tender Form",
    icon: "bx bx-file icon nav-icon text-success",
    subItem: [{ sublabel: "Tender Master", link: "/TenderMaster" }],
  },

  {
    label: "Pages",
    isMainMenu: true,
  },

  {
    label: "Bank",
    icon: "bx bx-credit-card icon nav-icon text-success",
    subItem: [{ sublabel: "BANK", link: "/BankAllSearch" }],
  },

  {
    label: "Billing",
    icon: "bx bx-credit-card icon nav-icon text-success",
    subItem: [{ sublabel: "RECEIVED BILL AMT", link: "/ReceivedBillAmt" },
      { sublabel: "VIEW BILLS", link: "/ViewBills" }
    ],
    
  },

  {
    label: "Admin Master",
    icon: "bx bx-user-circle icon nav-icon text-success",
    subItem: [
      { sublabel: "Partner Master", link: "/PartnerMaster" },
      { sublabel: "Firm Master", link: "/FirmMaster" },
      { sublabel: "Firm Partner Master", link: "/FirmPartnerMaster" },
      { sublabel: "Create Bank", link: "/CreateBank" },
      { sublabel: "Bank Master", link: "/BankAccountMaster" },
      // { sublabel: "Year Master", link: "/YearMaster" },
      // { sublabel: "Location Master", link: "/CityMaster" },
    ],
  },

  {
    label: "Office/Field List",
    icon: "bx bx-building icon nav-icon text-success",
    subItem: [
      { sublabel: "Joining Form", link: "/NewJoiningForm" },
      { sublabel: "Join to Field Post", link: "/FieldPost" },
      { sublabel: "Join to OfficePost", link: "/AssignPost" },
      { sublabel: "Staff Report", link: "/LeftStaff" },
    ],
  },

  {
    label: "Old",
    icon: "bx bx-archive icon nav-icon text-success",
    subItem: [{ sublabel: "Old Tender Record", link: "/OldTender" }],
  },

  {
    label: "Due Payment Work",
    icon: "bx bx-money icon nav-icon text-success",
    subItem: [
      { sublabel: "Payment Demand Verify", link: "/PaymentDemandVerify" },
      { sublabel: "Payment Sent", link: "/PaymentSent" },
      { sublabel: "Payment Received", link: "/PaymentReceived" },
    ],
  },

  {
    label: "View Due Work",
    icon: "bx bx-task icon nav-icon text-success",
    subItem: [
      { sublabel: "View Due Old Start List", link: "/ViewDueOldStartList" },
      { sublabel: "View Due Work Tender Fight", link: "/DueTenderSearch" },
      { sublabel: "View Due Work Start Form", link: "/ViewDueWork" },
      { sublabel: "View Due Work Labour", link: "/DueWorkLabour" },
      
    ],
  },

  {
    label: "Tender",
    icon: "bx bx-file icon nav-icon text-success",
    subItem: [
      { sublabel: "Tender All Search", link: "/TenderAllSearch" },
      { sublabel: "Tender Fight(Bid Award)", link: "/TenderFightSearch" },
      { sublabel: "Tender Fight(Not Award)", link: "/TenderFightSearch2" },
      { sublabel: "Tender Run/Security", link: "/TenderSearchForm" },
      { sublabel: "View Tender Copy", link: "/TenderCopyView" },
    ],
  },

  {
    label: "Day 26 Working",
    icon: "bx bx-calendar-check icon nav-icon text-success",
    subItem: [
      { sublabel: "Day 26 Working", link: "/DailyWorking1" },
    ],
  },

  {
    label: "Labour Record",
    icon: "bx bx-group icon nav-icon text-success",
    subItem: [
      { sublabel: "Labour Record", link: "/LabourSearch" },
    ],
  },

  {
    label: "Reports",
    icon: "bx bx-bar-chart-alt icon nav-icon text-success",
    subItem: [
      { sublabel: "TSB CURRENT REPORT", link: "/TsbCurrentReport" },

      { sublabel: "VIEW SECURITY DEPOSIT REPORT", link: "/ViewSecurityDepositReport" },
      {
        sublabel: "COMPANY TENDER WORKING REPORT",
        link: "/FinancialYearReport",
      },
      {
        sublabel: "EMD & SECURITY DEPOSIT REPORT",
        link: "/EmdSecurityDepositReport",
      },
      {
        sublabel: "ALL PAYMENT REPORT",
        link: "/AllPaymentReport",
      },
    ],
  },

];
export default SidebarData;
