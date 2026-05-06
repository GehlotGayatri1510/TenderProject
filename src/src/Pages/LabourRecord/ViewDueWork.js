import React from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
//import TenderTable from "./TenderTable";
import New_Table from "../New Tender/New_Table";
import { API_WEB_URLS } from "../../constants/constAPI";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import "bootstrap/dist/css/bootstrap.min.css";

const ViewDueWork = (props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
  const [state, setState] = useState({
    id: 0,
    formData: {},
    isProgress: true,
  });

  const API_URL = `${API_WEB_URLS.MASTER}/0/token/DueWorkLabourData`;

  useEffect(() => {
    Fn_FillListData(dispatch, setTenderArray, "gridData", `${API_URL}/Id/61`);
  }, [dispatch]);

  return (
    <div className="page-content">
      <div style={{ marginTop: "10px" }}>
        <Breadcrumbs
          title=" VIEW DUE WORK LABOUR-1"
          breadcrumbItem=" VIEWDUE WORK LABOUR-1"
        />
        <div style={{ overflowX: "auto" }}>
          {tenderArray.length > 0 && (
            <New_Table
              data={tenderArray}
              headerBgColor="#f8d7da"
              SerialNoColor="#cce5ff"
            />
          )}
        </div>
      </div>
    </div>
  );
};
export default ViewDueWork;
