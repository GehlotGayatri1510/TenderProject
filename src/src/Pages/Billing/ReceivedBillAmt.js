import React, { useState, useEffect } from "react";
import { Fn_AddEditData, Fn_FillListData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const ReceivedBillAmt = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [state, setState] = useState({
    id: 0,
    F_FirmMaster: 0,
    F_LedgerMaster: 0,
    Location: "",
    Department: "",
    WorkType: "",
    BillNo: "",
    F_MonthMaster: 0,
    Amount: 0,
    BalanceType: [],
    FirmArray: [],
    LedgerArray: [],
    MonthArray: [],
    F_BalType: 0,
    ReceivedDate: "",
    UserId: 0,
    isProgress: true,
  });

  const API_URL_SAVE = `${API_WEB_URLS.BillMaster}/0/token`;
  const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/FirmMaster`;
  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/FirmLedgerMaster`;
  const API_URL3 = `${API_WEB_URLS.MASTER}/0/token/monthmaster`;
  const API_URL4 = `${API_WEB_URLS.MASTER}/0/token/BalTypeMaster`;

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
      `${API_URL3}/Id/0`
    );

    Fn_FillListData(
      dispatch,
      setState,
      "BalanceType",
      `${API_URL4}/Id/0`
    );
  }, [dispatch]);

  // Load LedgerArray when F_FirmMaster changes
  useEffect(() => {
    if (state.F_FirmMaster) {
      Fn_FillListData(
        dispatch,
        setState,
        "LedgerArray",
        `${API_URL2}/Id/${state.F_FirmMaster}`
      );
      // Reset Ledger selection when firm changes
      setState(prevState => ({
        ...prevState,
        F_LedgerMaster: 0
      }));
    } else {
      // Clear LedgerArray when no firm is selected
      setState(prevState => ({
        ...prevState,
        LedgerArray: [],
        F_LedgerMaster: 0
      }));
    }
  }, [state.F_FirmMaster, dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const handleSave = (e) => {
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    const formData1 = new FormData();
    formData1.append("F_FirmMaster", state.F_FirmMaster);
    formData1.append("UserId", obj.Id);
    formData1.append("F_LedgerMaster", state.F_LedgerMaster);
    formData1.append("F_MonthMaster", state.F_MonthMaster);
    formData1.append("F_BalType", state.F_BalType);
    formData1.append("ReceivedDate", state.ReceivedDate);
    formData1.append("WorkType", state.WorkType);
    formData1.append("Department", state.Department);
    formData1.append("Location", state.Location);
    formData1.append("BillNo", state.BillNo);
    formData1.append("Amount", state.Amount);
    
    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: state.id, formData: formData1 } },
      API_URL_SAVE,
      true,
      "NewTender",
      navigate,
      "#"
    );
  };

  return (
    <div className="page-content" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)', paddingTop: 40 }}>
      <div
        style={{
          maxWidth: 500,
          margin: "2rem auto",
          padding: 32,
          background: "#fff",
          borderRadius: 18,
          boxShadow: "0 4px 24px rgba(80, 120, 200, 0.12)",
          border: "1px solid #e3e8ee",
        }}
      >
        <h2 style={{ textAlign: "center", color: "#3b5998", marginBottom: 28, letterSpacing: 1 }}>Bill Received Amt</h2>
         
          <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontWeight: 500, color: '#2d3a4b', marginBottom: 6, display: 'block' }}>Firm</label>
              <select name="F_FirmMaster" value={state.F_FirmMaster} onChange={handleChange} required style={{ width: "100%", padding: 10, borderRadius: 8, border: '1px solid #bfc9d9', background: '#f7fafd', fontSize: 15 }}>
              <option value="">Select</option>
                    {state.FirmArray &&
                      state.FirmArray.length > 0 &&
                      state.FirmArray.map((data) => (
                        <option key={data.Id} value={data.Id}>
                          {data.Name}
                        </option>
                      ))}
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontWeight: 500, color: '#2d3a4b', marginBottom: 6, display: 'block' }}>Ledger</label>
              <select name="F_LedgerMaster" value={state.F_LedgerMaster} onChange={handleChange} required style={{ width: "100%", padding: 10, borderRadius: 8, border: '1px solid #bfc9d9', background: '#f7fafd', fontSize: 15 }}>
              <option value="">Select</option>
                    {state.LedgerArray &&
                      state.LedgerArray.length > 0 &&
                      state.LedgerArray.map((data) => (
                        <option key={data.Id} value={data.Id}>
                          {data.Name}
                        </option>
                      ))}
              </select>
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontWeight: 500, color: '#2d3a4b', marginBottom: 6, display: 'block' }}>LOCATION</label>
            <input name="Location" value={state.Location} onChange={handleChange} type="text" style={{ width: "100%", padding: 10, borderRadius: 8, border: '1px solid #bfc9d9', background: '#f7fafd', fontSize: 15 }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontWeight: 500, color: '#2d3a4b', marginBottom: 6, display: 'block' }}>DEPARTMENT</label>
            <input name="Department" value={state.Department} onChange={handleChange} type="text" style={{ width: "100%", padding: 10, borderRadius: 8, border: '1px solid #bfc9d9', background: '#f7fafd', fontSize: 15 }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontWeight: 500, color: '#2d3a4b', marginBottom: 6, display: 'block' }}>WORK TYPE</label>
            <input name="WorkType" value={state.WorkType} onChange={handleChange} type="text" style={{ width: "100%", padding: 10, borderRadius: 8, border: '1px solid #bfc9d9', background: '#f7fafd', fontSize: 15 }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontWeight: 500, color: '#2d3a4b', marginBottom: 6, display: 'block' }}>Bill No.</label>
            <input name="BillNo" value={state.BillNo} onChange={handleChange} type="text" required style={{ width: "100%", padding: 10, borderRadius: 8, border: '1px solid #bfc9d9', background: '#f7fafd', fontSize: 15 }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontWeight: 500, color: '#2d3a4b', marginBottom: 6, display: 'block' }}>MONTH</label>
            <select name="F_MonthMaster" value={state.F_MonthMaster} onChange={handleChange} required style={{ width: "100%", padding: 10, borderRadius: 8, border: '1px solid #bfc9d9', background: '#f7fafd', fontSize: 15 }}>
              <option value="">Select Month</option>
              {state.MonthArray &&
                      state.MonthArray.length > 0 &&
                      state.MonthArray.map((data) => (
                        <option key={data.Id} value={data.Id}>
                          {data.Name}
                        </option>
                      ))}
            </select>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontWeight: 500, color: '#2d3a4b', marginBottom: 6, display: 'block' }}>Received Amt</label>
            <input name="Amount" value={state.Amount} onChange={handleChange} type="number" required style={{ width: "100%", padding: 10, borderRadius: 8, border: '1px solid #bfc9d9', background: '#f7fafd', fontSize: 15 }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontWeight: 500, color: '#2d3a4b', marginBottom: 6, display: 'block' }}>Balance/Type</label>
            <select name="F_BalType" value={state.F_BalType} onChange={handleChange} style={{ width: "100%", padding: 10, borderRadius: 8, border: '1px solid #bfc9d9', background: '#f7fafd', fontSize: 15 }}>
                <option value="">Select</option>
                {state.BalanceType &&
                      state.BalanceType.length > 0 &&
                      state.BalanceType.map((data) => (
                        <option key={data.Id} value={data.Id}>
                          {data.Name}
                        </option>
                      ))}
            </select>
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontWeight: 500, color: '#2d3a4b', marginBottom: 6, display: 'block' }}>Received Date</label>
            <input name="ReceivedDate" value={state.ReceivedDate} onChange={handleChange} type="date" required style={{ width: "100%", padding: 10, borderRadius: 8, border: '1px solid #bfc9d9', background: '#f7fafd', fontSize: 15 }} />
          </div>
          <button
            type="submit"
            disabled={state.isProgress}
            style={{
              width: "100%",
              padding: "12px 0",
              fontWeight: "bold",
              background: state.isProgress ? "#ccc" : "linear-gradient(90deg, #3b5998 0%, #4f8cff 100%)",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontSize: 17,
              letterSpacing: 1,
              boxShadow: "0 2px 8px rgba(80, 120, 200, 0.10)",
              cursor: state.isProgress ? "not-allowed" : "pointer",
              transition: "background 0.2s"
            }}
            onMouseOver={e => !state.isProgress && (e.currentTarget.style.background = '#4f8cff')}
            onMouseOut={e => !state.isProgress && (e.currentTarget.style.background = 'linear-gradient(90deg, #3b5998 0%, #4f8cff 100%)')}
          
            onClick = {handleSave}
          >
           Save
          </button>
        
      </div>
    </div>
  );
};

export default ReceivedBillAmt; 