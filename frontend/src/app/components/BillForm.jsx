"use client";
import React, { useRef, useState, useEffect } from "react";
import "./BillForm.css";
import { formatTallyDate } from "../../utils/dateFormatters";
import { generatePDFBlob } from "./generatePdf";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const BillForm = () => {
  const [customItem, setCustomItem] = useState(false);
  const [formData, setFormData] = useState({
    billNo: "",
    referenceNo: "",
    date: "",
    waybill: "",
    ewaybillDate: "",
    partyName: "",
    salesLedger: "local_taxable",
    itemName: "",
    quantity: "",
    rate: "",
    taxType: "",
    cgstPercent: "",
    sgstPercent: "",
    igstPercent: "",
    roundoff: "",
    narration: "",
    address: "",
    vehicleNo: "",
    panNo: "",
    gstNo: "",
  });
  const [showPartyDetails, setShowPartyDetails] = useState(false);


  const inputRefs = useRef([]);
  const cgstRef = useRef();
  const sgstRef = useRef();
  const igstRef = useRef();
  const addressRef = useRef();
  const vehicleRef = useRef();
  const panRef = useRef();
  const gstRef = useRef();
  const nextMainInputRef = useRef(); // Focus returns here after popup
const handleChange = (e) => {
  const { name, value } = e.target;

  // Auto-sync SGST % with CGST % when CGST is selected
  if (name === "cgstPercent") {
    setFormData((prev) => ({
      ...prev,
      cgstPercent: value,
      sgstPercent: value, // sync SGST to match CGST
    }));
  } else {
    // Default behavior for other inputs
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
};


const handlePartyNameKeyDown = (e) => {
  if (e.key === "Enter" && formData.partyName.trim()) {
    setShowPartyDetails(true);
    setTimeout(() => addressRef.current?.focus(), 100); // Focus first sub field
  }
};

const handlePopupKeyDown = (e, field) => {
  if (e.key === "Enter") {
    if (field === "address") vehicleRef.current?.focus();
    else if (field === "vehicleNo") panRef.current?.focus();
    else if (field === "panNo") gstRef.current?.focus();
    else if (field === "gstNo") {
      setShowPartyDetails(false); // Hide popup
      setTimeout(() => nextMainInputRef.current?.focus(), 100); // Go to main form next input
    }
  }
};



  // const handleChange = (e) => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     [e.target.name]: e.target.value,
  //   }));
  // }



  const formatDate = (dateObj) => {
    if (!dateObj) return "";
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "2-digit",
    }).format(dateObj); // e.g., "12-Jul-25"
  };


  const toDateObject = (ddmmyyyy) => {
    if (!ddmmyyyy) return null;
    const [dd, mm, yyyy] = ddmmyyyy.split("-");
    return new Date(`${yyyy}-${mm}-${dd}`);
  };

  const formatWeekday = (ddmmyyyy) => {
    if (!ddmmyyyy) return "";
    const [dd, mm, yyyy] = ddmmyyyy.split("-");
    const date = new Date(`${yyyy}-${mm}-${dd}`);
    if (isNaN(date)) return "";
    return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(date);
  };


  const handleKeyNavigation = (e, index) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const next = inputRefs.current[index + 1];
      if (next) {
        next.focus();
      } else if (index === 13) {
        inputRefs.current[13]?.focus();
      }
    } else if (e.key === "Backspace" && e.target.value === "") {
      e.preventDefault();
      const prev = inputRefs.current[index - 1];
      if (prev) prev.focus();
    }
  };

  const amount = (Number(formData.quantity) || 0) * (Number(formData.rate) || 0);
  const cgstAmount = (amount * Number(formData.cgstPercent || 0)) / 100;
  const sgstAmount = (amount * Number(formData.sgstPercent || 0)) / 100;
  const igstAmount = (amount * Number(formData.igstPercent || 0)) / 100;
  const subtotal = amount + cgstAmount + sgstAmount + igstAmount;
  const roundoff = Math.round(subtotal) - subtotal;
  const total = subtotal + roundoff;


  const amounts = {
    amount,
    cgstAmount,
    sgstAmount,
    igstAmount,
    total,
    roundoff,
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const blob = await generatePDFBlob(formData);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Invoice_${formData.billNo || "Untitled"}.pdf`;
    a.click();
  };

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  return (
    <div>
      <form className="tally-header-form" onSubmit={handleSubmit}>
        <div className="main">
          <div className="left-section">
            <div className="row">
              <span className="labelSales">Sales</span>
              <span className="label">No.</span>
              <input
                ref={(el) => (inputRefs.current[0] = el)}
                name="billNo"
                value={formData.billNo}
                onChange={handleChange}
                className="highlight-input billNo"
                onKeyDown={(e) => handleKeyNavigation(e, 0)}
              />

            </div>

            <div>

            </div>

            <div className="row">
              <span className="label">Reference No</span>
              <input
                ref={(el) => (inputRefs.current[1] = el)}
                name="referenceNo"
                value={formData.referenceNo}
                onChange={handleChange}
                className="input"
                onKeyDown={(e) => handleKeyNavigation(e, 1)}
              />
              <span className="label" style={{ marginLeft: "40px" }}>Date</span>
              <DatePicker
                selected={toDateObject(formData.date)}
                onChange={(date) =>
                  setFormData((prev) => ({
                    ...prev,
                    date: formatDate(date),
                  }))
                }
                dateFormat="dd-MM-yyyy"
                className="input"
              />
            </div>

            <div className="row">
              {/* <span className="labelSales">Sales</span> */}
              <span className="label" >E-way Bill No. </span>
              <input
                ref={(el) => (inputRefs.current[2] = el)}
                type="input"
                name="waybill"
                value={formData.waybill}
                onChange={handleChange}
                className="input"
                onKeyDown={(e) => handleKeyNavigation(e, 2)}
              />
              <span className="label" style={{ marginLeft: "40px" }}>E-WayBill Date</span>
              <DatePicker
                selected={toDateObject(formData.ewaybillDate)}
                onChange={(date) =>
                  setFormData((prev) => ({
                    ...prev,
                    ewaybillDate: formatDate(date),
                  }))
                }
                dateFormat="dd-MM-yyyy"
                className="input"
              />

            </div>



            <div className="row">
              <span className="label">Party A/c name</span>
              <input
                ref={(el) => (inputRefs.current[3] = el)}
                name="partyName"
                value={formData.partyName}
                onChange={handleChange}
                className="input bold-text"
                 onKeyDown={handlePartyNameKeyDown}
                // onKeyDown={(e) => handleKeyNavigation(e, 3)}
              />
            </div>

{showPartyDetails && (
  <div className="popup-form">
    <div className="row">
      <span className="label">Address</span>
      <input
        name="address"
        ref={addressRef}
        value={formData.address}
        onChange={handleChange}
        onKeyDown={(e) => handlePopupKeyDown(e, "address")}
        className="input"
      />
    </div>

    <div className="row">
      <span className="label">Vehicle No</span>
      <input
        name="vehicleNo"
        ref={vehicleRef}
        value={formData.vehicleNo}
        onChange={handleChange}
        onKeyDown={(e) => handlePopupKeyDown(e, "vehicleNo")}
        className="input"
      />
    </div>

    <div className="row">
      <span className="label">PAN No</span>
      <input
        name="panNo"
        ref={panRef}
        value={formData.panNo}
        onChange={handleChange}
        onKeyDown={(e) => handlePopupKeyDown(e, "panNo")}
        className="input"
      />
    </div>

    <div className="row">
      <span className="label">GST No</span>
      <input
        name="gstNo"
        ref={gstRef}
        value={formData.gstNo}
        onChange={handleChange}
        onKeyDown={(e) => handlePopupKeyDown(e, "gstNo")}
        className="input"
      />
    </div>
  </div>
)}




            <div className="row gray-text">Current balance <span className="data">16,22,759.00 Dr</span></div>
            <div className="row gray-text">
              Turnover (last yr)
              <span className="data">15,17,522.00 Dr</span>
              <span className="sub-data">(this yr)</span>
              <span className="data">11,18,287.00 Dr</span>
            </div>

            <div className="row">
              <label className="label" htmlFor="salesLedger">Sales ledger</label>
              <select
               ref={nextMainInputRef}
                // ref={(el) => (inputRefs.current[4] = el)}
                name="salesLedger"
                className="bold-text input"
                value={formData.salesLedger}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyNavigation(e, 4)}
              >
                <option value="local_taxable">LOCAL TAXABLE SALES UNDER GST</option>
                <option value="local_taxable">CENTRAL TAXABLE SALES UNDER GST</option>
                <option value="export">EXPORT SALES</option>
                <option value="exempt">EXEMPT SALES</option>
              </select>
            </div>

            <div className="row gray-text">Current balance <span className="data">25,94,493.56 Cr</span></div>
          </div>
          <div className="right-section">
            <div className="data">
              {formData.date ? formatDate(toDateObject(formData.date)) : "dd-mmm-yy"}
            </div>
            <div className="gray-text">
              {formData.date ? formatWeekday(formData.date) : "Day"}
            </div>
          </div>
        </div>


        {/* Item Section */}
        <div className="tally-item-section">
          <div className="item-header row">
            <div className="col name">Name of Item</div>
            <div className="col qty">Quantity</div>
            <div className="col rate">Rate</div>
            <div className="col per">per</div>
            <div className="col amt">Amount</div>
          </div>

          <div className="item-row row">
            <div className="col name">
              {!customItem ? (
                <select
                  ref={(el) => (inputRefs.current[5] = el)}
                  name="itemName"
                  className="input"
                  value={formData.itemName}
                  onChange={(e) => {
                    if (e.target.value === "others") {
                      setCustomItem(true);
                      setFormData({ ...formData, itemName: "" });
                    } else {
                      setFormData({ ...formData, itemName: e.target.value });
                    }
                  }}
                  onKeyDown={(e) => handleKeyNavigation(e, 5)}
                >
                  <option value="">-- Select Item --</option>
                  <option value="DHALAI REPO LD/PLASTIC SHEET">DHALAI REPO LD/PLASTIC SHEET</option>
                  <option value="HDPE SHEET">HDPE SHEET</option>
                  <option value="others">Others</option>
                </select>
              ) : (
                <input
                  ref={(el) => (inputRefs.current[5] = el)}
                  name="itemName"
                  className="input"
                  placeholder="Enter item name"
                  value={formData.itemName}
                  onChange={handleChange}
                  onBlur={() => {
                    if (!formData.itemName.trim()) setCustomItem(false);
                  }}
                  onKeyDown={(e) => handleKeyNavigation(e, 5)}
                />
              )}
            </div>

            <div className="col qty">
              <input
                ref={(el) => (inputRefs.current[6] = el)}
                name="quantity"
                className="input right"
                placeholder="Qty"
                value={formData.quantity}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyNavigation(e, 6)}
              />
              <div className="sub-text">({(Number(formData.quantity) / 1000 || 0).toFixed(3)} MTS)</div>
            </div>

            <div className="col rate">
              <input
                ref={(el) => (inputRefs.current[7] = el)}
                name="rate"
                className="input right"
                placeholder="Rate"
                value={formData.rate}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyNavigation(e, 7)}
              />
            </div>

            <div className="col per">KG</div>

            <div
              ref={(el) => (inputRefs.current[8] = el)}
              className="col amt"
              id="amt"
              // ref={amtRef}
              tabIndex="0"
              //  onKeyDown={(e) => handleKeyNavigation(e, 8)}
              // value={amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              onKeyDown={(e) => handleKeyNavigation(e, 8)}
            >
              {amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
          </div>


          {/* Tax Selection */}
         <div className="item-row row taxes">
  {/* Tax Type Dropdown */}
  <select
    name="taxType"
    ref={(el) => (inputRefs.current[9] = el)}
    className="input taxOption"
    value={formData.taxType}
    onChange={(e) => {
      handleChange(e);
      const selected = e.target.value;
      setTimeout(() => {
        if (selected === "cgst") cgstRef.current?.focus();
        else if (selected === "sgst") sgstRef.current?.focus();
        else if (selected === "igst") igstRef.current?.focus();
      }, 0);
    }}
    onKeyDown={(e) => handleKeyNavigation(e, 9)}
  >
    <option value="">--Select Tax-Type--</option>
    <option value="cgst">CGST</option>
    <option value="sgst">SGST</option>
    <option value="igst">IGST</option>
    <option value="none">None</option>
  </select>

  {/* CGST Selection */}
{formData.taxType === "cgst" && (
  <>
  <div className="lines">
        {/* CGST Row */}
    <div className="row td-tax cname">
      {/* <div className="col label">CGST</div> */}
      <select
        name="cgstPercent"
        ref={(el) => {
          cgstRef.current = el;
          inputRefs.current[10] = el;
        }}
        className="input col name "
        value={formData.cgstPercent}
        onChange={handleChange}
        onKeyDown={(e) => handleKeyNavigation(e, 10)}
      >
        <option value="">Select %</option>
        <option value="2.5">2.5%</option>
        <option value="6">6%</option>
        <option value="9">9%</option>
        <option value="14">14%</option>
      </select>
      <div
        className="col value"
        tabIndex="0"
        ref={(el) => (inputRefs.current[11] = el)}
        onKeyDown={(e) => handleKeyNavigation(e, 11)}
      >
        {cgstAmount.toFixed(2)}
      </div>
    </div>

    {/* SGST Row */}
    <div className="row td-tax c-tax">
      <div className="col label slabel">SGST</div>
      <select
        name="sgstPercent"
        ref={(el) => {
          sgstRef.current = el;
          inputRefs.current[12] = el;
        }}
        className="input col name sname"
        value={formData.sgstPercent}
        onChange={handleChange}
        onKeyDown={(e) => handleKeyNavigation(e, 12)}
      >
        <option value="">Select %</option>
        <option value="2.5">2.5%</option>
        <option value="6">6%</option>
        <option value="9">9%</option>
        <option value="14">14%</option>
      </select>
      <div
        className="col value"
        tabIndex="0"
        ref={(el) => (inputRefs.current[13] = el)}
        onKeyDown={(e) => handleKeyNavigation(e, 13)}
      >
        {sgstAmount.toFixed(2)}
      </div>
    </div>
  </div>

  </>
)}


  {/* IGST Selection */}
  {formData.taxType === "igst" && (
    <div className="row td-tax">
      <select
        name="igstPercent"
        ref={(el) => {
          igstRef.current = el;
          inputRefs.current[10] = el;
        }}
        className="input col name"
        value={formData.igstPercent}
        onChange={handleChange}
        onKeyDown={(e) => handleKeyNavigation(e, 10)}
      >
        <option value="">Select IGST %</option>
        <option value="5">5%</option>
        <option value="12">12%</option>
        <option value="18">18%</option>
        <option value="28">28%</option>
      </select>
      <div
        className="col value"
        tabIndex="0"
        ref={(el) => (inputRefs.current[11] = el)}
        onKeyDown={(e) => handleKeyNavigation(e, 11)}
      >
        {igstAmount.toFixed(2)}
      </div>
    </div>
  )}
</div>







          <div className="round-off item-row row">
            <label className="label" >Round-Off</label>
            <input id="round-off" name="round-off" className="highlight-input right" value={roundoff.toFixed(2)}></input>
          </div>
          {/* Narration */}
          <div className="row narration-row">
            <span>Narration:</span>&nbsp;
            <input
              ref={(el) => (inputRefs.current[12] = el)}
              id="narration"
              name="narration"
              className="input"
              placeholder="Enter narration"
              value={formData.narration}
              onChange={handleChange}
              onKeyDown={(e) => handleKeyNavigation(e, 12)}
            />
          </div>




        </div>
        <div className="row total-row">
          {/* <div className="col name"></div> */}
          {/* <div className="col qty">{Number(formData.quantity).toLocaleString()} KG</div> */}
          <div className="col amt right">
            {total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
        </div>
        <div className="sbt-btn">
          <button type="submit" tabIndex="0" ref={(el) => (inputRefs.current[13] = el)}
            >Generate Invoice</button>
        </div>

      </form>
    </div>
  );
};

export default BillForm;

