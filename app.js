// ══════════════════════════════════════════════════════
// SVASTHIRA CLINIC MANAGEMENT SYSTEM — JS APPLICATION
// ══════════════════════════════════════════════════════

// ─── STATE & LOCALSTORAGE ───
let state = null;

const defaultDB = {
  patients: [
    {id:'P001',name:'Rajan Kumar',age:52,gender:'Male',phone:'98765 43210',blood:'A+',city:'Coimbatore',condition:'Kidney Stones, L4-L5 Disc, Piles',ref:'Walk-in',since:'2025-01-15'},
    {id:'P002',name:'Priya Meenakshi',age:34,gender:'Female',phone:'87654 32109',blood:'B+',city:'Vadavalli',condition:'Back Pain, Neck Pain',ref:'Dr. Rajan referral',since:'2025-02-20'},
    {id:'P003',name:'Suresh Velu',age:45,gender:'Male',phone:'76543 21098',blood:'O+',city:'Saravanampatti',condition:'Frozen Shoulder (Right)',ref:'Walk-in',since:'2025-03-10'},
    {id:'P004',name:'Lakshmi Nair',age:41,gender:'Female',phone:'65432 10987',blood:'AB+',city:'RS Puram',condition:'Weight Management, Skin Treatment',ref:'Priya referral',since:'2025-03-22'},
    {id:'P005',name:'Arjun Kumar',age:38,gender:'Male',phone:'54321 09876',blood:'B-',city:'Gandhipuram',condition:'Lumbar Spondylosis, Chronic Back Pain',ref:'Walk-in',since:'2025-04-05'},
    {id:'P006',name:'Meera Sundaram',age:29,gender:'Female',phone:'43210 98765',blood:'O+',city:'Peelamedu',condition:'PCOD, Hormonal Imbalance',ref:'Social media',since:'2025-04-18'},
    {id:'P007',name:'Karthik Raja',age:55,gender:'Male',phone:'32109 87654',blood:'A-',city:'Coimbatore',condition:'Arthritis, Joint Pain',ref:'Walk-in',since:'2025-05-02'},
  ],
  appointments: [
    {id:'A001',patientId:'P001',patient:'Rajan Kumar',date:'2025-06-10',time:'10:00 AM',doctor:'Dr. Svasthira',treatment:'Panchakarma',status:'Completed',notes:'Session 3 of 5'},
    {id:'A002',patientId:'P002',patient:'Priya Meenakshi',date:'2025-06-10',time:'11:30 AM',doctor:'Dr. Svasthira',treatment:'Back Pain Therapy',status:'In Progress',notes:'3rd visit'},
    {id:'A003',patientId:'P003',patient:'Suresh Velu',date:'2025-06-10',time:'01:00 PM',doctor:'Therapist A',treatment:'Varma Treatment',status:'Waiting',notes:''},
    {id:'A004',patientId:'P004',patient:'Lakshmi Nair',date:'2025-06-10',time:'03:30 PM',doctor:'Dr. Svasthira',treatment:'Weight Reduction',status:'Scheduled',notes:'Week 4'},
    {id:'A005',patientId:'P005',patient:'Arjun Kumar',date:'2025-06-10',time:'05:00 PM',doctor:'Dr. Svasthira',treatment:'Back Pain Therapy',status:'Scheduled',notes:''},
    {id:'A006',patientId:'P001',patient:'Rajan Kumar',date:'2025-06-16',time:'10:00 AM',doctor:'Dr. Svasthira',treatment:'Panchakarma',status:'Scheduled',notes:'Session 4 of 5'},
    {id:'A007',patientId:'P006',patient:'Meera Sundaram',date:'2025-06-11',time:'09:30 AM',doctor:'Dr. Svasthira',treatment:'Siddha Consultation',status:'Scheduled',notes:'First visit'},
    {id:'A008',patientId:'P007',patient:'Karthik Raja',date:'2025-06-12',time:'02:00 PM',doctor:'Therapist B',treatment:'Arthritis Treatment',status:'Scheduled',notes:'Session 2'},
  ],
  bills: [
    {id:'INV-0312',patientId:'P001',patient:'Rajan Kumar',date:'2025-06-09',items:[{desc:'Panchakarma × 5 sessions',amt:3000,qty:1},{desc:'Herbal Medicines',amt:350,qty:1},{desc:'Consultation',amt:150,qty:1}],total:3500,mode:'UPI',status:'Paid',notes:''},
    {id:'INV-0311',patientId:'P002',patient:'Priya Meenakshi',date:'2025-06-08',items:[{desc:'Back Pain Therapy × 3',amt:1500,qty:1},{desc:'Medicines',amt:300,qty:1}],total:1800,mode:'Cash',status:'Pending',notes:''},
    {id:'INV-0310',patientId:'P003',patient:'Suresh Velu',date:'2025-06-05',items:[{desc:'Varma Therapy × 2',amt:2000,qty:1},{desc:'Consultation',amt:200,qty:1}],total:2200,mode:'Cash',status:'Paid',notes:''},
    {id:'INV-0309',patientId:'P005',patient:'Arjun Kumar',date:'2025-06-03',items:[{desc:'Spine Treatment × 4',amt:3600,qty:1},{desc:'Medicines',amt:600,qty:1}],total:4200,mode:'UPI',status:'Pending',notes:'Due today'},
    {id:'INV-0308',patientId:'P004',patient:'Lakshmi Nair',date:'2025-06-01',items:[{desc:'Weight Reduction 8-week pkg',amt:5500,qty:1},{desc:'Consultation × 2',amt:300,qty:1},{desc:'Oils & Medicines',amt:200,qty:1}],total:6000,mode:'Card',status:'Paid',notes:''},
    {id:'INV-0307',patientId:'P006',patient:'Meera Sundaram',date:'2025-05-28',items:[{desc:'Siddha Consultation',amt:250,qty:1},{desc:'Medicine Package',amt:750,qty:1}],total:1000,mode:'Cash',status:'Paid',notes:''},
  ],
  prescriptions: [
    {id:'RX001',patientId:'P002',patient:'Priya Meenakshi',date:'2025-06-09',diagnosis:'Lumbar Spondylosis, Vata Imbalance',medicines:'1. Dashamoola Kashayam 15ml × 2 daily\n2. Ksheerabala 101 – 1 cap at night\n3. Gandha Taila 2 caps morning',external:'Mahanarayana Taila – apply on spine & neck',diet:'Avoid cold foods, light warm meals',review:'2025-06-16',notes:'Avoid heavy lifting, no prolonged sitting'},
    {id:'RX002',patientId:'P001',patient:'Rajan Kumar',date:'2025-06-01',diagnosis:'Kidney Stones, Vata-Pitta Imbalance',medicines:'1. Gokshura Churna 5g × 2 daily with warm water\n2. Punarnava Mandoora 2 tabs after meals\n3. Varuna Churna 3g morning',external:'Castor oil pack on lower abdomen',diet:'High water intake 3L/day, avoid spinach, tomato, nuts',review:'2025-06-16',notes:'Drink 3L water daily, avoid alcohol'},
    {id:'RX003',patientId:'P005',patient:'Arjun Kumar',date:'2025-06-03',diagnosis:'Chronic Lumbar Spondylosis, Grade 2',medicines:'1. Yogaraja Guggulu 2 tabs × 3 times daily\n2. Rasnasaptakam Kashayam 15ml morning empty stomach',external:'Dhanwantaram Taila – lumbar massage before bath',diet:'Avoid prolonged sitting, sleep on firm mattress',review:'2025-06-17',notes:'Physiotherapy recommended alongside'},
  ],
  treatments: [
    {name:'Panchakarma',sessions:5,rate:600,category:'Detox',desc:'Full body detoxification therapy'},
    {name:'Varma Treatment',sessions:3,rate:800,category:'Neuro',desc:'Vital energy point therapy'},
    {name:'Back Pain Therapy',sessions:6,rate:500,category:'Ortho',desc:'Spine & lumbar focused treatment'},
    {name:'Neck Pain Therapy',sessions:4,rate:500,category:'Ortho',desc:'Cervical spondylosis therapy'},
    {name:'Weight Reduction',sessions:16,rate:700,category:'Wellness',desc:'8-week structured weight management'},
    {name:'Skin Treatment',sessions:8,rate:900,category:'Derma',desc:'Ayurvedic skin rejuvenation'},
    {name:'Hair Care',sessions:6,rate:500,category:'Wellness',desc:'Ayurvedic hair and scalp care'},
    {name:'Arthritis Treatment',sessions:10,rate:750,category:'Ortho',desc:'Joint pain and arthritis care'},
    {name:'Frozen Shoulder',sessions:7,rate:600,category:'Ortho',desc:'Shoulder mobility treatment'},
    {name:'Reflexology',sessions:3,rate:400,category:'Wellness',desc:'Foot reflexology'},
    {name:'Yoga Session',sessions:1,rate:200,category:'Wellness',desc:'Guided yoga'},
    {name:'Siddha Consultation',sessions:1,rate:300,category:'Consultation',desc:'Siddha medicine consultation'}
  ],
  inventory: [
    {name:'Dashamoola Kashayam 200ml',cat:'Kashayam',unit:'Bottles',qty:50,min:10,cost:120},
    {name:'Ksheerabala 101',cat:'Tablets / Guggulu',unit:'Strips',qty:12,min:20,cost:85},
    {name:'Mahanarayana Taila',cat:'Taila / Oil',unit:'Bottles',qty:30,min:10,cost:150},
    {name:'Yogaraja Guggulu',cat:'Tablets / Guggulu',unit:'Strips',qty:80,min:15,cost:90},
  ],
  expenses: [
    {desc:'Electricity bill - June',cat:'Utilities',amt:2500,date:'2025-06-05',mode:'UPI',ref:'TXN12345'},
  ],
  staff: [
    {name:'Dr. Priya',role:'Doctor',spec:'Panchakarma',phone:'98765 43210',sal:25000,join:'2024-01-10'},
  ],
  settings: {
    clinicName: 'Svasthira Clinic',
    clinicSub: 'Ayurveda · Vadavalli, Coimbatore',
    address: '123 Main Road, Vadavalli, Coimbatore - 641046',
    phone: '+91 98765 43210',
    email: 'info@svasthiraclinic.com',
    gstRate: 0
  }
};

function initDB() {
  const local = localStorage.getItem('svasthira_db');
  if (local) {
    state = JSON.parse(local);
  } else {
    state = JSON.parse(JSON.stringify(defaultDB));
    saveDB();
  }
  
  // Set initial settings text
  document.querySelector('.sb-name').textContent = state.settings.clinicName;
  document.querySelector('.sb-sub').textContent = state.settings.clinicSub;
}

function saveDB() {
  localStorage.setItem('svasthira_db', JSON.stringify(state));
}

// ─── ROUTING & PAGES ───
let currentTabId = 'dashboard';

