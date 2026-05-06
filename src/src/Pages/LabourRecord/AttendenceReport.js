import React, { useState, useEffect } from "react";
import {
  Input,
  Row,
  Col,
  Label,
  Table,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";
import { useDispatch } from "react-redux";
import { API_WEB_URLS } from "../../constants/constAPI";
import ReactToggle from "react-toggle";
import "react-toggle/style.css";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import {
  Fn_FillListData,
  Fn_GetReport,
  Fn_AddEditData,
} from "../../store/Functions";
import Breadcrumbs from "../../components/Common/Breadcrumb";

//Attendence fill excel
const AttendenceReport = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [state, setState] = useState({
    Month: "",
    Year: "",
    Total: "",
    F_AttMasterH: "",
    LDate: "",
    YearArray: [],
    MonthArray: [],
    daysInMonth: [],
  });
  const [tenderArray, setTenderArray] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedData, setSelectedData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);

  const API_URL_GET1 = `${API_WEB_URLS.GetAttModal}/0/token`;
  const API_URL_Update = `${API_WEB_URLS.NewLabourUpdate}/0/token`;
  const API_URL_AddLock = `${API_WEB_URLS.AddLockMaster}/0/token`;
  //const API_URL_Update1 = `${API_WEB_URLS.UpdateVerifyTotal}/0/token`;
  const API_URL_SAVE = `${API_WEB_URLS.UpdateVerifyTotal}/0/token`;

  useEffect(() => {
    Fn_FillListData(
      dispatch,
      setState,
      "YearArray",
      `${API_WEB_URLS.MASTER}/0/token/YearMaster/Id/0`
    );
    Fn_FillListData(
      dispatch,
      setState,
      "MonthArray",
      `${API_WEB_URLS.MASTER}/0/token/MonthMaster/Id/0`
    );
  }, [dispatch]);

  const handleRowSelection = (rowIndex, item) => {
    setSelectedRows((prev) => {
      if (prev.includes(rowIndex)) {
        return prev.filter((i) => i !== rowIndex);
      } else {
        return [...prev, rowIndex];
      }
    });
  };

  //Function to fetch comma-separated IDs from selected rows
  const getCommaSeparatedIds = () => {
    const ids = selectedRows
      .map((index) => {
        console.log(
          "Accessing tenderArray item at index:",
          index,
          tenderArray[index]
        );
        return tenderArray[index]?.F_LabourJoiningMaster; // Extracting F_AttMasterH instead of Id
      })
      .filter(Boolean) // Remove undefined or null values
      .join(",");

    console.log("Selected F_LabourJoiningMaster IDs:", ids);
    return ids;
  };

  const handlebtn1 = async () => {
    if (!tenderArray.length) {
      alert("Data is not loaded yet. Please try again later.");
      return;
    }
    if (selectedRows.length === 0) {
      alert("Please select at least one row.");
      return;
    }

    const IdsString = getCommaSeparatedIds();
    console.log("Selected F_AttMasterH IDs:", IdsString);

    if (!IdsString) {
      alert("No valid F_LabourJoiningMaster IDs found in the selected rows.");
      return;
    }

    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString); // Sending F_AttMasterH values
    formData.append("F_PostMasterTo", 64);
    formData.append("PaymentDemand", true);
    formData.append("UserId", obj.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: IdsString, formData: formData } },
      API_URL_Update,
      true,
      "tenderArray",
      navigate,
      "#"
    );

    window.location.reload();
  };

  console.log("Tender Array:", tenderArray);
  console.log("Selected Rows:", selectedRows);

  const handleChange1 = (e, item) => {
    console.log(item);
    const { value } = e.target;
    const F_AttMasterH = item.F_AttMasterH;

    setTenderArray((prevArray) =>
      prevArray.map((obj) =>
        obj.F_AttMasterH == F_AttMasterH ? { ...obj, VerifyTotal: value } : obj
      )
    );
  };

  const handleAddLock = (item) => {
    const F_AttMasterH = item.F_AttMasterH;
  
    let formData = new FormData();
    formData.append("Id", F_AttMasterH);
  
    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 1, formData: formData } },
      API_URL_AddLock,
      true,
      "tenderArray",
      navigate,
      "#"
    );
  
    setTenderArray((prevArray) =>
      prevArray.map((obj) =>
        obj.F_AttMasterH == F_AttMasterH ? { ...obj, IsLock: true } : obj
      )
    );
  };
  

  const handleLabour = async (item, selectedDate) => {
    console.log(
      selectedDate,
      state.Year,
      state.Month,
      "selectedDate",
      "item",
      item
    );

    setSelectedData((prevState) => ({
      ...prevState,
      selectedData: [],
    }));

    if (selectedDate) {
      const vformData = new FormData();
      vformData.append("F_AttMasterH", item.F_AttMasterH || 0);
      vformData.append("LDate", `${state.Year}-${state.Month}-${selectedDate}`);

      await Fn_GetReport(
        dispatch,
        setSelectedData,
        "selectedData",
        API_URL_GET1,
        { arguList: { id: 0, formData: vformData } },
        true
      );
      setModalOpen(true);
    }
  };

  useEffect(() => {
    console.log(tenderArray);
  }, [tenderArray]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({ ...prevState, [name]: value }));

    if (name === "Month" || name === "Year") {
      const updatedYear = name === "Year" ? value : state.Year;
      const updatedMonth = name === "Month" ? value : state.Month;

      if (updatedYear && updatedMonth) {
        let vformData = new FormData();
        vformData.append("Year", updatedYear);
        vformData.append("Month", updatedMonth);
        

        Fn_GetReport(
          dispatch,
          setTenderArray,
          "tenderData",
          `${API_WEB_URLS.GetAttExcel}/0/token`,
          { arguList: { id: 0, formData: vformData } },
          true
        );

        const days = new Date(updatedYear, updatedMonth, 0).getDate();
        setState((prevState) => ({
          ...prevState,
          daysInMonth: Array.from({ length: days }, (_, i) => i + 1),
        }));
      }
    }
  };

  const handleVerifyTotal = () => {
    const arr = extractData(tenderArray);
    console.log(arr);
    const vFormdata = new FormData();
    vFormdata.append("Data", JSON.stringify(arr));
    vFormdata.append("IsApp", 0);
    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: vFormdata } },
      API_URL_SAVE,
      true,
      "memberid",
      navigate,
      "/"
    );
    // window.location.reload()
  };

  const extractData = (TenderArray) => {
    return TenderArray.map(({ F_AttMasterH, VerifyTotal }) => ({
      F_AttMasterH,
      VerifyTotal,
    }));
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <Breadcrumbs
        title="ATTENDANCE FILL EXCEL"
        breadcrumbItem="ATTENDANCE FILL EXCEL"
      />

      {/* <div style={{ padding: "10px", backgroundColor: "#c3e6cb" }}>
        <Row>
          <Col>
            <Label for="SelectMonth">Month</Label>
            <Input
              type="select"
              id="SelectMonth"
              name="Month"
              value={state.Month}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {state?.MonthArray?.map((data) => (
                <option key={data.Id} value={data.Id}>
                  {data.Name}
                </option>
              ))}
            </Input>
          </Col>
          <Col>
            <Label for="SelectYear">Year</Label>
            <Input
              type="select"
              id="SelectYear"
              name="Year"
              value={state.Year}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {state?.YearArray?.map((data) => (
                <option key={data.Id} value={data.Name}>
                  {data.Name}
                </option>
              ))}
            </Input>
          </Col>
        </Row>
      </div> */}

      <Table bordered>
        <thead style={{ backgroundColor: "#f8d7da" }}>
          {" "}
          {/* Light Pink Header */}
          <tr>
            <th style={{ backgroundColor: "#f8d7da" }}>Select</th>
            <th style={{ backgroundColor: "#f8d7da" }}>SR. No</th>
            {state?.daysInMonth?.map((day) => (
              <th style={{ backgroundColor: "#f8d7da" }} key={day}>{day}</th>
            ))}
            {Object.keys(tenderArray[0] || {})
              .filter(
                (key) =>
                  (isNaN(key) || key < 1 || key > 31) &&
                  key !== "F_AttMasterH" &&
                  key !== "F_LabourJoiningMaster"
              )
              .map((key) => (
                <th style={{ backgroundColor: "#f8d7da" }} key={key}>{key}</th>
              ))}
          </tr>
        </thead>

        <tbody style={{ backgroundColor: "#FAF4E2" }}>
          {" "}
          {/* Peach Background */}
          {tenderArray.map((item, index) => (
            <tr  key={index}>
              <td style={{ backgroundColor: "#FAF4E2" }}>
                <input
                  type="checkbox"
                  checked={selectedRows.includes(index)}
                  onChange={() => handleRowSelection(index)}
                />
              </td>

              <td style={{ backgroundColor: "#FAF4E2" }}>{index + 1}</td>
              {Object.keys(item)
                .filter(
                  (key) =>
                    key !== "F_AttMasterH" && key !== "F_LabourJoiningMaster"
                )
                .map((key) => {
                  const value = String(item[key] ?? "").trim();
                  let bgColor =
                    value === "P (By photo)" || value === "P (Normal)"
                      ? "green"
                      : value === "A"
                      ? "red"
                      : "transparent";
                  let textColor = value === "A" ? "white" : "black";

                  return (
                    <td
                      key={key}
                      style={{
                        backgroundColor: bgColor,
                        color: textColor,
                        textAlign: "center",
                        padding: "5px",
                      }}
                    >
                      {value === "P (By photo)" || value === "P (Normal)" ? (
                        <button
                          //onClick={() => handleOpenModal(item)}
                          onClick={() => handleLabour(item, key)}
                          style={{
                            backgroundColor: "white",
                            color: "green",
                            border: "1px solid green",
                            padding: "3px 8px",
                            cursor: "pointer",
                            borderRadius: "5px",
                          }}
                        >
                          {value}
                        </button>
                      ) : key === "Web_Total" ? (
                        <input
                          type="number"
                          value={
                            item.Web_Total ? item.Web_Total : item.VerifyTotal
                          }
                          name="Total"
                          onChange={(e) => handleChange1(e, item)}
                        />
                      ) :key === "IsLock" ? (
                        <ReactToggle
                          checked={item.IsLock === true || item.IsLock === 1} // treat 1 as true
                          onChange={() => handleAddLock(item)}
                        />
                      )
                      
                       : (
                        value || "Null"
                      )}
                    </td>
                  );
                })}
            </tr>
          ))}
        </tbody>
      </Table>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "18vh",
        }}
      >
        <span style={{ marginRight: "20px" }}>
          <Button
            style={{
              backgroundColor: "#3A7D44",
              border: "none",
              color: "black",
            }}
            className="d-flex align-items-center mt-2"
            onClick={handlebtn1}
          >
            <span>SEND TO DEMAND ATTENDENCE ONLY</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button>
         </span>
          </div>

          <div>

          <span>

          {tenderArray.every(
            (obj) =>
              obj.VerifyTotal != null &&
              obj.VerifyTotal != undefined &&
              Number(obj.VerifyTotal) > 0
             ) && (
            <button
            style={{
              backgroundColor: "#3A7D44",
              border: "none",
              color: "black",
            }}
            className="d-flex align-items-center mt-2"
              onClick={() => handleVerifyTotal()}
            >
              Verify By Office
            </button>
          )}
        </span>
      </div>

      <Modal isOpen={modalOpen} toggle={() => setModalOpen(false)}>
        <ModalHeader toggle={() => setModalOpen(false)}>
          Attendance Details
        </ModalHeader>
        <ModalBody>
          {selectedData.selectedData && ( // Ensure selectedData contains data
            <Table bordered>
              <thead>
                <tr>
                  <th className="text-center bg-light">Name</th>
                  <th className="text-center bg-light">Date</th>
                  <th className="text-center bg-light">Photo</th>
                </tr>
              </thead>
              <tbody>
                {selectedData.selectedData.map((lab, index) => (
                  <tr key={index}>
                    <td>{lab.SupervisorName || "No Name"}</td>
                    <td>{lab.FormattedDate || "No Date"}</td>
                    <td>
                      {/* <img
                        src={
                          lab?.AttPhoto
                            ? `${API_WEB_URLS.IMAGEURL}${lab.AttPhoto}`
                            : "default-image-url.jpg"
                        }
                        alt="Labour"
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "5px",
                        }}
                      /> */}

                      <a
                        href={`${API_WEB_URLS.IMAGEURL}${lab.AttPhoto}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View File
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={() => setModalOpen(false)}>
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default AttendenceReport;
