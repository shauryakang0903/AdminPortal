import {
  FileText,
  GraduationCap,
  Home,
  LogOut,
  Settings,
  UserCog,
  Users,
} from "lucide-react";
import { useState } from "react";

import "./styles/global.css";
import "./styles/layout.css";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const menu = [
    { id: "dashboard", name: "Dashboard", icon: <Home size={20} /> },
    { id: "cohort", name: "Cohort Management", icon: <GraduationCap size={20} /> },
    { id: "candidate", name: "Candidate Management", icon: <Users size={20} /> },
    { id: "trainer", name: "Trainer Management", icon: <UserCog size={20} /> },
    { id: "reports", name: "Reports", icon: <FileText size={20} /> },
    { id: "settings", name: "Settings", icon: <Settings size={20} /> },
  ];

  function renderPage() {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />;

      case "cohort":
        return <Cohort />;

      case "candidate":
        return <Candidate />;

      case "trainer":
        return <Trainer />;

      case "reports":
        return <Reports />;

      case "settings":
        return <SettingsPage />;

      default:
        return <Dashboard />;
    }
  }

  return (
    <div className="dashboard">

      <aside className="sidebar">

        <div className="logo">

          <div className="logo-box">IHFC</div>

          <div>
            <h2>KVTTP LMS</h2>
            <p>Administrator Portal</p>
          </div>

        </div>

        <div className="menu">

          {menu.map((item) => (
            <button
              key={item.id}
              className={
                activePage === item.id
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => setActivePage(item.id)}
            >
              {item.icon}
              {item.name}
            </button>
          ))}

        </div>

        <button className="logout">

          <LogOut size={18} />

          Logout

        </button>

      </aside>

      <main className="main">

        <header className="topbar">

          <div>

            <h2>IHFC KVTTP Learning Management System</h2>

            <p>Admin Portal</p>

          </div>

        </header>

        <div className="content">

          {renderPage()}

        </div>

      </main>

    </div>
  );
}

function Dashboard() {
  return (
    <>
      <h1>Welcome Administrator</h1>

      <br />

      <h3>Quick Actions</h3>

      <br />

      <button className="primary-btn">Create Cohort</button>

      <button
        className="primary-btn"
        style={{ marginLeft: 15 }}
      >
        Register Candidate
      </button>

      <button
        className="primary-btn"
        style={{ marginLeft: 15 }}
      >
        Add Trainer
      </button>

      <br />
      <br />
      <br />

      <div className="card">

        <h2>Training Workflow</h2>

        <br />

        <p>

          Create Cohort

          <br />

          ↓

          <br />

          Upload Google Form Response

          <br />

          ↓

          <br />

          Assign Trainer

          <br />

          ↓

          <br />

          Training Starts

          <br />

          ↓

          <br />

          Certificates Issued

        </p>

      </div>
    </>
  );
}

function Cohort() {
  return (
    <div className="card">

      <h2>Create Cohort</h2>

      <br />

      <input placeholder="Cohort Number" />

      <br /><br />

      <input placeholder="Domain" />

      <br /><br />

      <input placeholder="Region" />

      <br /><br />

      <input placeholder="Venue" />

      <br /><br />

      <input type="date" />

      <br /><br />

      <input type="date" />

      <br /><br />

      <button className="primary-btn">

        Create Cohort

      </button>

    </div>
  );
}

function Candidate(){

return(

<>

<div className="page-header">

<div>

<h1>Candidate Management</h1>

<p>Bulk upload Google Form responses or register manually.</p>

</div>

</div>

<div className="card">

<h2 className="section-title">

Register Candidate

</h2>

<button className="primary-btn">

Upload Google Form Response

</button>

<br/><br/>

<div className="form-grid">

<div className="form-group">

<label>KV Code *</label>

<input placeholder="KV Code"/>

</div>

<div className="form-group">

<label>Candidate Name *</label>

<input placeholder="Candidate Name"/>

</div>

<div className="form-group">

<label>Mobile Number *</label>

<input placeholder="Mobile"/>

</div>

<div className="form-group">

<label>Email *</label>

<input placeholder="Email"/>

</div>

<div className="form-group">

<label>Assign Cohort *</label>

<select>

<option>Select Cohort</option>

</select>

</div>

</div>

<br/>

<button className="primary-btn">

Register Candidate

</button>

</div>

<div className="card" style={{marginTop:"25px"}}>

<h2 className="section-title">

Registered Candidates

</h2>

<table className="data-table">

<thead>

<tr>

<th>KV Code</th>

<th>Candidate Name</th>

<th>Mobile</th>

<th>Email</th>

<th>Cohort</th>

<th>Action</th>

</tr>

</thead>

<tbody>

<tr>

<td colSpan="6" className="empty-row">

No candidates registered yet.

</td>

</tr>

</tbody>

</table>

</div>

</>

);

}

function Trainer() {

  return (

    <>

      <div className="page-header">

        <div>

          <h1>Trainer Management</h1>

          <p>Add trainers and assign them to a cohort.</p>

        </div>

      </div>

      <div className="card">

        <h2 className="section-title">Add Trainer</h2>

        <div className="form-grid">

          <div className="form-group">

            <label>Trainer Name *</label>

            <input placeholder="Enter trainer name"/>

          </div>

          <div className="form-group">

            <label>Mobile Number *</label>

            <input placeholder="Enter mobile number"/>

          </div>

          <div className="form-group">

            <label>Email Address *</label>

            <input placeholder="Enter email"/>

          </div>

          <div className="form-group">

            <label>Assign Cohort *</label>

            <select>

              <option>Select Cohort</option>

            </select>

          </div>

        </div>

        <br/>

        <button className="primary-btn">

          Save Trainer

        </button>

      </div>

      <div className="card" style={{marginTop:"25px"}}>

<h2 className="section-title">

Registered Trainers

</h2>

<table className="data-table">

<thead>

<tr>

<th>Trainer Name</th>

<th>Mobile Number</th>

<th>Email</th>

<th>Assigned Cohort</th>

<th>Status</th>

<th>Action</th>

</tr>

</thead>

<tbody>

<tr>

<td colSpan="6" className="empty-row">

No trainers added yet.

</td>

</tr>

</tbody>

</table>

</div>
    </>

  );

}

function Reports() {
  return (
    <div className="card">

      <h2>Reports</h2>

      <br />

      <p>Attendance Report</p>

      <p>Training Report</p>

      <p>Feedback Report</p>

      <p>Certificate Report</p>

    </div>
  );
}

function SettingsPage() {
  return (
    <div className="card">

      <h2>Settings</h2>

      <br />

      <input placeholder="Organization Name" />

      <br /><br />

      <button className="primary-btn">

        Save Settings

      </button>

    </div>
  );
}