function switchView(viewId, btn) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.vbtn').forEach(b => b.classList.remove('active'));
  const targetView = document.getElementById('view-' + viewId);
  if (targetView) {
    targetView.classList.add('active');
  }
  const targetBtn = btn || (viewId === 'web' ? document.querySelectorAll('.vbtn')[0] : document.querySelectorAll('.vbtn')[1]);
  if (targetBtn) {
    targetBtn.classList.add('active');
  }
  updateMobilePreview();
}

function showPage(pageId, navItem) {
  if (navItem) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    navItem.classList.add('active');
  }
  currentTabId = pageId;
  renderActivePage();
  
  // Close responsive sidebar drawer on link selection
  const sb = document.querySelector('.sidebar');
  if (sb && sb.classList.contains('open')) {
    sb.classList.remove('open');
    const overlay = document.getElementById('sidebar-overlay');
    if (overlay) {
      overlay.style.display = 'none';
    }
  }
}

function toggleSidebar() {
  const sb = document.querySelector('.sidebar');
  if (sb) {
    sb.classList.toggle('open');
    let overlay = document.getElementById('sidebar-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'sidebar-overlay';
      overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.4);z-index:490;display:none;';
      overlay.onclick = () => {
        sb.classList.remove('open');
        overlay.style.display = 'none';
      };
      document.body.appendChild(overlay);
    }
    overlay.style.display = sb.classList.contains('open') ? 'block' : 'none';
  }
}

function renderActivePage() {
  updateMobilePreview();
  const main = document.getElementById('main-content');
  if (!main) return;
  
  switch (currentTabId) {
    case 'dashboard': renderDashboard(main); break;
    case 'patients': renderPatients(main); break;
    case 'appointments': renderAppointments(main); break;
    case 'treatments': renderTreatments(main); break;
    case 'prescriptions': renderPrescriptions(main); break;
    case 'inventory': renderInventory(main); break;
    case 'billing': renderBilling(main); break;
    case 'expenses': renderExpenses(main); break;
    case 'reports': renderReports(main); break;
    case 'staff': renderStaff(main); break;
    case 'settings': renderSettings(main); break;
  }
}

// ─── UTILS ───
const colors = ['#2d6a4f', '#4a90d9', '#7c3aed', '#c9a84c', '#e05c5c', '#2b6cb0', '#d69e2e', '#48bb78', '#9f7aea', '#ed64a6'];
function getRandomColor(str) {
  let sum = 0;
  for (let i = 0; i < str.length; i++) sum += str.charCodeAt(i);
  return colors[sum % colors.length];
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function pdTab(tabId, el) {
  document.querySelectorAll('.pdtab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.pdpanel').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('pdp-' + tabId).classList.add('active');
}

// ─── APPOINTMENT TIME SLOTS ───
const slots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM'
];

function updateSlotGrid() {
  const dateVal = document.getElementById('ap-date').value;
  const docVal = document.getElementById('ap-doctor').value;
  const grid = document.getElementById('slot-grid');
  if (!grid) return;
  
  if (!dateVal) {
    grid.innerHTML = '<div class="empty fg full" style="padding:10px;grid-column:1/-1">Please select a date first</div>';
    return;
  }
  
  const bookedTimes = state.appointments
    .filter(a => a.date === dateVal && a.doctor === docVal && a.status !== 'Cancelled')
    .map(a => a.time);
    
  grid.innerHTML = slots.map(s => {
    const isBooked = bookedTimes.includes(s);
    const selectedTime = document.getElementById('ap-time').value;
    const isSelected = selectedTime === s;
    
    if (isBooked) {
      return `<div class="slot booked">${s}<span class="slot-sub">Booked</span></div>`;
    } else {
      return `<div class="slot avail ${isSelected ? 'selected' : ''}" onclick="selectSlot('${s}', this)">${s}<span class="slot-sub">Available</span></div>`;
    }
  }).join('');
}

function selectSlot(time, el) {
  document.getElementById('ap-time').value = time;
  document.querySelectorAll('#slot-grid .slot').forEach(slot => {
    if (slot.classList.contains('avail')) slot.classList.remove('selected');
  });
  el.classList.add('selected');
}

function populatePatientDropdowns() {
  const dropdowns = ['ap-patient', 'bl-patient', 'rx-patient'];
  dropdowns.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = state.patients.map(p => `<option value="${p.id}">${p.name} (${p.id})</option>`).join('');
    }
  });
}

