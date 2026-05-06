import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Col, Container, Row } from 'reactstrap';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Fn_AddEditData, Fn_DisplayData, Fn_FillListData } from '../../store/Functions';
import { API_WEB_URLS } from '../../constants/constAPI';
import Breadcrumbs from '../../components/Common/Breadcrumb';

function AddEdit_LedgerMaster() {
  const API_URL_SAVE = `${API_WEB_URLS.LedgerMaster}/0/token`;
  const API_URL_EDIT = `${API_WEB_URLS.MASTER}/0/token/LedgerEdit/Id`;
  const API_URL = API_WEB_URLS.MASTER + "/0/token/LedgerGroupMaster";
  const [state, setState] = useState({
    id: 0,
    FillArray: [],
    formData: {},
    OtherDataScore: [],
    isProgress: true,
  });

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    const Id = (location.state && location.state.Id) || 0;
    Fn_FillListData(dispatch, setState, "FillArray", API_URL + "/Id/0");
    if (Id > 0) {
      setState(prevState => ({
        ...prevState,
        id: Id,
      }));
      Fn_DisplayData(dispatch, setState, Id, API_URL_EDIT);
    }
  }, [location.state, dispatch]);

  // Validation schema updated with new fields
  const validationSchema = Yup.object({
    Name: Yup.string().required('Name is required'),
    F_LedgerGroupMaster: Yup.string().required('Ledger Group is required'),
    IFSC: Yup.string()
      .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Invalid IFSC code format')
      .required('IFSC is required'),
    AccountNo: Yup.string()
      .matches(/^[0-9]{9,18}$/, 'Account number must be between 9 and 18 digits')
      .required('Account Number is required'),
    BankMobileNo: Yup.string()
      .matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
      .required('Bank Mobile No is required'),
    Bank_Address: Yup.string().required('Bank Address is required'),
    AccountHolderName: Yup.string().required('Account Holder Name is required'),
  });

  const handleSubmit = (values) => {
    const formData = new FormData();
    formData.append('Name', values.Name);
    formData.append('F_LedgerGroupMaster', values.F_LedgerGroupMaster);
    formData.append('IFSC', values.IFSC);
    formData.append('AccountNo', values.AccountNo);
    formData.append('BankMobileNo', values.BankMobileNo);
    formData.append('Bank_Address', values.Bank_Address);
    formData.append('AccountHolderName', values.AccountHolderName);

    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: state.id, formData } },
      API_URL_SAVE,
      true,
      'memberid',
      navigate,
      '/LedgerMaster'
    );
  };

  return (
    <div className='page-content'>
      <Container boxed={true}>
        <Breadcrumbs title="Ledger Master" breadcrumbItem="Masters" />
        <Formik
          initialValues={state.formData}
          enableReinitialize={true}
          validationSchema={validationSchema}
          onSubmit={(values) => handleSubmit(values)}
        >
          <Form className="form-horizontal">
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="F_LedgerGroupMaster" className="form-label">
                  Ledger Group
                </label>
                <Field
                  className="form-control"
                  as="select"
                  name="F_LedgerGroupMaster"
                >
                  <option value="">Select Ledger Group</option>
                  {state.FillArray.map((type) => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="F_LedgerGroupMaster"
                  component="div"
                  className="text-danger"
                />
              </Col>
            </Row>
            <Row>
              <Col lg='6' className="mb-3">
                <label htmlFor="Name" className="form-label">Name</label>
                <Field className="form-control" type="text" name="Name" />
                <ErrorMessage name="Name" component="div" className="text-danger" />
              </Col>
            </Row>

            {/* New Fields */}
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="AccountHolderName" className="form-label">Account Holder Name</label>
                <Field className="form-control" type="text" name="AccountHolderName" />
                <ErrorMessage name="AccountHolderName" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="AccountNo" className="form-label">Account Number</label>
                <Field className="form-control" type="text" name="AccountNo" />
                <ErrorMessage name="AccountNo" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="IFSC" className="form-label">IFSC</label>
                <Field className="form-control" type="text" name="IFSC" />
                <ErrorMessage name="IFSC" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="BankMobileNo" className="form-label">Bank Mobile No</label>
                <Field className="form-control" type="text" name="BankMobileNo" />
                <ErrorMessage name="BankMobileNo" component="div" className="text-danger" />
              </Col>
            </Row>
            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="Bank_Address" className="form-label">Bank Address</label>
                <Field className="form-control" type="text" name="Bank_Address" />
                <ErrorMessage name="Bank_Address" component="div" className="text-danger" />
              </Col>
            </Row>

            <button type="submit" className="btn btn-primary btn-block">Submit</button>
          </Form>
        </Formik>
      </Container>
    </div>
  );
}

export default AddEdit_LedgerMaster;