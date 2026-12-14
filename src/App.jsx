
import { useMemo, useState } from "react";
import "./App.css";

const initialStudents = [
  { id: 1, rollNo: "101", name: "Rahul Sharma", email: "rahul@gmail.com", branch: "CSE", year: "2nd Year", status: "Active" },
  { id: 2, rollNo: "102", name: "Priya Reddy", email: "priya@gmail.com", branch: "ECE", year: "3rd Year", status: "Active" },
  { id: 3, rollNo: "103", name: "Arjun Kumar", email: "arjun@gmail.com", branch: "IT", year: "1st Year", status: "Inactive" },
  { id: 4, rollNo: "104", name: "Sneha Rao", email: "sneha@gmail.com", branch: "CSE", year: "4th Year", status: "Active" },
];

const emptyForm = {
  rollNo: "",
  name: "",
  email: "",
  branch: "CSE",
  year: "1st Year",
  status: "Active",
};

const navigation = [
  { label: "Dashboard", icon: "▦" },
  { label: "Students", icon: "♙" },
  { label: "Attendance", icon: "◷" },
  { label: "Courses", icon: "▤" },
  { label: "Settings", icon: "⚙" },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [activePage, setActivePage] = useState("Dashboard");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);

  const activeCount = students.filter(s => s.status === "Active").length;

  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const term = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(term) ||
        student.rollNo.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term);

      const matchesBranch =
        branchFilter === "All" || student.branch === branchFilter;

      const matchesYear =
        yearFilter === "All" || student.year === yearFilter;

      return matchesSearch && matchesBranch && matchesYear;
    });
  }, [students, search, branchFilter, yearFilter]);

  function openAddForm() {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }

  function openEditForm(student) {
    setFormData({ ...student });
    setEditingId(student.id);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  }

  function handleChange(e) {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const cleanData = {
      ...formData,
      rollNo: formData.rollNo.trim(),
      name: formData.name.trim(),
      email: formData.email.trim(),
    };

    if (!cleanData.rollNo || !cleanData.name || !cleanData.email) {
      alert("Please fill all required fields.");
      return;
    }

    const duplicate = students.some(student =>
      student.rollNo.toLowerCase() === cleanData.rollNo.toLowerCase() &&
      student.id !== editingId
    );

    if (duplicate) {
      alert("This roll number already exists.");
      return;
    }

    if (editingId !== null) {
      setStudents(prev =>
        prev.map(student =>
          student.id === editingId
            ? { ...student, ...cleanData }
            : student
        )
      );
    } else {
      setStudents(prev => [
        ...prev,
        { ...cleanData, id: Date.now() },
      ]);
    }

    closeForm();
  }

  function deleteStudent(id) {
    if (window.confirm("Do you really want to delete this student?")) {
      setStudents(prev => prev.filter(student => student.id !== id));
    }
  }

  function changePage(page) {
    setActivePage(page);
    setMobileMenu(false);
  }

  return (
    <div className="app-shell">

      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-logo">S</div>
          <div>
            <h2>StudentHub</h2>
            <span>Management Portal</span>
          </div>
        </div>

        <div className="nav-label">MAIN MENU</div>

        <nav className="navigation">
          {navigation.map(item => (
            <button
              key={item.label}
              className={`nav-item ${activePage === item.label ? "selected" : ""}`}
              onClick={() => changePage(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {activePage === item.label && <span className="nav-arrow">›</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">?</div>
            <strong>Need help?</strong>
            <p>Contact your administrator for support.</p>
          </div>

          <div className="profile">
            <div className="avatar">PS</div>
            <div className="profile-info">
              <strong>Administrator</strong>
              <span>Admin Account</span>
            </div>
            <span className="profile-dots">•••</span>
          </div>
        </div>
      </aside>

      {/* Main application */}
      <main className="main-area">

        {/* Topbar */}
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              ☰
            </button>
            <div>
              <span className="breadcrumb">Workspace /</span>
              <strong>{activePage}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <span className="online-indicator"></span>
            <span className="admin-label">Admin</span>
            <div className="avatar top-avatar">PS</div>
          </div>
        </header>

        <div className="page-content">

          {activePage === "Dashboard" || activePage === "Students" ? (
            <>
              {/* Page heading */}
              <section className="page-heading">
                <div>
                  <span className="eyebrow">OVERVIEW</span>
                  <h1>{activePage === "Dashboard" ? "Dashboard" : "Students"}</h1>
                  <p>Manage your students and academic information.</p>
                </div>

                <button className="primary-button" onClick={openAddForm}>
                  <span>＋</span> Add Student
                </button>
              </section>

              {/* Statistics */}
              <section className="stats-grid">
                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon blue">♙</div>
                    <span className="stat-tag">Total</span>
                  </div>
                  <p className="stat-title">Total Students</p>
                  <h2>{students.length}</h2>
                  <div className="stat-foot">Registered students</div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon green">✓</div>
                    <span className="stat-tag">Active</span>
                  </div>
                  <p className="stat-title">Active Students</p>
                  <h2>{activeCount}</h2>
                  <div className="stat-foot">Currently active</div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon purple">▤</div>
                    <span className="stat-tag">Academic</span>
                  </div>
                  <p className="stat-title">Courses</p>
                  <h2>12</h2>
                  <div className="stat-foot">Available courses</div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon orange">◷</div>
                    <span className="stat-tag">Average</span>
                  </div>
                  <p className="stat-title">Attendance</p>
                  <h2>92%</h2>
                  <div className="stat-foot">Sample attendance figure</div>
                </div>
              </section>

              {/* Student management */}
              <section className="students-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Student Directory</h2>
                    <p>View and manage all student records.</p>
                  </div>
                  <span className="record-badge">
                    {filteredStudents.length} Records
                  </span>
                </div>

                {/* Search */}
                <div className="toolbar">
                  <div className="search-box">
                    <span>⌕</span>
                    <input
                      placeholder="Search name, roll number or email..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                    />
                    {search && (
                      <button onClick={() => setSearch("")}>×</button>
                    )}
                  </div>

                  <select
                    value={branchFilter}
                    onChange={e => setBranchFilter(e.target.value)}
                  >
                    <option value="All">All Branches</option>
                    <option value="CSE">CSE</option>
                    <option value="ECE">ECE</option>
                    <option value="IT">IT</option>
                    <option value="EEE">EEE</option>
                    <option value="MECH">MECH</option>
                    <option value="CIVIL">CIVIL</option>
                  </select>

                  <select
                    value={yearFilter}
                    onChange={e => setYearFilter(e.target.value)}
                  >
                    <option value="All">All Years</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>

                {/* Table */}
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>STUDENT</th>
                        <th>ROLL NUMBER</th>
                        <th>BRANCH</th>
                        <th>YEAR</th>
                        <th>STATUS</th>
                        <th>ACTIONS</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredStudents.length > 0 ? (
                        filteredStudents.map(student => (
                          <tr key={student.id}>
                            <td>
                              <div className="student-cell">
                                <div className="student-avatar">
                                  {student.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <strong>{student.name}</strong>
                                  <span>{student.email}</span>
                                </div>
                              </div>
                            </td>

                            <td>
                              <span className="roll-number">
                                #{student.rollNo}
                              </span>
                            </td>

                            <td>{student.branch}</td>
                            <td>{student.year}</td>

                            <td>
                              <span className={`status-badge ${student.status.toLowerCase()}`}>
                                <span></span>
                                {student.status}
                              </span>
                            </td>

                            <td>
                              <div className="row-actions">
                                <button
                                  className="action-edit"
                                  onClick={() => openEditForm(student)}
                                >
                                  Edit
                                </button>
                                <button
                                  className="action-delete"
                                  onClick={() => deleteStudent(student.id)}
                                  aria-label={`Delete ${student.name}`}
                                >
                                  ×
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="empty-state">
                            <div>⌕</div>
                            <strong>No students found</strong>
                            <p>Try another search or change your filters.</p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="table-footer">
                  Showing {filteredStudents.length} of {students.length} students
                </div>
              </section>
            </>
          ) : (
            <section className="coming-soon">
              <div className="coming-icon">
                {navigation.find(item => item.label === activePage)?.icon}
              </div>
              <h1>{activePage}</h1>
              <p>This module is planned for a future development lesson.</p>
              <button className="primary-button" onClick={() => changePage("Dashboard")}>
                Back to Dashboard
              </button>
            </section>
          )}

          <footer className="app-footer">
            <span>© 2026 StudentHub</span>
            <span>Student Management System · Portfolio Project</span>
          </footer>
        </div>
      </main>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={closeForm}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <span className="eyebrow">STUDENT MANAGEMENT</span>
                <h2>{editingId !== null ? "Edit Student" : "Add New Student"}</h2>
                <p>Enter the student's academic details below.</p>
              </div>
              <button className="modal-close" onClick={closeForm}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Roll Number *
                  <input
                    name="rollNo"
                    value={formData.rollNo}
                    onChange={handleChange}
                    placeholder="e.g. 105"
                    required
                  />
                </label>

                <label>
                  Student Name *
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                  />
                </label>

                <label className="full-field">
                  Email Address *
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    required
                  />
                </label>

                <label>
                  Branch
                  <select name="branch" value={formData.branch} onChange={handleChange}>
                    <option>CSE</option>
                    <option>ECE</option>
                    <option>IT</option>
                    <option>EEE</option>
                    <option>MECH</option>
                    <option>CIVIL</option>
                  </select>
                </label>

                <label>
                  Academic Year
                  <select name="year" value={formData.year} onChange={handleChange}>
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                  </select>
                </label>

                <label className="full-field">
                  Student Status
                  <select name="status" value={formData.status} onChange={handleChange}>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="secondary-button" onClick={closeForm}>
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  {editingId !== null ? "Save Changes" : "Add Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
