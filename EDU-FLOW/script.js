// Login function  
function login() {  
  let role = document.getElementById('roleSelect').value;  
  document.getElementById('loginPage').classList.add('hidden');  
  if (role === 'teacher') {  
    document.getElementById('teacherDashboard').classList.remove('hidden');  
  } else {  
    document.getElementById('govtDashboard').classList.remove('hidden');  
  }  
}  
  
// Google Sheets gviz/tq JSON URL  
const sheetJSONURL = "https://docs.google.com/spreadsheets/d/1Q9E894LFURKadLXYiW_pk_bvcKyTpd1xdb461vMG16s/gviz/tq?tq=SELECT%20*&sheet=Sheet1";

// Fetch and parse Google Sheets JSON  
async function loadAttendanceData() {  
    const response = await fetch(sheetJSONURL);  
    const textData = await response.text();  
    const jsonData = JSON.parse(textData.match(/google\.visualization\.Query\.setResponse\((.*)\)/s)[1]);  
  
    const tableBody = document.querySelector("#attendanceTable tbody");  
    tableBody.innerHTML = ""; // Clear previous data  
  
    const rows = jsonData.table.rows;  
    rows.forEach(row => {
        const cols = row.c.map(cell => cell ? cell.v : "");

        const name = cols[0];         // Himanshu-G, Jaya-Paliwal
        const date = cols[1];         // 20/09/2025
        const time = cols[2];         // 19:35:29

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${name}</td>
            <td>${date}</td>
            <td>${time}</td>
            <td><button onclick="markPresent(this)">Mark (RFID)</button></td>
        `;
        tableBody.appendChild(tr);
    });  
}  
  
function showAttendancePage() {  
    document.getElementById('teacherDashboard').classList.add('hidden');  
    document.getElementById('attendancePage').classList.remove('hidden');  
    loadAttendanceData();  
}  
  
// Mark attendance  
function markPresent(btn) {  
    btn.innerText = "Present ✔";  
    btn.style.background = "green";  
}  
  
// Language switch  
function changeLanguage() {  
    let lang = document.getElementById('languageSelect').value;  
    if (lang === "hi") {  
        document.getElementById('loginTitle').innerText = "EDU-FLOW में लॉगिन करें";  
        document.getElementById('roleLabel').innerText = "भूमिका चुनें:";  
        document.getElementById('usernameLabel').innerText = "उपयोगकर्ता नाम";  
        document.getElementById('passwordLabel').innerText = "पासवर्ड";  
        document.getElementById('teacherTitle').innerText = "शिक्षक डैशबोर्ड - EDU-FLOW";  
        document.getElementById('classSelectLabel').innerText = "कक्षा चुनें:";  
        document.getElementById('govtTitle').innerText = "सरकारी डैशबोर्ड - EDU-FLOW";  
        document.getElementById('schoolSummaryTitle').innerText = "विद्यालयवार उपस्थिति सारांश";  
        document.getElementById('graphTitle').innerText = "उपस्थिति ग्राफ";  
        document.getElementById('teacherReportTitle').innerText = "शिक्षक रिपोर्ट";  
        document.getElementById('attendanceTitle').innerText = "उपस्थिति सूची";  
        document.getElementById('studentInfoTitle').innerText = "छात्र जानकारी";  
    } else {  
        location.reload(); // reload back to English  
    }  
}