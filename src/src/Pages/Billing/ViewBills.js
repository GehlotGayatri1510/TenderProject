import React, { useState, useEffect } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import "bootstrap/dist/css/bootstrap.min.css";
import New_Table from "../New Tender/New_Table";
import { Fn_FillListData } from "../../store/Functions";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import "bootstrap/dist/css/bootstrap.min.css";

const ViewBills = () => {
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState(false);

  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/BillMaster";

  useEffect(() => {
    Fn_FillListData(dispatch, setTenderArray, "gridData", `${API_URL1}/Id/0`);
  }, []);

  return (
    <div>
      <div style={{ marginTop: "80px" }}>
        <Breadcrumbs title="BILL DETAILS" breadcrumbItem="BILL DETAILS" />
      </div>

      {tenderArray.length > 0 && (
        <New_Table
          data={tenderArray}
          headerBgColor="#f8d7da"
          SerialNoColor="#C6EBC5"
        />
      )}
    </div>
  );
};
export default ViewBills;
