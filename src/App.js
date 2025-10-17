import React, { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./App.css";


function App() {
  const [showPreview, setShowPreview] = useState(false);
  const [overview, setOverview] = useState({
    Name: "",
    tripTitle: "",
    duration: "",
    travelers: "",
    depfrom: "",
    dest: "",
    from: "",
    to: "",
  });
  const [days, setDays] = useState([
    { id: 1, date: "", title: "", morning: "", afternoon: "", evening: "", image: ""},
  ]);
  const [flights, setFlights] = useState([
  { id: 1, date: "", flightName: "", flightNumber: "", depfrom: "", dest: "" },
]);
  const [hotel, setHotel] = useState({
    name: "",
    city: "",
    checkin: "",
    checkout: "",
    nights: "",
  });
  const [payment, setPayment] = useState({
    installment: "",
    amount: "",
    dueDate: "",
  });
  const [inclusions, setInclusions] = useState("");
  const [exclusions, setExclusions] = useState("");

  const pdfRef = useRef();

  const addDay = () => {
    setDays([
      ...days,
      { id: days.length + 1, date: "", title: "", morning: "", afternoon: "", evening: "", image: "" },
    ]);
  };

  const addFlight = () => {
  setFlights([
    ...flights,
    { id: flights.length + 1, date: "", flightName: "", flightNumber: "", depfrom: "", dest: "" },
  ]);
  
};

const handleFlightChange = (index, field, value) => {
  const updatedFlights = [...flights];
  updatedFlights[index][field] = value;
  setFlights(updatedFlights);
};

  const handleInputChange = (index, field, value) => {
    const updatedDays = [...days];
    updatedDays[index][field] = value;
    setDays(updatedDays);
  };

  const generatePDF = async () => {
    const input = pdfRef.current;

    input.style.transform = "scale(0.9)";  // You can adjust this value to scale the content down more or less
    input.style.transformOrigin = "top left";
    input.style.width = `${100 / 0.9}%`;

    const canvas = await html2canvas(input, { scale: 2,useCORS: true });

      input.style.transform = "none";  // Reset scaling to avoid affecting the rest of the UI
      input.style.width = "100%";

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("Travel_Itinerary.pdf");
  };

  return (
    <div className="container">
      {!showPreview ? (
        <>
          <h1>Travel Itinerary Builder</h1>

          <div className="section">
            <h2>Overview</h2>
            <input
              type="text"
              placeholder="Enter Your Name"
              value={overview.Name}
              onChange={(e) => setOverview({ ...overview, Name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Trip Title"
              value={overview.tripTitle}
              onChange={(e) => setOverview({ ...overview, tripTitle: e.target.value })}
            />
            <input
              type="number"
              placeholder="Duration (e.g., 5 Days)"
              value={overview.duration}
              onChange={(e) => setOverview({ ...overview, duration: e.target.value })}
            />
            <input
              type="text"
              placeholder="No. of Travelers"
              value={overview.travelers}
              onChange={(e) => setOverview({ ...overview, travelers: e.target.value })}
            />
            <input
              type="text"
              placeholder="Departure From"
              value={overview.depfrom}
              onChange={(e) => setOverview({ ...overview, depfrom: e.target.value })}
            />
            <input
              type="text"
              placeholder="Destination"
              value={overview.dest}
              onChange={(e) => setOverview({ ...overview, dest: e.target.value })}
            />
            <input
              type="text"
              placeholder="Departure Date"
              value={overview.from}
              onChange={(e) => setOverview({ ...overview, from: e.target.value })}
            />
            <input
              type="text"
              placeholder="Arrival Date"
              value={overview.to}
              onChange={(e) => setOverview({ ...overview, to: e.target.value })}
            />
          </div>

          <div className="section">
            <h2>Day-wise Plan</h2>
            {days.map((day, index) => (
              <div key={index} className="day-box">
                <h3>Day {day.id}</h3>
                <textarea
                  placeholder="Date"
                  value={day.date}
                  onChange={(e) => handleInputChange(index, "date", e.target.value)}
                />
                <textarea
                  placeholder="Title"
                  value={day.title}
                  onChange={(e) => handleInputChange(index, "title", e.target.value)}
                />
                <textarea
                  placeholder="Morning Activities"
                  value={day.morning}
                  onChange={(e) => handleInputChange(index, "morning", e.target.value)}
                />
                <textarea
                  placeholder="Afternoon Activities"
                  value={day.afternoon}
                  onChange={(e) => handleInputChange(index, "afternoon", e.target.value)}
                />
                <textarea
                  placeholder="Evening Activities"
                  value={day.evening}
                  onChange={(e) => handleInputChange(index, "evening", e.target.value)}
                />
              </div>
            ))}
            <button onClick={addDay}>+ Add Day</button>
          </div>
          
          <div className="section">
            <h2>Flight Details</h2>
            {flights.map((flight, index) => ( 
              <div key={flight.id} className="flight-box">
                <h3>Flight {flight.id}</h3>
                <input type="text" placeholder="Flight Date (e.g., Thu 10 Jan'24)" value={flight.date} 
                onChange={(e) => handleFlightChange(index, "date", e.target.value)}/>
                <input type="text" placeholder="Flight Number (e.g., AX-123)" value={flight.flightNumber}
                onChange={(e) => handleFlightChange(index, "flightNumber", e.target.value)}/>
                <input type="text" placeholder="Flight Name" value={flight.Name}
                onChange={(e) => handleFlightChange(index, "flightName", e.target.value)}/>
                <input type="text" placeholder="Departure From" value={flight.depfrom}
                onChange={(e) => handleFlightChange(index, "depfrom", e.target.value)}/>
                <input type="text" placeholder="Destination" value={flight.dest}
                onChange={(e) => handleFlightChange(index, "dest", e.target.value)}/>
              </div>
            ))}
            <button onClick={addFlight}>+ Add Flight</button>
          </div>

          <div className="section">
            <h2>Hotel Details</h2>
            <input
              type="text"
              placeholder="Hotel Name"
              value={hotel.name}
              onChange={(e) => setHotel({ ...hotel, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="City"
              value={hotel.city}
              onChange={(e) => setHotel({ ...hotel, city: e.target.value })}
            />
            <input
              type="date"
              placeholder="Check-in"
              value={hotel.checkin}
              onChange={(e) => setHotel({ ...hotel, checkin: e.target.value })}
            />
            <input
              type="date"
              placeholder="Check-out"
              value={hotel.checkout}
              onChange={(e) => setHotel({ ...hotel, checkout: e.target.value })}
            />
            <input
              type="number"
              placeholder="Nights"
              value={hotel.nights}
              onChange={(e) => setHotel({ ...hotel, nights: e.target.value })}
            />
          </div>

          <div className="section">
            <h2>Payment Details</h2>
            <input
              type="text"
              placeholder="Installment Number"
              value={payment.installment}
              onChange={(e) => setPayment({ ...payment, installment: e.target.value })}
            />
            <input
              type="text"
              placeholder="Amount"
              value={payment.amount}
              onChange={(e) => setPayment({ ...payment, amount: e.target.value })}
            />
            <input
              type="date"
              placeholder="Due Date"
              value={payment.dueDate}
              onChange={(e) => setPayment({ ...payment, dueDate: e.target.value })}
            />
          </div>

          <div className="section">
            <h2>Inclusions</h2>
            <textarea
              placeholder="Write inclusions..."
              value={inclusions}
              onChange={(e) => setInclusions(e.target.value)}
            />
          </div>

          <div className="section">
            <h2>Exclusions</h2>
            <textarea
              placeholder="Write exclusions..."
              value={exclusions}
              onChange={(e) => setExclusions(e.target.value)}
            />
          </div>

          <button className="generate-btn" onClick={() => setShowPreview(true)}>
            Preview Itinerary
          </button>
        </>
      ) : (
        <div ref={pdfRef} className="preview">
          <img src={"https://media.licdn.com/dms/image/v2/D560BAQESvNvMpxHaBQ/company-logo_200_200/B56ZfkfaWvHEAI-/0/1751885129914/vigovia_logo?e=2147483647&v=beta&t=2l1TUMEWFP88KMUQ4jeynmUWlQ9_iTvDhxoAbQ5XqdQ"} alt="Logo" className="logo" />
          <div className="header">
            <h2>Hi, {overview.Name || "Unknown"}!</h2>
            <h1>{overview.tripTitle || "Travel"} Itinerary</h1>
            <h3>{overview.duration} Days {overview.duration ? overview.duration-1 : 0} Nights</h3>
          </div>

          <div className="travelling">
            <div className="travel">
              <strong>Departure From :</strong>
              <p>{overview.depfrom || "N/A"}</p>
            </div>
            <div className="travel">
              <strong>Departure :</strong>
              <p>{overview.from || "N/A"}</p>
            </div>
            <div className="travel">
              <strong>Arrival :</strong> 
              <p>{overview.to || "N/A"}</p>
            </div>
            <div className="travel">
              <strong>Destination :</strong>
              <p>{overview.dest || "N/A"}</p>
            </div>
            <div className="travel">
              <strong>No. Of Travellers :</strong>
              <p>{overview.travelers || "N/A"}</p>
            </div>
          </div>

          {days.map((day, index) => (<div key={day.id} className="day-card">
    <div className="day-label">
      <p>Day {day.id}</p>
    </div>
    <div className="day-content">
      <div className="day-image">
        <img
          src={`https://picsum.photos/800/500?random=${index + 1}`}
          alt={`Day ${day.id}`}
        />
        <div className="date-title">
          <h2>{day.date}</h2>
          <p>{day.title}</p>
        </div>
      </div>
      <div className="day-plan">
        {["morning", "afternoon", "evening"].map((time) => (
                    <div key={time} className="plan-block">
                      <strong>{time.charAt(0).toUpperCase() + time.slice(1)}</strong>
                      <ul>
                        {day[time]
                          ? day[time]
                          .split(/[\n,]+/) // Split by newline OR comma
                          .filter((item) => item.trim() !== "") // Remove empty lines
                          .map((item, i) => (
                            <li key={i}>{item.trim()}</li>
                           ))
                          : <li>—</li>}
                      </ul>
                    </div>
                  ))}
      </div>
    </div>
  </div>
))}

  <div className="block">
  <h2>Flight Summary</h2>
  {flights.map((flight) => (
    <div key={flight.id} className="flight-summary-item">
      <p><strong>Flight {flight.id}: </strong>{flight.flightNumber} - {flight.date}</p>
      <p>Departure: {flight.depfrom}</p>
      <p>Destination: {flight.dest}</p>
    </div>
  ))}
</div>

  <div className="block">
            <h2>Hotel Details</h2>
            <p><b>{hotel.name}</b> – {hotel.city}</p>
            <p>
              Check-in: {hotel.checkin} | Check-out: {hotel.checkout} | Nights: {hotel.nights}
            </p>
          </div>

          <div className="block">
            <h2>Payment Details</h2>
            <p>Installment: {payment.installment}</p>
            <p>Amount: ₹{payment.amount}</p>
            <p>Due Date: {payment.dueDate}</p>
          </div>

          <div className="block">
            <h2>Inclusions</h2>
            <p>{inclusions}</p>
          </div>

          <div className="block">
            <h2>Exclusions</h2>
            <p>{exclusions}</p>
          </div>

          <div className="footer">
            <p>Thank you for choosing Vigovia Travels ✈️</p>
          </div>

        </div>
      )}
      <button className="download-btn" onClick={generatePDF}>
            Download PDF
          </button>
          <button className="back-btn" onClick={() => setShowPreview(false)}>
            Back to Edit
          </button>
    </div>
  );
}

export default App;
