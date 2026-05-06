import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import TenderTable from "./TenderTable";
import { API_WEB_URLS } from "../../constants/constAPI";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch } from "react-redux";
import { Fn_GetReport } from "../../store/Functions";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from "reactstrap";
import { useNavigate } from "react-router-dom";

const DailyWorking1 = ({ HeaderState }) => {
  const [selectedOption, setSelectedOption] = useState("");
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const navigate = useNavigate();
  const [state, setState] = useState({
    id: 0, 
    F_FirmMaster: 0,
    F_MonthMaster: 0,
    F_YearMaster: 0,
    FirmArray: [],
    MonthArray: [],
    YearArray: [],
    formData: {},
    isProgress: true,
  });
   
  // New state for month selection modal
  const [isMonthModalOpen, setIsMonthModalOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");


  const API_URL_GET = `${API_WEB_URLS.DailyRunReport}/0/token`;
 const API_URL_Save = `${API_WEB_URLS.CheckMonth}/0/token`; 
 const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/firmmaster`;
 const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/Monthmaster`;
 const API_URL3 = `${API_WEB_URLS.MASTER}/0/token/Yearmaster`;


 useEffect(() => {
  Fn_FillListData(
    dispatch,
    setState,
    "FirmArray",
    `${API_URL1}/Id/0`
  );

  Fn_FillListData(
    dispatch,
    setState,
    "MonthArray",
    `${API_URL2}/Id/0`
  );

  Fn_FillListData(
    dispatch,
    setState,
    "YearArray",
    `${API_URL3}/Id/0`
  );

}, [dispatch]);

  // Initial data fetch when component mounts or HeaderState changes
  useEffect(() => {
    const fetchInitialData = async () => {
      if (HeaderState?.F_PostMaster > 0 && state.F_FirmMaster > 0) {
        setIsLoading(true);
        try {
          const obj = JSON.parse(localStorage.getItem("YesBank"));
          const vformData = new FormData();
          vformData.append("F_FirmMaster", state.F_FirmMaster);
          vformData.append("F_PartnerMaster", HeaderState.F_PartnerMaster || 0);
          vformData.append("F_PostMaster", HeaderState.F_PostMaster);
          vformData.append("UserId", obj.Id);

          await Fn_GetReport(
            dispatch,
            setTenderArray,
            'tenderArray',
            API_URL_GET,
            { arguList: { id: 0, formData: vformData } },
            true
          );
        } catch (error) {
          console.error("Error fetching initial data:", error);
        } finally {
          setIsLoading(false);
        }
      }
    };

    fetchInitialData();
  }, [HeaderState, state.F_FirmMaster, dispatch]);

  const handleRadioChange = async (value) => {
    setSelectedOption(value);
    if (state.F_FirmMaster === 0) {
      alert("Please select a firm first");
      return;
    }
    setIsLoading(true);
    
    try {
      const postMasterValue = parseInt(value);
      const vformData = new FormData();
      vformData.append("F_PostMaster", postMasterValue);
      vformData.append("F_FirmMaster", state.F_FirmMaster);

      await Fn_GetReport(
        dispatch,
        setTenderArray,
        'tenderData',
        API_URL_GET,
        { arguList: { id: 0, formData: vformData } },
        true
      );
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFirmChange = (value) => {
    setState(prev => ({
      ...prev,
      F_FirmMaster: parseInt(value)
    }));
    // Reset selected option when firm changes
    setSelectedOption("");
    setTenderArray([]);
  };

  const handleRowSelection = (index) => {
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  
  const handlebtn1 = () => {
    if (selectedRows.length == 0) {
      alert("Please select at least one row");
      return;
    }
  
    setIsMonthModalOpen(true);
  };

  const handleSend = async () => {
    if (!selectedYear || !selectedMonth) {
      alert("Please select both year and month");
      return;
    }
    
    // Build the comma-separated list of selected row IDs
    const IdsString = selectedRows
      .map(index => tenderArray[index]?.Id)
      .filter(Boolean)
      .join(",");
  
    if (!IdsString) {
      alert("No valid IDs found in selected rows");
      return;
    }
  
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    const formData = new FormData();
    formData.append("F_TenderFileMaster", IdsString);  // Send all selected row IDs
    formData.append("UserId", obj.Id);
    formData.append("F_YearMaster", selectedYear);
    formData.append("F_MonthMaster", selectedMonth);
  
    try {
      await Fn_AddEditData(
        dispatch,
        setState,
        { arguList: { id: 0, formData: formData } },
        API_URL_Save,
        true,
        "NewTender",
        navigate,
        "#"
      );
      setIsMonthModalOpen(false);
      window.location.reload();
    } catch (error) {
      console.error("Error sending data:", error);
      alert("Error sending data. Please try again.");
    }
  };
  
  
  

  const radioOptions = [
    { value: "33", label: "TENDER RUN" },
    { value: "34", label: "TENDER HOLD-1" },
    { value: "35", label: "TENDER HOLD-2" },
    { value: "0", label: "TENDER ALL REPORT" }
  ];

  return (
    <div className="page-content">
      <Breadcrumbs title="Daily Working" breadcrumbItem="Daily Working" />

      <div className="card shadow-sm mb-4" style={{ backgroundColor: "#C6EBC5" }}>
        <div className="card-body">
          <h5 className="card-title text-center mb-3">Select an Option</h5>
          <div className="d-flex justify-content-center">
          <div className="col-md-6">
              <select
                className="form-select"
                value={state.F_FirmMaster}
                onChange={(e) => handleFirmChange(e.target.value)}
              >
                <option value="">Select Firm</option>
                {state.FirmArray.map((option) => (
                  <option key={option.Id} value={option.Id}>
                    {option.Name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <select
                className="form-select"
                value={selectedOption}
                onChange={(e) => handleRadioChange(e.target.value)}
              >
                <option value="">Select an option</option>
                {radioOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

          
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <TenderTable
          data={tenderArray}
          headerBgColor="#C6EBC5" 
          SerialNoColor="#f8f9fa"
          handleRowSelection={handleRowSelection}
        />
)}

<div
    style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: '18vh'
  }}
  > 
<span style={{ marginRight: "20px" }}>
      <Button
        style={{ backgroundColor: '#3A7D44', border: "none", color: 'black' }}
       className="d-flex align-items-center mt-2"
          onClick={handlebtn1}
      >
        <span>(SEND TO LABOUR WORK)/ (SEND TO SALE BILL)/ (SEND TO COMPUTER GENERATE BILL/PARTNER INFO)</span>
        <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
      </Button>
</span>
   </div>

      {/* Month Selection Modal */}
      <Modal isOpen={isMonthModalOpen} toggle={() => setIsMonthModalOpen(false)}>
  <ModalHeader toggle={() => setIsMonthModalOpen(false)}>
    Select Year and Month
  </ModalHeader>
  <ModalBody>
    <div className="mb-3">
      <label className="form-label">Select Year</label>
      <select 
        className="form-select"
        value={selectedYear}
        onChange={(e) => setSelectedYear(e.target.value)}
      >
        <option value="">Select Year</option>
        {state.YearArray.map((year) => (
          <option key={year.Id} value={year.Id}>
            {year.Name}
          </option>
        ))}
      </select>
    </div>

    <div className="mb-3">
      <label className="form-label">Select Month</label>
      <select 
        className="form-select"
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
        disabled={!selectedYear} // Disable until year is selected
      >
        <option value="">Select Month</option>
        {state.MonthArray.map((month) => (
          <option key={month.Id} value={month.Id}>
            {month.Name}
          </option>
        ))}
      </select>
    </div>
  </ModalBody>
  <ModalFooter>
    <Button 
      color="primary" 
      onClick={handleSend}
      disabled={!selectedYear || !selectedMonth}
    >
      Send
    </Button>
    <Button color="secondary" onClick={() => setIsMonthModalOpen(false)}>
      Cancel
    </Button>
  </ModalFooter>
</Modal>


    </div>
  );
};

export default DailyWorking1;
