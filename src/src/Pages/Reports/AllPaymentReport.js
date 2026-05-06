import React, { useState, useEffect } from 'react';
import { Card, CardBody, Table, Row, Col, Input, Label } from 'reactstrap';
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useDispatch } from 'react-redux';
import { Fn_FillListData } from '../../store/Functions';
import { API_WEB_URLS } from '../../constants/constAPI';

const ALLPaymentReport = () => {
  const dispatch = useDispatch();
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  
  const [state, setState] = useState({
    id: 0,
    SentArray: [],
    ReceiptArray: [],
    DemandArray: [],
  });

  const API_URL = `${API_WEB_URLS.MASTER}/0/token/PaymentSentReport`;
  const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/PaymentReceiptReport`;
  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/PaymentDemandReport`;

  const months = [
    { Id: 0, Name: "Select Month" },
    { Id: 1, Name: "January" },
    { Id: 2, Name: "February" },
    { Id: 3, Name: "March" },
    { Id: 4, Name: "April" },
    { Id: 5, Name: "May" },
    { Id: 6, Name: "June" },
    { Id: 7, Name: "July" },
    { Id: 8, Name: "August" },
    { Id: 9, Name: "September" },
    { Id: 10, Name: "October" },
    { Id: 11, Name: "November" },
    { Id: 12, Name: "December" }
  ];

  const years = [
    { Id: 0, Name: "Select Year" },
    ...Array.from({ length: 10 }, (_, i) => {
      const year = new Date().getFullYear() - i;
      return { Id: year, Name: year.toString() };
    })
  ];

  // Set initial values after component mount
  useEffect(() => {
    if (!selectedMonth) {
      setSelectedMonth(months[0].Name);
    }
    if (!selectedYear) {
      setSelectedYear(years[0].Name);
    }
  }, []);

  // Fetch report data when year or month changes
  useEffect(() => {
    if (selectedYear && selectedMonth) {
      const monthId = months.find(m => m.Name === selectedMonth)?.Id;
      if (monthId) {
        try {
          Fn_FillListData(
            dispatch,
            setState,
            "SentArray",
            `${API_URL}/Id/${monthId}`
          );
          Fn_FillListData(
            dispatch,
            setState,
            "ReceiptArray",
            `${API_URL1}/Id/${monthId}`
          );
          Fn_FillListData(
            dispatch,
            setState,
            "DemandArray",
            `${API_URL2}/Id/${monthId}`
          );
        } catch (error) {
          console.error("Error fetching report data:", error);
        }
      }
    }
  }, [selectedYear, selectedMonth, dispatch]);

  const TableSection = ({ title, data, bgColor }) => (
    <div style={{ flex: 1, margin: '0 5px' }}>
      <div style={{ backgroundColor: bgColor, padding: '8px', textAlign: 'center', fontWeight: 'bold' }}>
        {title}
      </div>
      <Table bordered style={{ marginBottom: 0 }}>
        <thead>
          <tr>
            <th>DATE</th>
            <th>FILE NO.</th>
            <th>AMOUNT</th>
          </tr>
        </thead>
        <tbody>
          {data && data.map((row, index) => (
            <tr key={index}>
              <td>{row.Date}</td>
              <td>{row.FileNo}</td>
              <td>{row.Amount}</td>
            </tr>
          ))}
          {[...Array(10 - (data?.length || 0))].map((_, index) => (
            <tr key={'empty-' + index}>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );

  const calculateTotals = (data) => {
    if (!data) return {};
    
    const thisMonth = data.filter(item => 
      new Date(item.Date).getMonth() + 1 === months.find(m => m.Name === selectedMonth)?.Id &&
      new Date(item.Date).getFullYear() === parseInt(selectedYear)
    ).reduce((sum, item) => sum + (parseFloat(item.Amount) || 0), 0);

    const oldMonth = data.filter(item => 
      new Date(item.Date).getMonth() + 1 < months.find(m => m.Name === selectedMonth)?.Id &&
      new Date(item.Date).getFullYear() === parseInt(selectedYear)
    ).reduce((sum, item) => sum + (parseFloat(item.Amount) || 0), 0);

    const yearlyTotal = data.filter(item => 
      new Date(item.Date).getFullYear() === parseInt(selectedYear)
    ).reduce((sum, item) => sum + (parseFloat(item.Amount) || 0), 0);

    return {
      thisMonth,
      oldMonth,
      yearlyTotal,
      verifyTotal: yearlyTotal,
      due: 0
    };
  };

  const TotalSection = ({ data, type }) => {
    const totals = calculateTotals(data);
    
    const getTotals = () => {
      switch(type) {
        case 'verify':
          return [
            { label: 'OLD MONTH', value: totals.oldMonth },
            { label: 'THIS MONTH', value: totals.thisMonth },
            { label: 'YEARLY TOTAL', value: totals.yearlyTotal },
            { label: 'VERIFY THIS', value: totals.thisMonth },
            { label: 'VERIFY TOTAL', value: totals.verifyTotal },
            { label: 'DUE', value: totals.due }
          ];
        case 'sent':
          return [
            { label: 'VERIFY TOTAL', value: totals.verifyTotal },
            { label: 'SEND OLD', value: totals.oldMonth },
            { label: 'SEND THIS', value: totals.thisMonth },
            { label: 'TOTAL SEND', value: totals.yearlyTotal },
            { label: 'DUE', value: totals.due }
          ];
        case 'received':
          return [
            { label: 'VERIFY TOTAL', value: totals.verifyTotal },
            { label: 'RECEIVED OLD', value: totals.oldMonth },
            { label: 'RECEIVED THIS', value: totals.thisMonth },
            { label: 'TOTAL RECEIVED', value: totals.yearlyTotal },
            { label: 'DUE', value: totals.due }
          ];
        default:
          return [];
      }
    };

    return (
      <Table bordered style={{ marginBottom: 0, marginTop: 'auto' }}>
        <tbody>
          {getTotals().map((item, index) => (
            <tr key={index}>
              <td style={{ backgroundColor: '#e9ecef', width: '60%' }}>{item.label}</td>
              <td style={{ textAlign: 'right' }}>{item.value?.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    );
  };

  return (
    <div className="page-content">
      <Breadcrumbs title="Reports" breadcrumbItem="EMD Ledger" />
      
      <Card>
        <CardBody>
          <Row className="mb-4">
            <Col md={3}>
              <div className="mb-3">
                <Label for="monthSelect">Select Month</Label>
                <Input
                  type="select"
                  id="monthSelect"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                >
                  <option value="">Select Month</option>
                  {months.map((month) => (
                    <option key={month.Id} value={month.Name}>
                      {month.Name}
                    </option>
                  ))}
                </Input>
              </div>
            </Col>
            <Col md={3}>
              <div className="mb-3">
                <Label for="yearSelect">Select Year</Label>
                <Input
                  type="select"
                  id="yearSelect"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                >
                  <option value="">Select Year</option>
                  {years.map((year) => (
                    <option key={year.Id} value={year.Name}>
                      {year.Name}
                    </option>
                  ))}
                </Input>
              </div>
            </Col>
          </Row>

          <div className="d-flex justify-content-between mb-3">
            <h5>YEAR {selectedYear || '--'}</h5>
            <h5>EMD LEDGER</h5>
            <h5>
              MONTH OF{' '}
              {(selectedMonth || '--').toString().toUpperCase()}{' '}
              {selectedYear || '--'}
            </h5>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <TableSection 
              title="DEMAND VERIFY" 
              data={state.DemandArray} 
              bgColor="#ffcccc"
            />
            <TableSection 
              title="PAYMENT SENT" 
              data={state.SentArray} 
              bgColor="#ffd580"
            />
            <TableSection 
              title="PAYMENT RECEIVED" 
              data={state.ReceiptArray} 
              bgColor="#d4a3ff"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
            <div style={{ width: '32%' }}>
              <TotalSection data={state.DemandArray} type="verify" />
            </div>
            <div style={{ width: '32%' }}>
              <TotalSection data={state.SentArray} type="sent" />
            </div>
            <div style={{ width: '32%' }}>
              <TotalSection data={state.ReceiptArray} type="received" />
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default ALLPaymentReport;