// ─── 1. DASHBOARD VIEW ───
function renderDashboard(main) {
  const today = new Date().toISOString().split('T')[0];
  const todayAppts = state.appointments.filter(a => a.date === today && a.status !== 'Cancelled');
  const pendingBills = state.bills.filter(b => b.status === 'Pending' || b.status === 'Partial');
  const pendingAmt = pendingBills.reduce((sum, b) => sum + b.total, 0);
  const lowStockCount = state.inventory.filter(i => i.qty <= i.min).length;
  
  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>Dashboard</h2>
        <div class="sub">Welcome back, Dr. Svasthira | Svasthira Clinic Overview</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-p" onclick="openPatientModal()">+ Register Patient</button>
        <button class="btn btn-g" onclick="openAppointmentModal()">+ Book Appointment</button>
        <button class="btn btn-y" onclick="openBillModal()">+ Generate Invoice</button>
      </div>
    </div>
    
    <div class="stats-grid">
      <div class="sc bg">
        <div class="sc-lbl">Total Patients</div>
        <div class="sc-val">${state.patients.length}</div>
        <div class="sc-sub">Registered patients</div>
      </div>
      <div class="sc bb">
        <div class="sc-lbl">Today's Queue</div>
        <div class="sc-val">${todayAppts.length}</div>
        <div class="sc-sub">${todayAppts.filter(a => a.status === 'Completed').length} completed today</div>
      </div>
      <div class="sc by">
        <div class="sc-lbl">Pending Invoices</div>
        <div class="sc-val">${pendingBills.length}</div>
        <div class="sc-sub">Due: ₹${pendingAmt.toLocaleString('en-IN')}</div>
      </div>
      <div class="sc ${lowStockCount > 0 ? 'br' : 'bg'}">
        <div class="sc-lbl">Low Stock Alerts</div>
        <div class="sc-val">${lowStockCount}</div>
        <div class="sc-sub">${lowStockCount > 0 ? 'Action required soon' : 'All items in stock'}</div>
      </div>
    </div>

    <div class="two-col">
      <div class="card">
        <div class="card-hd"><span class="ct">Today's Appointment Queue (${todayAppts.length})</span></div>
        <div style="padding: 0 18px 18px; overflow-x: auto;">
          ${todayAppts.length === 0 ? '<div class="empty">No appointments scheduled for today</div>' : `
            <table>
              <thead>
                <tr><th>Time</th><th>Patient</th><th>Treatment</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${todayAppts.map(a => `
                  <tr>
                    <td><strong>${a.time}</strong></td>
                    <td>
                      <div style="display:flex;align-items:center;">
                        <span class="av" style="background:${getRandomColor(a.patient)}">${getInitials(a.patient)}</span>
                        <span>${a.patient}</span>
                      </div>
                    </td>
                    <td>${a.treatment}</td>
                    <td><span class="pill ${a.status === 'Completed' ? 'pill-g' : a.status === 'Scheduled' ? 'pill-y' : a.status === 'In Progress' ? 'pill-b' : 'pill-r'}">${a.status}</span></td>
                    <td>
                      <div class="td-actions">
                        ${a.status !== 'Completed' ? `
                          <button class="btn btn-o btn-sm" onclick="updateAppointmentStatus('${a.id}', 'In Progress')">Start</button>
                          <button class="btn btn-g btn-sm" onclick="updateAppointmentStatus('${a.id}', 'Completed')">Complete</button>
                        ` : ''}
                        <button class="btn btn-o btn-sm" onclick="openAppointmentModal('${a.id}')">Edit</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>

      <div class="card">
        <div class="card-hd"><span class="ct">Low Stock pharmacy alerts</span></div>
        <div style="padding: 0 18px 18px; overflow-x: auto;">
          ${state.inventory.filter(i => i.qty <= i.min).length === 0 ? '<div class="empty">✓ All pharmacy items are well-stocked.</div>' : `
            <table>
              <thead>
                <tr><th>Item</th><th>Stock</th><th>Min</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${state.inventory.filter(i => i.qty <= i.min).map(i => `
                  <tr class="stock-low">
                    <td><strong>${i.name}</strong></td>
                    <td style="color:var(--danger); font-weight: bold">${i.qty} ${i.unit}</td>
                    <td>${i.min}</td>
                    <td><button class="btn btn-o btn-sm" onclick="quickAdjustInventory('${i.name}', 10)">+10 Restock</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
          
          <div style="margin-top: 20px; border-top: 1px solid var(--border); padding-top: 15px;">
            <h4 style="font-size: 11px; font-weight: bold; margin-bottom: 10px; text-transform: uppercase; color: var(--muted)">Recent Invoices</h4>
            <table>
              <tbody>
                ${state.bills.slice(-3).reverse().map(b => `
                  <tr>
                    <td><strong>${b.id}</strong></td>
                    <td>${b.patient}</td>
                    <td>₹${b.total}</td>
                    <td><span class="pill ${b.status === 'Paid' ? 'pill-g' : 'pill-r'}">${b.status}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ─── 2. PATIENTS VIEW ───
let patientSearchQuery = '';
function renderPatients(main) {
  const filtered = state.patients.filter(p => {
    const q = patientSearchQuery.toLowerCase();
    return p.name.toLowerCase().includes(q) || 
           p.phone.includes(q) || 
           p.condition.toLowerCase().includes(q) ||
           p.city.toLowerCase().includes(q);
  });
  
  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>Patients Database</h2>
        <div class="sub">Register and inspect patient details and history</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-p" onclick="openPatientModal()">+ Register New Patient</button>
      </div>
    </div>
    
    <div class="card">
      <div style="padding: 18px;">
        <div class="sbar">
          <input id="pat-search" placeholder="Search by name, phone, complaint, city..." value="${patientSearchQuery}" oninput="searchPatients(this.value)"/>
        </div>
        
        <div style="overflow-x: auto;">
          ${filtered.length === 0 ? '<div class="empty">No patients found matching your search.</div>' : `
            <table>
              <thead>
                <tr><th>ID</th><th>Patient Details</th><th>Phone</th><th>Blood</th><th>City</th><th>Complaint / Diagnosis</th><th>Registered</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${filtered.map(p => `
                  <tr>
                    <td><strong>${p.id}</strong></td>
                    <td>
                      <div style="display:flex;align-items:center;cursor:pointer" onclick="viewPatient('${p.id}')">
                        <span class="av" style="background:${getRandomColor(p.name)}">${getInitials(p.name)}</span>
                        <div>
                          <div style="font-weight:700;color:var(--gm);text-decoration:underline">${p.name}</div>
                          <div style="font-size:10px;color:var(--muted)">${p.age} yrs · ${p.gender}</div>
                        </div>
                      </div>
                    </td>
                    <td>${p.phone}</td>
                    <td><span class="pill pill-b">${p.blood}</span></td>
                    <td>${p.city}</td>
                    <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${p.condition}</td>
                    <td>${p.since}</td>
                    <td>
                      <div class="td-actions">
                        <button class="btn btn-o btn-sm" onclick="viewPatient('${p.id}')">View</button>
                        <button class="btn btn-o btn-sm" onclick="openPatientModal('${p.id}')">Edit</button>
                        <button class="btn btn-d btn-sm" onclick="deletePatient('${p.id}')">✕</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    </div>
  `;
}

function searchPatients(val) {
  patientSearchQuery = val;
  renderPatients(document.getElementById('main-content'));
}

function switchZohoTab(modalId, tabName, el) {
  const modal = el.closest('.modal');
  modal.querySelectorAll('.zoho-tab').forEach(t => t.classList.remove('active'));
  modal.querySelectorAll('.zoho-panel').forEach(p => p.classList.remove('active'));
  
  el.classList.add('active');
  const panelId = (modalId === 'm-patient' ? 'mp-' : 'ma-') + tabName;
  const targetPanel = modal.querySelector('#' + panelId);
  if (targetPanel) targetPanel.classList.add('active');
}

function addEmergencyContactRow(salutation = '', firstName = '', lastName = '', email = '', mobile = '') {
  const body = document.getElementById('emergency-contacts-body');
  if (!body) return;
  const rowId = 'ec-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
  const tr = document.createElement('tr');
  tr.id = rowId;
  tr.innerHTML = `
    <td>
      <select class="ec-salutation" style="width:70px;">
        <option ${salutation === 'Mr.' ? 'selected' : ''}>Mr.</option>
        <option ${salutation === 'Mrs.' ? 'selected' : ''}>Mrs.</option>
        <option ${salutation === 'Ms.' ? 'selected' : ''}>Ms.</option>
        <option ${salutation === 'Dr.' ? 'selected' : ''}>Dr.</option>
      </select>
    </td>
    <td><input class="ec-first" placeholder="First Name" value="${firstName}" style="width:100px;"/></td>
    <td><input class="ec-last" placeholder="Last Name" value="${lastName}" style="width:100px;"/></td>
    <td><input class="ec-email" placeholder="Email" value="${email}" style="width:140px;"/></td>
    <td><input class="ec-mobile" placeholder="Mobile" value="${mobile}" style="width:110px;"/></td>
    <td><button class="btn btn-d btn-sm" onclick="document.getElementById('${rowId}').remove()">✕</button></td>
  `;
  body.appendChild(tr);
}

let editingPatientId = null;
function openPatientModal(id = null) {
  editingPatientId = id;
  const title = document.getElementById('m-patient-title');
  
  // Reset tabs
  const patientModal = document.getElementById('m-patient');
  patientModal.querySelectorAll('.zoho-tab').forEach(t => t.classList.remove('active'));
  patientModal.querySelectorAll('.zoho-panel').forEach(p => p.classList.remove('active'));
  patientModal.querySelector('.zoho-tab').classList.add('active');
  patientModal.querySelector('.zoho-panel').classList.add('active');
  
  // Clear emergency contacts
  document.getElementById('emergency-contacts-body').innerHTML = '';
  
  if (id) {
    title.textContent = 'Edit Patient Details';
    const p = state.patients.find(x => x.id === id);
    
    // Set customer type radio
    const ptTypeRadios = document.querySelectorAll('input[name="pt-type"]');
    ptTypeRadios.forEach(radio => {
      radio.checked = (radio.value === (p.type || 'Individual'));
    });
    
    document.getElementById('pt-salutation').value = p.salutation || 'Mr.';
    document.getElementById('pt-name').value = p.name;
    document.getElementById('pt-phone').value = p.phone;
    document.getElementById('pt-age').value = p.age;
    document.getElementById('pt-gender').value = p.gender;
    document.getElementById('pt-blood').value = p.blood;
    document.getElementById('pt-city').value = p.city;
    document.getElementById('pt-address').value = p.address || '';
    document.getElementById('pt-temp-city').value = p.tempCity || '';
    document.getElementById('pt-temp-address').value = p.tempAddress || '';
    document.getElementById('pt-condition').value = p.condition;
    document.getElementById('pt-ref').value = p.ref;
    
    if (p.contacts && p.contacts.length > 0) {
      p.contacts.forEach(c => {
        addEmergencyContactRow(c.salutation, c.firstName, c.lastName, c.email, c.mobile);
      });
    } else {
      addEmergencyContactRow();
    }
  } else {
    title.textContent = 'New Patient';
    document.querySelector('input[name="pt-type"][value="Individual"]').checked = true;
    document.getElementById('pt-salutation').value = 'Mr.';
    document.getElementById('pt-name').value = '';
    document.getElementById('pt-phone').value = '';
    document.getElementById('pt-age').value = '';
    document.getElementById('pt-gender').value = 'Male';
    document.getElementById('pt-blood').value = 'A+';
    document.getElementById('pt-city').value = '';
    document.getElementById('pt-address').value = '';
    document.getElementById('pt-temp-city').value = '';
    document.getElementById('pt-temp-address').value = '';
    document.getElementById('pt-condition').value = '';
    document.getElementById('pt-ref').value = '';
    addEmergencyContactRow();
  }
  openModal('m-patient');
}

function savePatient() {
  const type = document.querySelector('input[name="pt-type"]:checked').value;
  const salutation = document.getElementById('pt-salutation').value;
  const name = document.getElementById('pt-name').value.trim();
  const phone = document.getElementById('pt-phone').value.trim();
  const age = parseInt(document.getElementById('pt-age').value) || 0;
  const gender = document.getElementById('pt-gender').value;
  const blood = document.getElementById('pt-blood').value;
  const city = document.getElementById('pt-city').value.trim();
  const address = document.getElementById('pt-address').value.trim();
  const tempCity = document.getElementById('pt-temp-city').value.trim();
  const tempAddress = document.getElementById('pt-temp-address').value.trim();
  const condition = document.getElementById('pt-condition').value.trim();
  const ref = document.getElementById('pt-ref').value.trim();
  
  // Extract contacts
  const contactRows = document.querySelectorAll('#emergency-contacts-body tr');
  const contacts = [];
  contactRows.forEach(row => {
    const sal = row.querySelector('.ec-salutation').value;
    const first = row.querySelector('.ec-first').value.trim();
    const last = row.querySelector('.ec-last').value.trim();
    const email = row.querySelector('.ec-email').value.trim();
    const mob = row.querySelector('.ec-mobile').value.trim();
    if (first || last) {
      contacts.push({ salutation: sal, firstName: first, lastName: last, email, mobile: mob });
    }
  });

  if (!name || !phone) {
    showToast('Name and Phone are required!');
    return;
  }
  
  if (editingPatientId) {
    const p = state.patients.find(x => x.id === editingPatientId);
    if (p) {
      p.type = type;
      p.salutation = salutation;
      p.name = name;
      p.phone = phone;
      p.age = age;
      p.gender = gender;
      p.blood = blood;
      p.city = city;
      p.address = address;
      p.tempCity = tempCity;
      p.tempAddress = tempAddress;
      p.condition = condition;
      p.ref = ref;
      p.contacts = contacts;
      showToast('Patient details updated');
    }
  } else {
    const newId = 'P' + String(state.patients.length + 1).padStart(3, '0');
    state.patients.push({
      id: newId, type, salutation, name, phone, age, gender, blood, city, address, tempCity, tempAddress, condition, ref, contacts,
      since: new Date().toISOString().split('T')[0]
    });
    showToast('Patient Registered Successfully');
  }
  saveDB();
  closeModal('m-patient');
  renderActivePage();
}

function deletePatient(id) {
  if (confirm('Are you sure you want to delete this patient?')) {
    state.patients = state.patients.filter(x => x.id !== id);
    saveDB();
    renderActivePage();
  }
}

// ─── PATIENT DETAILS MODAL VIEW ───
let currentViewPatientId = null;
function viewPatient(id) {
  currentViewPatientId = id;
  const p = state.patients.find(x => x.id === id);
  if (!p) return;
  document.getElementById('pv-title').textContent = `Patient Details: ${p.name} (${p.id})`;
  
  // Info Tab
  document.getElementById('pdp-info').innerHTML = `
    <div class="drow"><div class="dl">Customer Type</div><div class="dv">${p.type || 'Individual'}</div></div>
    <div class="drow"><div class="dl">Name</div><div class="dv">${p.salutation || 'Mr.'} ${p.name}</div></div>
    <div class="drow"><div class="dl">Age / Gender</div><div class="dv">${p.age} years / ${p.gender}</div></div>
    <div class="drow"><div class="dl">Phone</div><div class="dv">${p.phone}</div></div>
    <div class="drow"><div class="dl">Blood Group</div><div class="dv"><span class="pill pill-r">${p.blood}</span></div></div>
    
    <div style="margin-top: 15px; border-top: 1px solid var(--border); padding-top: 15px; padding-left: 18px; padding-right: 18px;">
      <h4 style="font-size:12px; font-weight:700; color:var(--gm); margin-bottom:10px;">ADDRESS DETAILS</h4>
      <div class="address-grid">
        <div class="address-col" style="font-size: 12.5px;">
          <strong>Billing / Permanent:</strong><br>
          ${p.address ? p.address.replace(/\n/g, '<br>') : '—'}<br>
          ${p.city || '—'}
        </div>
        <div class="address-col" style="font-size: 12.5px;">
          <strong>Shipping / Temporary:</strong><br>
          ${p.tempAddress ? p.tempAddress.replace(/\n/g, '<br>') : '—'}<br>
          ${p.tempCity || '—'}
        </div>
      </div>
    </div>

    <div style="margin-top: 15px; border-top: 1px solid var(--border); padding-top: 15px; padding-left: 18px; padding-right: 18px;">
      <h4 style="font-size:12px; font-weight:700; color:var(--gm); margin-bottom:10px;">EMERGENCY CONTACT PERSONS</h4>
      ${!p.contacts || p.contacts.length === 0 ? '<div style="font-size:12px; color:var(--muted)">No contact persons registered</div>' : `
        <table style="width:100%; border-collapse:collapse;">
          <thead>
            <tr style="text-align:left; border-bottom:1px solid var(--border)">
              <th style="padding:6px; font-size:11px;">NAME</th>
              <th style="padding:6px; font-size:11px;">EMAIL</th>
              <th style="padding:6px; font-size:11px;">MOBILE</th>
            </tr>
          </thead>
          <tbody>
            ${p.contacts.map(c => `
              <tr>
                <td style="padding:6px; font-size:12px;">${c.salutation} ${c.firstName} ${c.lastName}</td>
                <td style="padding:6px; font-size:12px;">${c.email || '—'}</td>
                <td style="padding:6px; font-size:12px;">${c.mobile || '—'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `}
    </div>

    <div class="drow" style="margin-top: 15px; border-top: 1px solid var(--border); padding-top: 15px;"><div class="dl">Chief Complaint</div><div class="dv" style="white-space:pre-line">${p.condition}</div></div>
    <div class="drow"><div class="dl">Referred By</div><div class="dv">${p.ref}</div></div>
    <div class="drow"><div class="dl">Registered Since</div><div class="dv">${p.since}</div></div>
  `;
  
  // Appointments Tab
  const appts = state.appointments.filter(a => a.patientId === id);
  document.getElementById('pdp-appts').innerHTML = appts.length === 0 ? '<div class="empty">No appointments found</div>' : `
    <table>
      <thead>
        <tr><th>Date & Time</th><th>Doctor</th><th>Treatment</th><th>Status</th></tr>
      </thead>
      <tbody>
        ${appts.map(a => `
          <tr>
            <td>${a.date} · ${a.time}</td>
            <td>${a.doctor}</td>
            <td>${a.treatment}</td>
            <td><span class="pill ${a.status === 'Completed' ? 'pill-g' : a.status === 'Scheduled' ? 'pill-y' : a.status === 'In Progress' ? 'pill-b' : 'pill-r'}">${a.status}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  // Prescriptions Tab
  const rxs = state.prescriptions.filter(r => r.patientId === id);
  document.getElementById('pdp-rx').innerHTML = rxs.length === 0 ? '<div class="empty">No prescriptions found</div>' : `
    <table>
      <thead>
        <tr><th>Date</th><th>Diagnosis</th><th>Review Date</th><th>Actions</th></tr>
      </thead>
      <tbody>
        ${rxs.map(r => `
          <tr>
            <td>${r.date}</td>
            <td>${r.diagnosis}</td>
            <td>${r.review || 'N/A'}</td>
            <td>
              <button class="btn btn-o btn-sm" onclick="printPrescription('${r.id}')">Print</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  // Bills Tab
  const bills = state.bills.filter(b => b.patientId === id);
  document.getElementById('pdp-bills').innerHTML = bills.length === 0 ? '<div class="empty">No bills found</div>' : `
    <table>
      <thead>
        <tr><th>Invoice ID</th><th>Date</th><th>Amount</th><th>Status</th><th>Actions</th></tr>
      </thead>
      <tbody>
        ${bills.map(b => `
          <tr>
            <td>${b.id}</td>
            <td>${b.date}</td>
            <td>₹${b.total}</td>
            <td><span class="pill ${b.status === 'Paid' ? 'pill-g' : 'pill-r'}">${b.status}</span></td>
            <td>
              <button class="btn btn-o btn-sm" onclick="printInvoice('${b.id}')">Print</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  
  pdTab('info', document.querySelector('.pdtab'));
  openModal('m-view-patient');
}

// ─── 3. APPOINTMENTS VIEW ───
let apptDateFilter = '';
let apptStatusFilter = 'All';

function renderAppointments(main) {
  const filtered = state.appointments.filter(a => {
    const matchesDate = !apptDateFilter || a.date === apptDateFilter;
    const matchesStatus = apptStatusFilter === 'All' || a.status === apptStatusFilter;
    return matchesDate && matchesStatus;
  });
  
  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>Appointment Records</h2>
        <div class="sub">Create and update patient schedules</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-p" onclick="openAppointmentModal()">+ Book Appointment</button>
      </div>
    </div>
    
    <div class="card">
      <div style="padding: 18px;">
        <div class="sbar">
          <div class="fg third">
            <label>Date Filter</label>
            <input type="date" id="appt-date-filter" value="${apptDateFilter}" onchange="filterApptDate(this.value)"/>
          </div>
          <div class="fg third">
            <label>Status Filter</label>
            <select id="appt-status-filter" onchange="filterApptStatus(this.value)">
              <option ${apptStatusFilter === 'All' ? 'selected' : ''}>All</option>
              <option ${apptStatusFilter === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
              <option ${apptStatusFilter === 'In Progress' ? 'selected' : ''}>In Progress</option>
              <option ${apptStatusFilter === 'Waiting' ? 'selected' : ''}>Waiting</option>
              <option ${apptStatusFilter === 'Completed' ? 'selected' : ''}>Completed</option>
              <option ${apptStatusFilter === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
          </div>
          <button class="btn btn-o" style="margin-top: 18px;" onclick="resetApptFilters()">Clear Filters</button>
        </div>

        <div style="overflow-x: auto;">
          ${filtered.length === 0 ? '<div class="empty">No appointments scheduled for selected filters.</div>' : `
            <table>
              <thead>
                <tr><th>Date & Time</th><th>Patient</th><th>Doctor</th><th>Treatment</th><th>Notes</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${filtered.map(a => `
                  <tr>
                    <td><strong>${a.date}</strong><br><small style="color:var(--muted)">${a.time}</small></td>
                    <td>
                      <div style="display:flex;align-items:center;">
                        <span class="av" style="background:${getRandomColor(a.patient)}">${getInitials(a.patient)}</span>
                        <span>${a.patient}</span>
                      </div>
                    </td>
                    <td>${a.doctor}</td>
                    <td><span class="pill pill-b">${a.treatment}</span></td>
                    <td><small>${a.notes || '—'}</small></td>
                    <td>
                      <select class="btn btn-sm" style="font-size: 10px; font-weight:700; background:none; border:1.5px solid var(--border); padding: 2px 6px;" onchange="updateAppointmentStatus('${a.id}', this.value)">
                        <option ${a.status === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
                        <option ${a.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                        <option ${a.status === 'Waiting' ? 'selected' : ''}>Waiting</option>
                        <option ${a.status === 'Completed' ? 'selected' : ''}>Completed</option>
                        <option ${a.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                      </select>
                    </td>
                    <td>
                      <div class="td-actions">
                        <button class="btn btn-o btn-sm" onclick="openAppointmentModal('${a.id}')">Edit</button>
                        <button class="btn btn-d btn-sm" onclick="updateAppointmentStatus('${a.id}', 'Cancelled')">Cancel</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    </div>
  `;
}

function filterApptDate(val) {
  apptDateFilter = val;
  renderAppointments(document.getElementById('main-content'));
}

function filterApptStatus(val) {
  apptStatusFilter = val;
  renderAppointments(document.getElementById('main-content'));
}

function resetApptFilters() {
  apptDateFilter = '';
  apptStatusFilter = 'All';
  renderAppointments(document.getElementById('main-content'));
}

let editingAppointmentId = null;
function openAppointmentModal(id = null) {
  populatePatientDropdowns();
  editingAppointmentId = id;
  document.getElementById('ap-time').value = '';
  
  if (id) {
    const a = state.appointments.find(x => x.id === id);
    document.getElementById('ap-patient').value = a.patientId;
    document.getElementById('ap-date').value = a.date;
    document.getElementById('ap-doctor').value = a.doctor;
    document.getElementById('ap-treatment').value = a.treatment;
    document.getElementById('ap-time').value = a.time;
    document.getElementById('ap-notes').value = a.notes;
  } else {
    document.getElementById('ap-patient').value = state.patients[0] ? state.patients[0].id : '';
    document.getElementById('ap-date').value = new Date().toISOString().split('T')[0];
    document.getElementById('ap-doctor').value = 'Dr. Svasthira';
    document.getElementById('ap-treatment').value = 'Panchakarma';
    document.getElementById('ap-notes').value = '';
  }
  updateSlotGrid();
  openModal('m-appointment');
}

function saveAppointment() {
  const patientId = document.getElementById('ap-patient').value;
  const date = document.getElementById('ap-date').value;
  const doctor = document.getElementById('ap-doctor').value;
  const treatment = document.getElementById('ap-treatment').value;
  const time = document.getElementById('ap-time').value;
  const notes = document.getElementById('ap-notes').value.trim();
  
  if (!patientId || !date || !time) {
    showToast('Patient, Date, and Time Slot are required!');
    return;
  }
  
  const patientName = state.patients.find(p => p.id === patientId)?.name || 'Unknown Patient';
  
  if (editingAppointmentId) {
    const a = state.appointments.find(x => x.id === editingAppointmentId);
    if (a) {
      a.patientId = patientId;
      a.patient = patientName;
      a.date = date;
      a.doctor = doctor;
      a.treatment = treatment;
      a.time = time;
      a.notes = notes;
      showToast('Appointment updated');
    }
  } else {
    const newId = 'A' + String(state.appointments.length + 1).padStart(3, '0');
    state.appointments.push({
      id: newId, patientId, patient: patientName, date, time, doctor, treatment, notes, status: 'Scheduled'
    });
    showToast('Appointment Scheduled successfully');
  }
  saveDB();
  closeModal('m-appointment');
  renderActivePage();
}

function updateAppointmentStatus(id, status) {
  const a = state.appointments.find(x => x.id === id);
  if (a) {
    a.status = status;
    saveDB();
    renderActivePage();
    showToast(`Appointment status updated to ${status}`);
  }
}

// ─── 4. TREATMENTS VIEW ───
function renderTreatments(main) {
  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>Treatment Library</h2>
        <div class="sub">Therapeutic procedures, packages and standard rates</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-p" onclick="openTreatmentModal()">+ Add New Treatment</button>
      </div>
    </div>
    
    <div class="card">
      <div style="padding: 18px; overflow-x: auto;">
        <table>
          <thead>
            <tr><th>Name</th><th>Default Sessions</th><th>Rate</th><th>Category</th><th>Description</th><th>Actions</th></tr>
          </thead>
          <tbody>
            ${state.treatments.map(t => `
              <tr>
                <td><strong>${t.name}</strong></td>
                <td>${t.sessions} sessions</td>
                <td><strong>₹${t.rate}</strong></td>
                <td><span class="pill pill-p">${t.category}</span></td>
                <td><small>${t.desc || '—'}</small></td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-o btn-sm" onclick="openTreatmentModal('${t.name}')">Edit</button>
                    <button class="btn btn-d btn-sm" onclick="deleteTreatment('${t.name}')">✕</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

let editingTreatmentName = null;
function openTreatmentModal(name = null) {
  editingTreatmentName = name;
  const title = document.getElementById('m-treatment-title');
  if (name) {
    title.textContent = 'Edit Treatment Details';
    const t = state.treatments.find(x => x.name === name);
    document.getElementById('tr-name').value = t.name;
    document.getElementById('tr-name').disabled = true;
    document.getElementById('tr-sessions').value = t.sessions;
    document.getElementById('tr-rate').value = t.rate;
    document.getElementById('tr-cat').value = t.category;
    document.getElementById('tr-desc').value = t.desc;
  } else {
    title.textContent = 'Add Treatment';
    document.getElementById('tr-name').value = '';
    document.getElementById('tr-name').disabled = false;
    document.getElementById('tr-sessions').value = '';
    document.getElementById('tr-rate').value = '';
    document.getElementById('tr-cat').value = 'Detox';
    document.getElementById('tr-desc').value = '';
  }
  openModal('m-treatment');
}

function saveTreatment() {
  const name = document.getElementById('tr-name').value.trim();
  const sessions = parseInt(document.getElementById('tr-sessions').value) || 1;
  const rate = parseFloat(document.getElementById('tr-rate').value) || 0;
  const category = document.getElementById('tr-cat').value;
  const desc = document.getElementById('tr-desc').value.trim();
  
  if (!name || !rate) {
    showToast('Name and Rate are required!');
    return;
  }
  
  if (editingTreatmentName) {
    const t = state.treatments.find(x => x.name === editingTreatmentName);
    if (t) {
      t.sessions = sessions;
      t.rate = rate;
      t.category = category;
      t.desc = desc;
      showToast('Treatment details updated');
    }
  } else {
    if (state.treatments.some(x => x.name.toLowerCase() === name.toLowerCase())) {
      showToast('Treatment name already exists!');
      return;
    }
    state.treatments.push({ name, sessions, rate, category, desc });
    showToast('Treatment Added Successfully');
  }
  saveDB();
  closeModal('m-treatment');
  renderActivePage();
}

function deleteTreatment(name) {
  if (confirm(`Are you sure you want to delete ${name}?`)) {
    state.treatments = state.treatments.filter(x => x.name !== name);
    saveDB();
    renderActivePage();
  }
}

// ─── 5. PRESCRIPTIONS VIEW ───
let rxSearchQuery = '';
function renderPrescriptions(main) {
  const filtered = state.prescriptions.filter(rx => {
    const q = rxSearchQuery.toLowerCase();
    return rx.patient.toLowerCase().includes(q) || 
           rx.diagnosis.toLowerCase().includes(q) || 
           rx.medicines.toLowerCase().includes(q);
  });
  
  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>Digital Prescriptions</h2>
        <div class="sub">Write and browse medical prescription archives</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-p" onclick="openPrescriptionModal()">+ Write Prescription</button>
      </div>
    </div>
    
    <div class="card">
      <div style="padding: 18px;">
        <div class="sbar">
          <input id="rx-search" placeholder="Search by patient, diagnosis, medicine..." value="${rxSearchQuery}" oninput="searchPrescriptions(this.value)"/>
        </div>
        
        <div style="overflow-x: auto;">
          ${filtered.length === 0 ? '<div class="empty">No prescriptions found.</div>' : `
            <table>
              <thead>
                <tr><th>Date</th><th>Patient</th><th>Diagnosis</th><th>Medicines Preview</th><th>Review Date</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${filtered.map(rx => `
                  <tr>
                    <td><strong>${rx.date}</strong></td>
                    <td>
                      <div style="display:flex;align-items:center;">
                        <span class="av" style="background:${getRandomColor(rx.patient)}">${getInitials(rx.patient)}</span>
                        <span>${rx.patient}</span>
                      </div>
                    </td>
                    <td>${rx.diagnosis}</td>
                    <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"><small>${rx.medicines}</small></td>
                    <td>${rx.review || 'N/A'}</td>
                    <td>
                      <div class="td-actions">
                        <button class="btn btn-g btn-sm" onclick="printPrescription('${rx.id}')">Print Rx</button>
                        <button class="btn btn-o btn-sm" onclick="openPrescriptionModal('${rx.id}')">Edit</button>
                        <button class="btn btn-d btn-sm" onclick="deletePrescription('${rx.id}')">✕</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    </div>
  `;
}

function searchPrescriptions(val) {
  rxSearchQuery = val;
  renderPrescriptions(document.getElementById('main-content'));
}

let editingPrescriptionId = null;
function openPrescriptionModal(id = null) {
  populatePatientDropdowns();
  editingPrescriptionId = id;
  if (id) {
    const rx = state.prescriptions.find(x => x.id === id);
    document.getElementById('rx-patient').value = rx.patientId;
    document.getElementById('rx-date').value = rx.date;
    document.getElementById('rx-diagnosis').value = rx.diagnosis;
    document.getElementById('rx-medicines').value = rx.medicines;
    document.getElementById('rx-external').value = rx.external;
    document.getElementById('rx-diet').value = rx.diet;
    document.getElementById('rx-review').value = rx.review;
    document.getElementById('rx-notes').value = rx.notes;
  } else {
    document.getElementById('rx-patient').value = state.patients[0] ? state.patients[0].id : '';
    document.getElementById('rx-date').value = new Date().toISOString().split('T')[0];
    document.getElementById('rx-diagnosis').value = '';
    document.getElementById('rx-medicines').value = '';
    document.getElementById('rx-external').value = '';
    document.getElementById('rx-diet').value = '';
    document.getElementById('rx-review').value = '';
    document.getElementById('rx-notes').value = '';
  }
  openModal('m-rx');
}

function savePrescription() {
  const patientId = document.getElementById('rx-patient').value;
  const date = document.getElementById('rx-date').value;
  const diagnosis = document.getElementById('rx-diagnosis').value.trim();
  const medicines = document.getElementById('rx-medicines').value.trim();
  const external = document.getElementById('rx-external').value.trim();
  const diet = document.getElementById('rx-diet').value.trim();
  const review = document.getElementById('rx-review').value;
  const notes = document.getElementById('rx-notes').value.trim();
  
  if (!patientId || !date || !diagnosis || !medicines) {
    showToast('Patient, Date, Diagnosis, and Medicines are required!');
    return;
  }
  
  const patientName = state.patients.find(p => p.id === patientId)?.name || 'Unknown Patient';
  
  if (editingPrescriptionId) {
    const rx = state.prescriptions.find(x => x.id === editingPrescriptionId);
    if (rx) {
      rx.patientId = patientId;
      rx.patient = patientName;
      rx.date = date;
      rx.diagnosis = diagnosis;
      rx.medicines = medicines;
      rx.external = external;
      rx.diet = diet;
      rx.review = review;
      rx.notes = notes;
      showToast('Prescription updated');
    }
  } else {
    const newId = 'RX' + String(state.prescriptions.length + 1).padStart(3, '0');
    state.prescriptions.push({
      id: newId, patientId, patient: patientName, date, diagnosis, medicines, external, diet, review, notes
    });
    showToast('Prescription saved successfully');
  }
  saveDB();
  closeModal('m-rx');
  renderActivePage();
}

function deletePrescription(id) {
  if (confirm('Are you sure you want to delete this prescription?')) {
    state.prescriptions = state.prescriptions.filter(x => x.id !== id);
    saveDB();
    renderActivePage();
  }
}

// ─── 6. INVENTORY VIEW ───
function renderInventory(main) {
  const lowStock = state.inventory.filter(i => i.qty <= i.min);
  
  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>Pharmacy & Inventory</h2>
        <div class="sub">Track stock levels and unit costs</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-p" onclick="openInventoryModal()">+ Add Inventory Item</button>
      </div>
    </div>

    ${lowStock.length > 0 ? `
      <div class="card" style="border-left: 4px solid var(--danger); background: #fff5f5; margin-bottom: 20px; padding: 12px 18px;">
        <strong style="color: var(--danger); font-size: 13px;">⚠️ Inventory Warning:</strong> ${lowStock.length} items are currently running low on stock.
      </div>
    ` : ''}
    
    <div class="card">
      <div style="padding: 18px; overflow-x: auto;">
        <table>
          <thead>
            <tr><th>Item Name</th><th>Category</th><th>Current Stock</th><th>Min Alert Level</th><th>Unit Cost</th><th>Status</th><th>Quick Stock Adjust</th><th>Actions</th></tr>
          </thead>
          <tbody>
            ${state.inventory.map(i => {
              const isLow = i.qty <= i.min;
              return `
                <tr class="${isLow ? 'stock-low' : ''}">
                  <td><strong>${i.name}</strong></td>
                  <td><span class="pill pill-b">${i.cat}</span></td>
                  <td><strong style="color: ${isLow ? 'var(--danger)' : 'var(--text)'}">${i.qty} ${i.unit}</strong></td>
                  <td>${i.min} ${i.unit}</td>
                  <td>₹${i.cost}</td>
                  <td><span class="pill ${isLow ? 'pill-r' : 'pill-g'}">${isLow ? 'Low Stock' : 'Normal'}</span></td>
                  <td>
                    <div style="display:flex; gap: 4px;">
                      <button class="btn btn-o btn-sm" style="padding: 2px 6px;" onclick="quickAdjustInventory('${i.name}', -5)">-5</button>
                      <button class="btn btn-o btn-sm" style="padding: 2px 6px;" onclick="quickAdjustInventory('${i.name}', 5)">+5</button>
                      <button class="btn btn-o btn-sm" style="padding: 2px 6px;" onclick="quickAdjustInventory('${i.name}', 20)">+20</button>
                    </div>
                  </td>
                  <td>
                    <div class="td-actions">
                      <button class="btn btn-o btn-sm" onclick="openInventoryModal('${i.name}')">Edit</button>
                      <button class="btn btn-d btn-sm" onclick="deleteInventoryItem('${i.name}')">✕</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

let editingInventoryName = null;
function openInventoryModal(name = null) {
  editingInventoryName = name;
  if (name) {
    const item = state.inventory.find(x => x.name === name);
    document.getElementById('inv-name').value = item.name;
    document.getElementById('inv-name').disabled = true;
    document.getElementById('inv-cat').value = item.cat;
    document.getElementById('inv-unit').value = item.unit;
    document.getElementById('inv-qty').value = item.qty;
    document.getElementById('inv-min').value = item.min;
    document.getElementById('inv-cost').value = item.cost;
  } else {
    document.getElementById('inv-name').value = '';
    document.getElementById('inv-name').disabled = false;
    document.getElementById('inv-cat').value = 'Kashayam';
    document.getElementById('inv-unit').value = 'Bottles';
    document.getElementById('inv-qty').value = '';
    document.getElementById('inv-min').value = '';
    document.getElementById('inv-cost').value = '';
  }
  openModal('m-inventory');
}

function saveInventoryItem() {
  const name = document.getElementById('inv-name').value.trim();
  const cat = document.getElementById('inv-cat').value;
  const unit = document.getElementById('inv-unit').value;
  const qty = parseInt(document.getElementById('inv-qty').value) || 0;
  const min = parseInt(document.getElementById('inv-min').value) || 0;
  const cost = parseFloat(document.getElementById('inv-cost').value) || 0;
  
  if (!name || qty === '') {
    showToast('Item Name and Quantity are required!');
    return;
  }
  
  if (editingInventoryName) {
    const item = state.inventory.find(x => x.name === editingInventoryName);
    if (item) {
      item.cat = cat;
      item.unit = unit;
      item.qty = qty;
      item.min = min;
      item.cost = cost;
      showToast('Inventory item updated');
    }
  } else {
    if (state.inventory.some(x => x.name.toLowerCase() === name.toLowerCase())) {
      showToast('Item name already exists!');
      return;
    }
    state.inventory.push({ name, cat, unit, qty, min, cost });
    showToast('Inventory Item Added');
  }
  saveDB();
  closeModal('m-inventory');
  renderActivePage();
}

function deleteInventoryItem(name) {
  if (confirm(`Are you sure you want to delete ${name}?`)) {
    state.inventory = state.inventory.filter(x => x.name !== name);
    saveDB();
    renderActivePage();
  }
}

function quickAdjustInventory(name, amount) {
  const item = state.inventory.find(x => x.name === name);
  if (item) {
    item.qty = Math.max(0, item.qty + amount);
    saveDB();
    renderActivePage();
    showToast(`${name} stock updated to ${item.qty}`);
  }
}

// ─── 7. BILLING VIEW ───
let billingStatusFilter = 'All';

function renderBilling(main) {
  const totalBilled = state.bills.reduce((sum, b) => sum + b.total, 0);
  const totalCollected = state.bills.filter(b => b.status === 'Paid').reduce((sum, b) => sum + b.total, 0);
  const totalPending = state.bills.filter(b => b.status === 'Pending' || b.status === 'Partial').reduce((sum, b) => sum + b.total, 0);

  const filtered = state.bills.filter(b => {
    return billingStatusFilter === 'All' || b.status === billingStatusFilter;
  });

  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>GST Invoicing & Billing</h2>
        <div class="sub">Generate and track medical invoices & payments · <strong style="color:var(--gm)">Admin & Staff Access Only</strong></div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-p" onclick="openBillModal()">+ Generate New Invoice</button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="sc bb">
        <div class="sc-lbl">Total Invoiced</div>
        <div class="sc-val">₹${totalBilled.toLocaleString('en-IN')}</div>
        <div class="sc-sub">Cumulative billing</div>
      </div>
      <div class="sc bg">
        <div class="sc-lbl">Total Collected</div>
        <div class="sc-val">₹${totalCollected.toLocaleString('en-IN')}</div>
        <div class="sc-sub">Paid invoices</div>
      </div>
      <div class="sc by">
        <div class="sc-lbl">Total Pending</div>
        <div class="sc-val">₹${totalPending.toLocaleString('en-IN')}</div>
        <div class="sc-sub">Pending / partial dues</div>
      </div>
    </div>
    
    <div class="card">
      <div style="padding: 18px;">
        <div class="sbar">
          <div class="fg third">
            <label>Payment Status Filter</label>
            <select id="bill-status-filter" onchange="filterBillingStatus(this.value)">
              <option ${billingStatusFilter === 'All' ? 'selected' : ''}>All</option>
              <option ${billingStatusFilter === 'Paid' ? 'selected' : ''}>Paid</option>
              <option ${billingStatusFilter === 'Pending' ? 'selected' : ''}>Pending</option>
              <option ${billingStatusFilter === 'Partial' ? 'selected' : ''}>Partial</option>
            </select>
          </div>
        </div>

        <div style="overflow-x: auto;">
          ${filtered.length === 0 ? '<div class="empty">No invoices found.</div>' : `
            <table>
              <thead>
                <tr><th>Invoice ID</th><th>Patient</th><th>Date</th><th>Amount</th><th>Status</th><th>Mode</th><th>Notes</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${filtered.map(b => `
                  <tr>
                    <td><strong>${b.id}</strong></td>
                    <td>
                      <div style="display:flex;align-items:center;">
                        <span class="av" style="background:${getRandomColor(b.patient)}">${getInitials(b.patient)}</span>
                        <span>${b.patient}</span>
                      </div>
                    </td>
                    <td>${b.date}</td>
                    <td><strong>₹${b.total.toLocaleString('en-IN')}</strong></td>
                    <td><span class="pill ${b.status === 'Paid' ? 'pill-g' : b.status === 'Pending' ? 'pill-r' : 'pill-y'}">${b.status}</span></td>
                    <td>${b.mode}</td>
                    <td><small style="color:var(--muted)">${b.notes || '—'}</small></td>
                    <td>
                      <div class="td-actions">
                        ${b.status !== 'Paid' ? `<button class="btn btn-g btn-sm" onclick="markBillPaid('${b.id}')">Mark Paid</button>` : ''}
                        <button class="btn btn-g btn-sm" onclick="printInvoice('${b.id}')">Print Invoice</button>
                        <button class="btn btn-o btn-sm" onclick="openBillModal('${b.id}')">Edit</button>
                        <button class="btn btn-d btn-sm" onclick="deleteBill('${b.id}')">✕</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    </div>
  `;
}

function filterBillingStatus(val) {
  billingStatusFilter = val;
  renderBilling(document.getElementById('main-content'));
}

let editingBillId = null;
function openBillModal(id = null) {
  populatePatientDropdowns();
  editingBillId = id;
  document.getElementById('bill-items-container').innerHTML = '';
  
  if (id) {
    const b = state.bills.find(x => x.id === id);
    document.getElementById('bl-patient').value = b.patientId;
    document.getElementById('bl-date').value = b.date;
    document.getElementById('bl-mode').value = b.mode;
    document.getElementById('bl-status').value = b.status;
    document.getElementById('bl-notes').value = b.notes;
    b.items.forEach(item => {
      addBillItem(item.desc, item.amt, item.qty);
    });
  } else {
    document.getElementById('bl-patient').value = state.patients[0] ? state.patients[0].id : '';
    document.getElementById('bl-date').value = new Date().toISOString().split('T')[0];
    document.getElementById('bl-mode').value = 'UPI';
    document.getElementById('bl-status').value = 'Paid';
    document.getElementById('bl-notes').value = '';
    addBillItem('', 0, 1);
  }
  openModal('m-bill');
}

function addBillItem(desc = '', amt = 0, qty = 1) {
  const container = document.getElementById('bill-items-container');
  const rowId = 'bi-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
  const div = document.createElement('div');
  div.className = 'bi-row';
  div.id = rowId;
  div.innerHTML = `
    <input class="bi-desc" style="flex:2" placeholder="Item/Treatment" value="${desc}" oninput="calculateBillTotal()"/>
    <input class="bi-amt" type="number" style="width:90px" placeholder="Rate" value="${amt}" oninput="calculateBillTotal()"/>
    <input class="bi-qty" type="number" style="width:60px" placeholder="Qty" value="${qty}" oninput="calculateBillTotal()"/>
    <button class="btn btn-d btn-sm" onclick="removeBillItem('${rowId}')">✕</button>
  `;
  container.appendChild(div);
  calculateBillTotal();
}

function removeBillItem(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
  calculateBillTotal();
}

function calculateBillTotal() {
  const container = document.getElementById('bill-items-container');
  const rows = container.querySelectorAll('.bi-row');
  let total = 0;
  rows.forEach(row => {
    const amt = parseFloat(row.querySelector('.bi-amt').value) || 0;
    const qty = parseFloat(row.querySelector('.bi-qty').value) || 0;
    total += amt * qty;
  });
  document.getElementById('bill-total').textContent = '₹' + total.toLocaleString('en-IN');
  return total;
}

function saveBill() {
  const patientId = document.getElementById('bl-patient').value;
  const date = document.getElementById('bl-date').value;
  const mode = document.getElementById('bl-mode').value;
  const status = document.getElementById('bl-status').value;
  const notes = document.getElementById('bl-notes').value.trim();
  
  const container = document.getElementById('bill-items-container');
  const rows = container.querySelectorAll('.bi-row');
  const items = [];
  let total = 0;
  
  rows.forEach(row => {
    const desc = row.querySelector('.bi-desc').value.trim();
    const amt = parseFloat(row.querySelector('.bi-amt').value) || 0;
    const qty = parseFloat(row.querySelector('.bi-qty').value) || 0;
    if (desc) {
      items.push({ desc, amt, qty });
      total += amt * qty;
    }
  });
  
  if (!patientId || !date || items.length === 0) {
    showToast('Patient, Date, and at least one item are required!');
    return;
  }
  
  const patientName = state.patients.find(p => p.id === patientId)?.name || 'Unknown Patient';
  
  if (editingBillId) {
    const b = state.bills.find(x => x.id === editingBillId);
    if (b) {
      b.patientId = patientId;
      b.patient = patientName;
      b.date = date;
      b.mode = mode;
      b.status = status;
      b.notes = notes;
      b.items = items;
      b.total = total;
      showToast('Invoice updated');
    }
  } else {
    const newId = 'INV-' + String(state.bills.length + 307 + 1).padStart(4, '0');
    state.bills.push({
      id: newId, patientId, patient: patientName, date, items, total, mode, status, notes
    });
    showToast('Invoice Generated successfully');
  }
  saveDB();
  closeModal('m-bill');
  renderActivePage();
}

function markBillPaid(id) {
  const b = state.bills.find(x => x.id === id);
  if (b) {
    b.status = 'Paid';
    saveDB();
    renderActivePage();
    showToast(`Invoice ${id} marked as Paid`);
  }
}

function deleteBill(id) {
  if (confirm(`Are you sure you want to delete invoice ${id}?`)) {
    state.bills = state.bills.filter(x => x.id !== id);
    saveDB();
    renderActivePage();
  }
}

// ─── 8. EXPENSES VIEW ───
function renderExpenses(main) {
  const total = state.expenses.reduce((sum, e) => sum + e.amt, 0);
  
  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>Clinic Expenses</h2>
        <div class="sub">Track operational and inventory purchase expenses</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-p" onclick="openExpenseModal()">+ Record Expense</button>
      </div>
    </div>

    <div class="stats-grid" style="grid-template-columns: repeat(1, 1fr)">
      <div class="sc br">
        <div class="sc-lbl">Total Expenses (Current Period)</div>
        <div class="sc-val">₹${total.toLocaleString('en-IN')}</div>
        <div class="sc-sub">Operational expenditures</div>
      </div>
    </div>
    
    <div class="card">
      <div style="padding: 18px; overflow-x: auto;">
        ${state.expenses.length === 0 ? '<div class="empty">No expenses recorded yet.</div>' : `
          <table>
            <thead>
              <tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th>Mode</th><th>Reference / Txn</th><th>Actions</th></tr>
            </thead>
            <tbody>
              ${state.expenses.map((e, idx) => `
                <tr>
                  <td><strong>${e.date}</strong></td>
                  <td>${e.desc}</td>
                  <td><span class="pill pill-o">${e.cat}</span></td>
                  <td><strong>₹${e.amt}</strong></td>
                  <td>${e.mode}</td>
                  <td><code>${e.ref || '—'}</code></td>
                  <td>
                    <div class="td-actions">
                      <button class="btn btn-o btn-sm" onclick="openExpenseModal(${idx})">Edit</button>
                      <button class="btn btn-d btn-sm" onclick="deleteExpense(${idx})">✕</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        `}
      </div>
    </div>
  `;
}

let editingExpenseIndex = null;
function openExpenseModal(index = null) {
  editingExpenseIndex = index;
  if (index !== null) {
    const exp = state.expenses[index];
    document.getElementById('exp-desc').value = exp.desc;
    document.getElementById('exp-cat').value = exp.cat;
    document.getElementById('exp-amt').value = exp.amt;
    document.getElementById('exp-date').value = exp.date;
    document.getElementById('exp-mode').value = exp.mode;
    document.getElementById('exp-ref').value = exp.ref;
  } else {
    document.getElementById('exp-desc').value = '';
    document.getElementById('exp-cat').value = 'Utilities';
    document.getElementById('exp-amt').value = '';
    document.getElementById('exp-date').value = new Date().toISOString().split('T')[0];
    document.getElementById('exp-mode').value = 'UPI';
    document.getElementById('exp-ref').value = '';
  }
  openModal('m-expense');
}

function saveExpense() {
  const desc = document.getElementById('exp-desc').value.trim();
  const cat = document.getElementById('exp-cat').value;
  const amt = parseFloat(document.getElementById('exp-amt').value) || 0;
  const date = document.getElementById('exp-date').value;
  const mode = document.getElementById('exp-mode').value;
  const ref = document.getElementById('exp-ref').value.trim();
  
  if (!desc || !amt || !date) {
    showToast('Description, Amount, and Date are required!');
    return;
  }
  
  if (editingExpenseIndex !== null) {
    const exp = state.expenses[editingExpenseIndex];
    if (exp) {
      exp.desc = desc;
      exp.cat = cat;
      exp.amt = amt;
      exp.date = date;
      exp.mode = mode;
      exp.ref = ref;
      showToast('Expense updated');
    }
  } else {
    state.expenses.push({ desc, cat, amt, date, mode, ref });
    showToast('Expense Recorded successfully');
  }
  saveDB();
  closeModal('m-expense');
  renderActivePage();
}

function deleteExpense(index) {
  if (confirm('Are you sure you want to delete this expense?')) {
    state.expenses.splice(index, 1);
    saveDB();
    renderActivePage();
  }
}

// ─── 9. REPORTS VIEW ───
function renderReports(main) {
  const revenueByMonth = {};
  state.bills.forEach(b => {
    const month = b.date.substring(0, 7);
    revenueByMonth[month] = (revenueByMonth[month] || 0) + b.total;
  });
  
  const treatmentCounts = {};
  state.appointments.forEach(a => {
    if (a.status !== 'Cancelled') {
      treatmentCounts[a.treatment] = (treatmentCounts[a.treatment] || 0) + 1;
    }
  });

  const months = Object.keys(revenueByMonth).sort();
  const maxRevenue = Math.max(...Object.values(revenueByMonth), 1);
  const treatments = Object.keys(treatmentCounts).sort();
  const maxTreatments = Math.max(...Object.values(treatmentCounts), 1);

  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>Analytics & Reports</h2>
        <div class="sub">Visualize monthly revenue trends and treatment popularity</div>
      </div>
    </div>

    <div class="two-col">
      <div class="card">
        <div class="card-hd"><span class="ct">Monthly Revenue Performance</span></div>
        <div class="bar-chart">
          ${months.length === 0 ? '<div class="empty">No revenue records found</div>' : months.map(m => {
            const val = revenueByMonth[m];
            const pct = (val / maxRevenue) * 100;
            return `
              <div class="brow">
                <div class="blbl">${m}</div>
                <div class="btrack">
                  <div class="bfill" style="width: ${pct}%; background: var(--gm)">₹${val}</div>
                </div>
                <div class="bval">₹${val.toLocaleString('en-IN')}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-hd"><span class="ct">Treatment Popularity (Visits)</span></div>
        <div class="bar-chart">
          ${treatments.length === 0 ? '<div class="empty">No scheduled sessions found</div>' : treatments.map(t => {
            const val = treatmentCounts[t];
            const pct = (val / maxTreatments) * 100;
            return `
              <div class="brow">
                <div class="blbl" style="font-size:10px">${t}</div>
                <div class="btrack">
                  <div class="bfill" style="width: ${pct}%; background: var(--gold); color: #000">${val} visits</div>
                </div>
                <div class="bval" style="padding-left:10px">${val}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

// ─── 10. STAFF VIEW ───
function renderStaff(main) {
  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>Staff & Team Directory</h2>
        <div class="sub">Manage physicians, therapists and administrative staff</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-p" onclick="openStaffModal()">+ Add Staff Member</button>
      </div>
    </div>
    
    <div class="card">
      <div style="padding: 18px; overflow-x: auto;">
        <table>
          <thead>
            <tr><th>Full Name</th><th>Role</th><th>Specialization</th><th>Phone</th><th>Salary (Monthly)</th><th>Joined Date</th><th>Actions</th></tr>
          </thead>
          <tbody>
            ${state.staff.map((s, idx) => `
              <tr>
                <td><strong>${s.name}</strong></td>
                <td><span class="pill pill-b">${s.role}</span></td>
                <td>${s.spec || '—'}</td>
                <td>${s.phone || '—'}</td>
                <td><strong>₹${s.sal.toLocaleString('en-IN')}</strong></td>
                <td>${s.join}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-o btn-sm" onclick="openStaffModal(${idx})">Edit</button>
                    <button class="btn btn-d btn-sm" onclick="deleteStaff(${idx})">✕</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

let editingStaffIndex = null;
function openStaffModal(index = null) {
  editingStaffIndex = index;
  if (index !== null) {
    const s = state.staff[index];
    document.getElementById('st-name').value = s.name;
    document.getElementById('st-role').value = s.role;
    document.getElementById('st-spec').value = s.spec;
    document.getElementById('st-phone').value = s.phone;
    document.getElementById('st-sal').value = s.sal;
    document.getElementById('st-join').value = s.join;
  } else {
    document.getElementById('st-name').value = '';
    document.getElementById('st-role').value = 'Doctor';
    document.getElementById('st-spec').value = '';
    document.getElementById('st-phone').value = '';
    document.getElementById('st-sal').value = '';
    document.getElementById('st-join').value = new Date().toISOString().split('T')[0];
  }
  openModal('m-staff');
}

function saveStaff() {
  const name = document.getElementById('st-name').value.trim();
  const role = document.getElementById('st-role').value;
  const spec = document.getElementById('st-spec').value.trim();
  const phone = document.getElementById('st-phone').value.trim();
  const sal = parseFloat(document.getElementById('st-sal').value) || 0;
  const join = document.getElementById('st-join').value;
  
  if (!name || !role) {
    showToast('Full Name and Role are required!');
    return;
  }
  
  if (editingStaffIndex !== null) {
    const s = state.staff[editingStaffIndex];
    if (s) {
      s.name = name;
      s.role = role;
      s.spec = spec;
      s.phone = phone;
      s.sal = sal;
      s.join = join;
      showToast('Staff member updated');
    }
  } else {
    state.staff.push({ name, role, spec, phone, sal, join });
    showToast('Staff Member Added successfully');
  }
  saveDB();
  closeModal('m-staff');
  renderActivePage();
}

function deleteStaff(index) {
  if (confirm('Are you sure you want to delete this staff member?')) {
    state.staff.splice(index, 1);
    saveDB();
    renderActivePage();
  }
}

// ─── 11. SETTINGS VIEW ───
function renderSettings(main) {
  const s = state.settings;
  main.innerHTML = `
    <div class="ph">
      <div>
        <h2>Clinic Settings</h2>
        <div class="sub">Configure clinic details and GST parameters</div>
      </div>
    </div>
    
    <div class="card" style="max-width: 650px;">
      <div class="form-grid">
        <div class="fg"><label>Clinic Name *</label><input id="se-name" value="${s.clinicName}"/></div>
        <div class="fg"><label>Subtitle (Branding)</label><input id="se-sub" value="${s.clinicSub}"/></div>
        <div class="fg full"><label>Address *</label><input id="se-address" value="${s.address}"/></div>
        <div class="fg"><label>Contact Phone</label><input id="se-phone" value="${s.phone}"/></div>
        <div class="fg"><label>Clinic Email</label><input id="se-email" value="${s.email}"/></div>
        <div class="fg"><label>Healthcare GST Rate (%)</label><input id="se-gst" type="number" value="${s.gstRate}"/></div>
      </div>
      <div class="form-actions">
        <button class="btn btn-p" onclick="saveSettings()">Save Configuration</button>
      </div>
    </div>
  `;
}

function saveSettings() {
  state.settings.clinicName = document.getElementById('se-name').value.trim();
  state.settings.clinicSub = document.getElementById('se-sub').value.trim();
  state.settings.address = document.getElementById('se-address').value.trim();
  state.settings.phone = document.getElementById('se-phone').value.trim();
  state.settings.email = document.getElementById('se-email').value.trim();
  state.settings.gstRate = parseFloat(document.getElementById('se-gst').value) || 0;
  
  saveDB();
  showToast('Settings saved successfully');
  document.querySelector('.sb-name').textContent = state.settings.clinicName;
  document.querySelector('.sb-sub').textContent = state.settings.clinicSub;
  renderActivePage();
}

// ─── PRINTING HANDLERS ───
function printInvoice(id) {
  const b = state.bills.find(x => x.id === id);
  if (!b) return;
  const p = state.patients.find(x => x.id === b.patientId);
  const clinic = state.settings;
  const w = window.open('', '_blank');
  w.document.write(`
    <html>
    <head>
      <title>Invoice - ${b.id}</title>
      <style>
        body { font-family: 'Inter', sans-serif; padding: 40px; color: #333; }
        .header { display: flex; justify-content: space-between; border-bottom: 2px solid #2d6a4f; padding-bottom: 20px; }
        .logo { font-size: 24px; font-weight: bold; color: #2d6a4f; font-family: 'Playfair Display', serif; }
        .clinic-info { text-align: right; font-size: 12px; line-height: 1.5; color: #666; }
        .inv-details { display: flex; justify-content: space-between; margin-top: 30px; font-size: 14px; }
        .details-col { line-height: 1.6; }
        table { width: 100%; border-collapse: collapse; margin-top: 40px; }
        th { background: #f4f1ea; padding: 12px; text-align: left; font-size: 12px; font-weight: bold; text-transform: uppercase; color: #666; border-bottom: 1px solid #ccc; }
        td { padding: 12px; font-size: 14px; border-bottom: 1px solid #eee; }
        .total-row { font-weight: bold; font-size: 16px; background: #faf8f5; }
        .footer { margin-top: 60px; text-align: center; font-size: 12px; color: #999; border-top: 1px solid #eee; padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <div class="logo">${clinic.clinicName}</div>
          <div style="font-size: 12px; color: #666; margin-top: 4px;">${clinic.clinicSub}</div>
        </div>
        <div class="clinic-info">
          <div>Phone: ${clinic.phone}</div>
          <div>Email: ${clinic.email}</div>
          <div>Address: ${clinic.address}</div>
        </div>
      </div>
      <div class="inv-details">
        <div class="details-col">
          <strong>Billed To:</strong><br>
          ${p ? p.name : b.patient}<br>
          Age/Gender: ${p ? p.age + ' / ' + p.gender : ''}<br>
          Phone: ${p ? p.phone : ''}<br>
          City: ${p ? p.city : ''}
        </div>
        <div class="details-col" style="text-align: right;">
          <strong>Invoice Info:</strong><br>
          Invoice ID: ${b.id}<br>
          Date: ${b.date}<br>
          Payment Mode: ${b.mode}<br>
          Status: <strong style="color: ${b.status === 'Paid' ? '#2d6a4f' : '#e05c5c'}">${b.status.toUpperCase()}</strong>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th style="text-align: right; width: 100px;">Rate</th>
            <th style="text-align: right; width: 80px;">Qty</th>
            <th style="text-align: right; width: 120px;">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${b.items.map(item => `
            <tr>
              <td>${item.desc}</td>
              <td style="text-align: right;">₹${item.amt}</td>
              <td style="text-align: right;">${item.qty || 1}</td>
              <td style="text-align: right;">₹${(item.amt * (item.qty || 1)).toLocaleString('en-IN')}</td>
            </tr>
          `).join('')}
          <tr class="total-row">
            <td colspan="3" style="text-align: right;">Total Amount</td>
            <td style="text-align: right;">₹${b.total.toLocaleString('en-IN')}</td>
          </tr>
        </tbody>
      </table>
      <div class="footer">
        Thank you for visiting ${clinic.clinicName}. Wishing you good health and wellness! 🌿
      </div>
      <script>
        window.onload = function() { window.print(); window.close(); }
      </script>
    </body>
    </html>
  `);
  w.document.close();
}

function printPrescription(id) {
  const rx = state.prescriptions.find(x => x.id === id);
  if (!rx) return;
  const p = state.patients.find(x => x.id === rx.patientId);
  const clinic = state.settings;
  const w = window.open('', '_blank');
  w.document.write(`
    <html>
    <head>
      <title>Prescription - ${rx.id}</title>
      <style>
        body { font-family: 'Inter', sans-serif; padding: 40px; color: #333; line-height: 1.6; }
        .header { display: flex; justify-content: space-between; border-bottom: 2px solid #1a3c2e; padding-bottom: 20px; }
        .logo { font-size: 24px; font-weight: bold; color: #1a3c2e; font-family: 'Playfair Display', serif; }
        .clinic-info { text-align: right; font-size: 12px; line-height: 1.5; color: #666; }
        .rx-details { display: flex; justify-content: space-between; margin-top: 30px; font-size: 14px; background: #f9f8f5; padding: 15px; border-radius: 8px; border: 1px solid #e0ddd5; }
        .details-col { line-height: 1.6; }
        .rx-section { margin-top: 30px; }
        .rx-section h4 { border-bottom: 1px solid #e0ddd5; padding-bottom: 6px; color: #1a3c2e; font-size: 14px; text-transform: uppercase; margin-bottom: 10px; }
        .rx-content { font-size: 14px; white-space: pre-line; background: #fff; padding: 12px; border-radius: 6px; border: 1px solid #e0ddd5; }
        .footer { margin-top: 60px; text-align: center; font-size: 12px; color: #999; border-top: 1px solid #eee; padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <div class="logo">${clinic.clinicName}</div>
          <div style="font-size: 12px; color: #666; margin-top: 4px;">${clinic.clinicSub}</div>
        </div>
        <div class="clinic-info">
          <div>Phone: ${clinic.phone}</div>
          <div>Email: ${clinic.email}</div>
          <div>Address: ${clinic.address}</div>
        </div>
      </div>
      <div class="rx-details">
        <div class="details-col">
          <strong>Patient:</strong> ${p ? p.name : rx.patient}<br>
          <strong>Age / Gender:</strong> ${p ? p.age + ' / ' + p.gender : ''}<br>
          <strong>Phone:</strong> ${p ? p.phone : ''}<br>
          <strong>City:</strong> ${p ? p.city : ''}
        </div>
        <div class="details-col" style="text-align: right;">
          <strong>Date:</strong> ${rx.date}<br>
          <strong>Rx ID:</strong> ${rx.id}<br>
          <strong>Next Review:</strong> ${rx.review || 'N/A'}
        </div>
      </div>
      
      <div class="rx-section">
        <h4>Diagnosis</h4>
        <div class="rx-content">${rx.diagnosis}</div>
      </div>

      <div class="rx-section">
        <h4>Medicines / Kashayam</h4>
        <div class="rx-content">${rx.medicines}</div>
      </div>

      ${rx.external ? `
      <div class="rx-section">
        <h4>External Application / Oils</h4>
        <div class="rx-content">${rx.external}</div>
      </div>
      ` : ''}

      ${rx.diet ? `
      <div class="rx-section">
        <h4>Diet Advice</h4>
        <div class="rx-content">${rx.diet}</div>
      </div>
      ` : ''}

      ${rx.notes ? `
      <div class="rx-section">
        <h4>Additional Instructions</h4>
        <div class="rx-content">${rx.notes}</div>
      </div>
      ` : ''}

      <div class="footer">
        Dr. Svasthira · Chief Ayurvedic Physician<br>
        Svasthira Clinic 🌿
      </div>
      <script>
        window.onload = function() { window.print(); window.close(); }
      </script>
    </body>
    </html>
  `);
  w.document.close();
}

// ─── MOBILE SYNC PREVIEWS ───
function updateMobilePreview() {
  const patientApptCont = document.getElementById('mob-pat-upcoming');
  const patientBillsCont = document.getElementById('mob-pat-bills');
  const docQueueCont = document.getElementById('mob-doc-queue');
  const docQueueCount = document.getElementById('mob-doc-queue-count');
  const docRevenue = document.getElementById('mob-doc-revenue');
  const docRxCont = document.getElementById('mob-doc-rx');
  const billPendingCont = document.getElementById('mob-bill-pending');
  
  const today = new Date().toISOString().split('T')[0];
  
  // 1. Patient Upcoming (Rajan Kumar)
  if (patientApptCont) {
    const rajAppts = state.appointments.filter(a => a.patientId === 'P001' && a.status !== 'Cancelled').slice(0, 2);
    patientApptCont.innerHTML = rajAppts.length === 0 ? '<div style="font-size:10px;text-align:center;padding:10px;color:rgba(0,0,0,.3)">No upcoming sessions</div>' : rajAppts.map(a => `
      <div class="appc" style="${a.status === 'Scheduled' ? 'border-left-color:var(--gold)' : ''}">
        <span class="pill pill-b" style="font-size:8px;float:right">${a.date === today ? 'Today' : 'Upcoming'}</span>
        <div class="appc-t">${a.treatment}</div>
        <div class="appc-m">📅 ${a.date} · ${a.time}</div>
      </div>
    `).join('');
  }
  
  // 2. Patient Bills (Rajan Kumar)
  if (patientBillsCont) {
    const rajBills = state.bills.filter(b => b.patientId === 'P001').slice(0, 2);
    patientBillsCont.innerHTML = rajBills.length === 0 ? '<div style="font-size:10px;text-align:center;padding:10px;color:rgba(0,0,0,.3)">No recent invoices</div>' : rajBills.map(b => `
      <div class="bc-m">
        <div>
          <div class="bc-t" style="max-width: 100px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap">${b.items[0]?.desc || 'Treatment'}</div>
          <div class="bc-d">${b.date}</div>
        </div>
        <div class="bc-r" style="color:${b.status === 'Paid' ? 'var(--gm)' : 'var(--gold)'}">₹${b.total} ${b.status === 'Paid' ? '✓' : '⏳'}</div>
      </div>
    `).join('');
  }
  
  // 3. Doctor queue
  const todayAppts = state.appointments.filter(a => a.date === today && a.status !== 'Cancelled');
  if (docQueueCount) docQueueCount.textContent = todayAppts.length;
  
  if (docRevenue) {
    const todayBills = state.bills.filter(b => b.date === today && b.status === 'Paid');
    const todayRev = todayBills.reduce((sum, b) => sum + b.total, 0);
    docRevenue.textContent = '₹' + todayRev.toLocaleString('en-IN');
  }
  
  if (docQueueCont) {
    docQueueCont.innerHTML = todayAppts.length === 0 ? '<div style="font-size:10px;text-align:center;padding:15px;color:rgba(0,0,0,.3)">Queue is empty</div>' : todayAppts.map(a => `
      <div class="prow" style="${a.status === 'In Progress' ? 'background:#f0fdf4' : ''}">
        <div class="pav" style="background:${getRandomColor(a.patient)}">${getInitials(a.patient)}</div>
        <div>
          <div class="pnm">${a.patient}</div>
          <div class="ptx">${a.treatment}</div>
        </div>
        <div class="ptm" style="color:${a.status === 'In Progress' ? 'var(--info)' : 'var(--gm)'}">${a.status === 'In Progress' ? 'NOW' : a.time.substring(0, 5)}</div>
      </div>
    `).join('');
  }
  
  // 4. Doctor Last Rx
  if (docRxCont) {
    const lastRx = state.prescriptions.slice(-1)[0];
    if (lastRx) {
      docRxCont.innerHTML = `
        <div class="rxcard">
          <div class="rxcard-t">${lastRx.patient} — Rx</div>
          <div class="rxline" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">• <span>Diagnosis:</span> ${lastRx.diagnosis}</div>
          <div class="rxline" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">• <span>Medicines:</span> ${lastRx.medicines.replace(/\n/g, ', ')}</div>
          <div style="font-size:8px;color:var(--muted);margin-top:5px">Next review: ${lastRx.review || 'N/A'}</div>
        </div>
      `;
    }
  }
  
  // 5. Billing pending payments
  if (billPendingCont) {
    const pendingBills = state.bills.filter(b => b.status === 'Pending').slice(0, 2);
    billPendingCont.innerHTML = pendingBills.length === 0 ? '<div style="font-size:10px;text-align:center;padding:15px;color:rgba(0,0,0,.3)">No pending payments</div>' : pendingBills.map(b => `
      <div class="prow" style="background:var(--white)">
        <div class="pav" style="background:#e05c5c">${getInitials(b.patient)}</div>
        <div>
          <div class="pnm">${b.patient}</div>
          <div class="ptx">${b.id}</div>
        </div>
        <div class="ptm" style="color:var(--danger)">₹${b.total}</div>
      </div>
    `).join('');
  }
}

// ─── DOM READY ───
document.addEventListener('DOMContentLoaded', () => {
  initDB();
  
  const apDate = document.getElementById('ap-date');
  if (apDate) apDate.addEventListener('change', updateSlotGrid);
  
  const apDoc = document.getElementById('ap-doctor');
  if (apDoc) apDoc.addEventListener('change', updateSlotGrid);
  
  // Load dashboard page initially
  showPage('dashboard', document.querySelector('.nav-item.active'));
});
