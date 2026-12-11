
// import React, { useEffect, useMemo, useState } from "react";
// import {
//   LayoutDashboard, GraduationCap, Search, FileText, UserRound, Bell,
//   LogOut, Menu, X, Sparkles, Wallet, CheckCircle2, Clock3,
//   AlertCircle, Upload, MessageCircle, Plus, Pencil, Trash2, Eye,
//   ChevronRight, Filter, Download, ShieldCheck, Users,
//   ArrowUpRight, Send, ClipboardCheck, CircleHelp,
//   ChartNoAxesCombined, Check, XCircle, Bot, RotateCcw, FileCheck2
// } from "lucide-react";

// const initialSchemes = [
//   {id:1,name:"Post-Matric Scholarship for ST Students",provider:"Ministry of Tribal Affairs",level:"Undergraduate",amount:48000,income:250000,marks:50,deadline:"2027-01-31",type:"Scholarship",description:"Financial assistance for Scheduled Tribe students pursuing post-matric education in recognized institutions.",course:"All courses",eligible:true},
//   {id:2,name:"National Fellowship for ST Students",provider:"Ministry of Tribal Affairs",level:"Postgraduate",amount:360000,income:600000,marks:55,deadline:"2027-02-15",type:"Fellowship",description:"Fellowship support for ST students pursuing higher studies and research at recognized institutions.",course:"PG / Research",eligible:true},
//   {id:3,name:"Pre-Matric Scholarship for ST Students",provider:"State Tribal Welfare Department",level:"School",amount:12000,income:200000,marks:40,deadline:"2027-01-15",type:"Scholarship",description:"Support for school-level education to encourage continued learning among ST students.",course:"Class IX–X",eligible:true},
//   {id:4,name:"Top Class Education Scholarship",provider:"Ministry of Tribal Affairs",level:"Undergraduate",amount:250000,income:600000,marks:60,deadline:"2027-03-10",type:"Scholarship",description:"Support for eligible ST students admitted to notified premier institutions.",course:"UG / PG",eligible:true},
//   {id:5,name:"ST Research Fellowship",provider:"National Research Support Board",level:"Research",amount:420000,income:800000,marks:60,deadline:"2027-03-25",type:"Fellowship",description:"Research funding for eligible ST scholars enrolled in doctoral programmes.",course:"PhD",eligible:true},
//   {id:6,name:"State Merit Scholarship – Tribal Students",provider:"Karnataka Tribal Welfare Department",level:"Undergraduate",amount:30000,income:300000,marks:65,deadline:"2027-02-28",type:"Scholarship",description:"Merit-based support for ST students studying in Karnataka institutions.",course:"UG",eligible:true}
// ];

// const initialApps = [
//   {id:"APP-2026-001",student:"Aarav M.",studentEmail:"aarav@example.com",scheme:"Post-Matric Scholarship for ST Students",schemeId:1,date:"2026-11-18",status:"Under Review",docs:["Aadhaar Card.pdf","Caste Certificate.pdf","Marks Card.pdf"],remarks:"Documents received. Awaiting officer review.",amount:48000},
//   {id:"APP-2026-002",student:"Aarav M.",studentEmail:"aarav@example.com",scheme:"State Merit Scholarship – Tribal Students",schemeId:6,date:"2026-10-29",status:"Approved",docs:["Aadhaar Card.pdf","Income Certificate.pdf"],remarks:"Application approved. Sanction process initiated.",amount:30000},
//   {id:"APP-2026-003",student:"Aarav M.",studentEmail:"aarav@example.com",scheme:"Top Class Education Scholarship",schemeId:4,date:"2026-10-12",status:"Correction Required",docs:["Aadhaar Card.pdf"],remarks:"Please upload a valid income certificate.",amount:250000}
// ];

// const seedUser = {name:"Aarav M.",email:"aarav@example.com",password:"demo123",phone:"9876543210",role:"Student",tribe:"Scheduled Tribe",state:"Karnataka",district:"Bengaluru",institution:"BMS College of Engineering",course:"Computer Science Engineering",level:"Undergraduate",year:"3rd Year",marks:78,income:180000,category:"ST",avatar:"AM"};
// const seedUsers = [
//   seedUser,
//   {name:"Priya Admin",email:"admin@tribal.gov.in",password:"admin123",phone:"9000000001",role:"Administrator",tribe:"",state:"Karnataka",district:"Bengaluru"},
//   {name:"Ravi Officer",email:"verify@tribal.gov.in",password:"verify123",phone:"9000000002",role:"Verification Officer",tribe:"",state:"Karnataka",district:"Bengaluru"},
//   {name:"Meera Officer",email:"officer@tribal.gov.in",password:"officer123",phone:"9000000003",role:"Scholarship Officer",tribe:"",state:"Karnataka",district:"Bengaluru"}
// ];

// const buildFreshAccount = ({ name, email, password, role }) => {
//   const cleanName = (name || email.split("@")[0] || "New User").trim();
//   const base = {
//     name: cleanName,
//     email: email.trim().toLowerCase(),
//     password,
//     phone: "",
//     role,
//     tribe: role === "Student" ? "" : "",
//     state: "",
//     district: "",
//     category: role === "Student" ? "ST" : ""
//   };
//   if (role === "Student") {
//     return {
//       ...base,
//       institution: "",
//       course: "",
//       level: "Undergraduate",
//       year: "",
//       marks: 0,
//       income: 0
//     };
//   }
//   return base;
// };

// const initialNotifications = [
//   {id:1,title:"Application received",body:"Your Post-Matric Scholarship application has been submitted.",time:"Today",read:false},
//   {id:2,title:"Correction required",body:"Please upload a valid income certificate for APP-2026-003.",time:"Yesterday",read:false},
//   {id:3,title:"Application approved",body:"Your State Merit Scholarship application has been approved.",time:"2 days ago",read:true}
// ];

// const readStore = (key, fallback) => {
//   try {
//     const v = localStorage.getItem(key);
//     if (v === null || v === undefined || v === "undefined") return fallback;
//     const parsed = JSON.parse(v);
//     return parsed === null || parsed === undefined ? fallback : parsed;
//   } catch {
//     return fallback;
//   }
// };
// const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");
// const dateFmt = d => new Date(d + "T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
// const initials = n => (n || "U").split(" ").map(x=>x[0]).join("").slice(0,2).toUpperCase();

// function App() {
//   const [users,setUsers] = useState(()=> {
//     const raw = readStore("ts_users", seedUsers);
//     const list = Array.isArray(raw) ? raw : seedUsers;
//     return seedUsers.map(def => {
//       const existing = list.find(u => u && u.email && u.email.toLowerCase() === def.email.toLowerCase());
//       return existing ? { ...def, ...existing, password: existing.password || def.password } : def;
//     }).concat(
//       list.filter(u => u && u.email && !seedUsers.some(def => def.email.toLowerCase() === u.email.toLowerCase()))
//     );
//   });
//   const [schemes,setSchemes] = useState(()=>readStore("ts_schemes",initialSchemes));
//   const [apps,setApps] = useState(()=>readStore("ts_apps",initialApps));
//   const [notifications,setNotifications] = useState(()=>readStore("ts_notifications",initialNotifications));
//   const [user,setUser] = useState(()=>readStore("ts_session",null));
//   const [page,setPage] = useState("Dashboard");
//   const [sidebar,setSidebar] = useState(false);
//   const [toast,setToast] = useState("");
//   const [authMode,setAuthMode] = useState("login");
//   const [authForm,setAuthForm] = useState({name:"",email:"",password:"",confirmPassword:"",role:"Student"});
//   const [authError,setAuthError] = useState("");
//   const [profile,setProfile] = useState(()=>readStore("ts_profile",buildFreshAccount({name:"",email:"",password:"",role:"Student"})));
//   const [search,setSearch] = useState("");
//   const [filter,setFilter] = useState("All");
//   const [levelFilter,setLevelFilter] = useState("All");
//   const [selectedScheme,setSelectedScheme] = useState(null);
//   const [applyScheme,setApplyScheme] = useState(null);
//   const [applicationForm,setApplicationForm] = useState({purpose:"",declaration:false});
//   const [uploaded,setUploaded] = useState([]);
//   const [chatInput,setChatInput] = useState("");
//   const [chat,setChat] = useState([{from:"bot",text:"Hello! I'm ScholarAI. Ask me about scholarship eligibility, documents, deadlines or application status."}]);
//   const [schemeModal,setSchemeModal] = useState(false);
//   const [schemeForm,setSchemeForm] = useState({});
//   const [editingScheme,setEditingScheme] = useState(null);
//   const [activeApp,setActiveApp] = useState(null);
//   const [showNotifications,setShowNotifications] = useState(false);
//   const [profileEdit,setProfileEdit] = useState(false);
//   const [logoutConfirm,setLogoutConfirm] = useState(false);

//   useEffect(()=>localStorage.setItem("ts_users",JSON.stringify(users)),[users]);
//   useEffect(()=>localStorage.setItem("ts_schemes",JSON.stringify(schemes)),[schemes]);
//   useEffect(()=>localStorage.setItem("ts_apps",JSON.stringify(apps)),[apps]);
//   useEffect(()=>localStorage.setItem("ts_notifications",JSON.stringify(notifications)),[notifications]);
//   useEffect(()=>localStorage.setItem("ts_session",JSON.stringify(user)),[user]);
//   useEffect(()=>localStorage.setItem("ts_profile",JSON.stringify(profile)),[profile]);

//   const showToast = (msg) => {
//     setToast(msg);
//     setTimeout(()=>setToast(""),2800);
//   };

//   const notify = (title,body) => {
//     setNotifications(n=>[{id:Date.now(),title,body,time:"Just now",read:false},...n]);
//     showToast(title);
//   };

//   const handleAuthSubmit = e => {
//     e.preventDefault();
//     setAuthError("");
//     const emailClean = authForm.email.trim().toLowerCase();
//     const passwordClean = authForm.password.trim();

//     if (!emailClean || !passwordClean) {
//       setAuthError("Please enter both email address and password.");
//       return;
//     }

//     if (authMode === "register") {
//       if (passwordClean.length < 6) {
//         setAuthError("Password must be at least 6 characters long.");
//         return;
//       }
//       if (passwordClean !== authForm.confirmPassword.trim()) {
//         setAuthError("Passwords do not match.");
//         return;
//       }
//       const existing = users.find(u => u.email.toLowerCase() === emailClean);
//       if (existing) {
//         setAuthError("An account with this email already exists. Please sign in instead.");
//         return;
//       }

//       const freshAccount = buildFreshAccount({
//         name: authForm.name,
//         email: emailClean,
//         password: passwordClean,
//         role: authForm.role
//       });

//       setUsers(prev => [...prev, freshAccount]);
//       setUser(freshAccount);
//       setProfile(freshAccount);
//       setProfileEdit(true);
//       setPage("My Profile");
//       setAuthForm({ name: "", email: "", password: "", confirmPassword: "", role: "Student" });
//       showToast(`Account created for ${freshAccount.name}. Complete your profile details.`);
//       return;
//     }

//     const emailOnlyMatches = users.filter(u => u.email.toLowerCase() === emailClean);
//     if (!emailOnlyMatches.length) {
//       setAuthError("No account found with that email. Switch to Create account to register.");
//       return;
//     }

//     const found = emailOnlyMatches.find(u => u.role === authForm.role) || emailOnlyMatches[0];
//     if (String(found.password || "").trim() !== passwordClean) {
//       setAuthError("Incorrect password. Please try again.");
//       return;
//     }

//     setUser(found);
//     setProfile(found);
//     setProfileEdit(false);
//     setPage("Dashboard");
//     setAuthForm(f => ({ ...f, password: "", confirmPassword: "" }));
//     showToast(`Signed in as ${found.name}`);
//   };

//   const confirmLogout = () => {
//     setUser(null);
//     setPage("Dashboard");
//     setAuthMode("login");
//     setAuthError("");
//     setAuthForm({ name: "", email: "", password: "", confirmPassword: "", role: "Student" });
//     setLogoutConfirm(false);
//     setSidebar(false);
//     setShowNotifications(false);
//     showToast("You have been logged out safely.");
//   };

//   const resetDemoData = () => {
//     localStorage.clear();
//     setUsers(seedUsers);
//     setSchemes(initialSchemes);
//     setApps(initialApps);
//     setNotifications(initialNotifications);
//     setProfile(seedUser);
//     showToast("Demo data restored to defaults.");
//   };

//   const role = user?.role || "Student";
//   const isStudent = role==="Student";
//   const unread = notifications.filter(n=>!n.read).length;
//   const myApps = apps.filter(a=>a.studentEmail===user?.email);
//   const appliedSchemeIds = useMemo(()=>new Set(myApps.map(a=>a.schemeId)),[myApps]);

//   const hasAcademicProfile = Boolean(profile.level) && profile.marks !== "" && profile.marks !== undefined && profile.income !== "" && profile.income !== undefined;
//   const eligibleSchemes = useMemo(() => {
//     if (!isStudent) return schemes;
//     if (!hasAcademicProfile) return [];
//     return schemes.filter(s =>
//       (!s.level || s.level === profile.level || s.level === "All") &&
//       Number(profile.income || 0) <= Number(s.income || Infinity) &&
//       Number(profile.marks || 0) >= Number(s.marks || 0)
//     );
//   }, [schemes, profile, isStudent, hasAcademicProfile]);

//   const filteredSchemes = schemes.filter(s=>{
//     const match=(s.name+" "+s.provider+" "+s.level+" "+s.type).toLowerCase().includes(search.toLowerCase());
//     const typeOk = filter==="All" || s.type===filter;
//     const levelOk = levelFilter==="All" || s.level===levelFilter;
//     return match && typeOk && levelOk;
//   });

//   const nav = isStudent
//     ? [{label:"Overview",items:[["Dashboard",LayoutDashboard],["Scholarships",GraduationCap],["My Applications",FileText],["AI Recommendations",Sparkles]]},{label:"My Account",items:[["My Profile",UserRound],["AI Assistant",MessageCircle],["Notifications",Bell]]}]
//     : [{label:"Workspace",items:[["Dashboard",LayoutDashboard],["Applications",FileText],...(role==="Administrator"?[["Scholarship Management",GraduationCap],["User Management",Users],["Reports",ChartNoAxesCombined]]:[]),...(role==="Verification Officer"?[["Document Verification",ClipboardCheck]]:[]),...(role==="Scholarship Officer"?[["Review & Approval",ShieldCheck],["Disbursement",Wallet]]:[])]},{label:"Account",items:[["Notifications",Bell],["My Profile",UserRound]]}];

//   const changeApp = (id, status, remarks, extraDocs=[]) => {
//     setApps(old=>old.map(a=>a.id===id?{...a,status,remarks:remarks||a.remarks,docs:[...(a.docs||[]),...extraDocs]}:a));
//     const app=apps.find(a=>a.id===id);
//     if(app) notify("Application updated",`${id} status changed to ${status}.`);
//     setActiveApp(null);
//   };

//   const openApplyModal = (scheme) => {
//     if (appliedSchemeIds.has(scheme.id)) {
//       showToast("You have already submitted an application for this scheme.");
//       return;
//     }
//     setUploaded([]);
//     setApplicationForm({purpose:"",declaration:false});
//     setApplyScheme(scheme);
//   };

//   const submitApplication = e => {
//     e.preventDefault();
//     if (!uploaded.length) {
//       showToast("Please upload at least one supporting document before submitting.");
//       return;
//     }
//     if (!applicationForm.declaration) {
//       showToast("Please accept the declaration before submitting.");
//       return;
//     }
//     const newApp = {
//       id: `APP-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`,
//       student: profile.name || user.name,
//       studentEmail: user.email,
//       scheme: applyScheme.name,
//       schemeId: applyScheme.id,
//       date: new Date().toISOString().slice(0, 10),
//       status: "Submitted",
//       docs: uploaded.map(f => f.name),
//       remarks: "Application submitted successfully. Awaiting verification.",
//       amount: applyScheme.amount
//     };
//     setApps(a => [newApp, ...a]);
//     notify("Application submitted", `Your application ${newApp.id} has been submitted.`);
//     setApplyScheme(null);
//     setUploaded([]);
//     setApplicationForm({ purpose: "", declaration: false });
//     setPage("My Applications");
//   };

//   const saveScheme = e => {
//     e.preventDefault();
//     const item={...schemeForm,id:editingScheme?.id||Date.now(),amount:Number(schemeForm.amount),income:Number(schemeForm.income),marks:Number(schemeForm.marks),deadline:schemeForm.deadline||"2027-03-31",type:schemeForm.type||"Scholarship"};
//     setSchemes(old=>editingScheme?old.map(s=>s.id===editingScheme.id?item:s):[item,...old]);
//     setSchemeModal(false);
//     setEditingScheme(null);
//     notify("Scheme saved","Scholarship scheme details have been saved.");
//   };

//   const sendBotQuestion = (questionText) => {
//     const q = questionText.trim();
//     if(!q) return;
//     let answer="I can help with scholarship discovery, eligibility, documents, application tracking and deadlines. Please ask a question about one of these topics.";
//     if(/eligib|qualif|eligible/i.test(q)) answer=`Based on your profile (${profile.level || "Not set"}, ${profile.marks || 0}% marks, ${money(profile.income)} annual income), ${eligibleSchemes.length} scheme(s) currently match your eligibility criteria.`;
//     else if(/document|upload|certificate/i.test(q)) answer="Common required documents include: ST/Caste Certificate, Income Certificate, Aadhaar Card, Previous-Year Marks Card, Bonafide Certificate, and Bank Passbook.";
//     else if(/status|track|application/i.test(q)) answer=`You currently have ${myApps.length} application(s): ${myApps.map(a=>`${a.id} (${a.status})`).join(", ") || "None submitted yet"}. Visit My Applications for full details.`;
//     else if(/deadline|last date|date/i.test(q)) answer=`Upcoming deadlines: ${schemes.slice().sort((a,b)=>a.deadline.localeCompare(b.deadline)).slice(0,3).map(s=>`${s.name} (${dateFmt(s.deadline)})`).join(" · ")}.`;
//     else if(/recommend|scholarship|scheme/i.test(q)) answer=`You have ${eligibleSchemes.length} recommended matches! Open AI Recommendations from the sidebar to review and apply directly.`;
//     setChat(c=>[...c,{from:"user",text:q},{from:"bot",text:answer}]);
//     setChatInput("");
//   };

//   const askBot = e => {
//     e.preventDefault();
//     sendBotQuestion(chatInput);
//   };

//   if(!user) return <AuthScreen authForm={authForm} setAuthForm={setAuthForm} authMode={authMode} setAuthMode={setAuthMode} authError={authError} setAuthError={setAuthError} onSubmit={handleAuthSubmit} toast={toast}/>;

//   const go = p => {setPage(p);setSidebar(false);setSelectedScheme(null);setActiveApp(null);setShowNotifications(false);};
//   const addToUploaded = e => setUploaded(v=>[...v,...Array.from(e.target.files||[])]);

//   const activeList = isStudent ? myApps : apps;
//   const stats = [
//     {label:"Available schemes",value:schemes.length,icon:GraduationCap,tone:"green"},
//     {label:isStudent?"My applications":"Total applications",value:activeList.length,icon:FileText,tone:"blue"},
//     {label:"Approved / Disbursed",value:activeList.filter(a=>a.status==="Approved"||a.status==="Disbursed").length,icon:CheckCircle2,tone:"amber"},
//     {label:"Under review",value:activeList.filter(a=>a.status==="Under Review"||a.status==="Submitted").length,icon:Clock3,tone:"purple"}
//   ];

//   const mobileTabs = isStudent
//     ? [["Dashboard",LayoutDashboard,"Home"],["Scholarships",GraduationCap,"Schemes"],["My Applications",FileText,"Apps"],["AI Assistant",MessageCircle,"ScholarAI"]]
//     : [["Dashboard",LayoutDashboard,"Home"],["Applications",FileText,"Apps"],["Notifications",Bell,"Alerts"],["My Profile",UserRound,"Profile"]];

//   return <div className="app-shell">
//     <aside className={`sidebar ${sidebar?"open":""}`}>
//       <div className="brand">
//         <div className="brand-mark"><GraduationCap size={22}/></div>
//         <div><b>TribalScholar <span>AI</span></b><small>Scholarship Portal</small></div>
//         <button className="icon-btn mobile-close" onClick={()=>setSidebar(false)} aria-label="Close menu"><X size={18}/></button>
//       </div>

//       <div className="sidebar-scroll">
//         <div className="workspace-label">WORKSPACE</div>
//         {nav.map(group=><div className="nav-group" key={group.label}>
//           <div className="nav-caption">{group.label}</div>
//           {group.items.map(([label,Icon])=><button key={label} onClick={()=>go(label)} className={`nav-link ${page===label?"active":""}`}>
//             <Icon size={18}/><span>{label}</span>
//             {label==="Notifications"&&unread>0&&<i className="nav-count">{unread}</i>}
//           </button>)}
//         </div>)}
//       </div>

//       <div className="sidebar-bottom">
//         <div className="help-card">
//           <div className="help-icon"><CircleHelp size={18}/></div>
//           <b>Need help?</b>
//           <p>Get guidance with your scholarship application.</p>
//           <button onClick={()=>go(isStudent?"AI Assistant":"Notifications")}>Get assistance <ArrowUpRight size={14}/></button>
//         </div>

//         <div className="user-mini">
//           <div className="avatar">{initials(user.name)}</div>
//           <div className="user-mini-text"><b>{user.name}</b><small>{user.role}</small></div>
//         </div>

//         <button className="logout-sidebar-btn" onClick={()=>setLogoutConfirm(true)}>
//           <LogOut size={16}/><span>Logout</span>
//         </button>
//       </div>
//     </aside>

//     {sidebar&&<div className="sidebar-scrim" onClick={()=>setSidebar(false)}/>}

//     <main className="main-area">
//       <header className="topbar">
//         <div className="top-left">
//           <button className="icon-btn menu-btn" onClick={()=>setSidebar(true)} aria-label="Open menu"><Menu size={20}/></button>
//           <div className="breadcrumb"><span className="hide-xs">Workspace</span> <ChevronRight size={14} className="hide-xs"/> <b>{page}</b></div>
//         </div>
//         <div className="top-actions">
//           <div className="role-pill"><span className="online-dot"/>{user.role}</div>
//           <div className="notif-anchor">
//             <button className="icon-btn notification-btn" onClick={()=>setShowNotifications(v=>!v)} aria-label="Notifications">
//               <Bell size={19}/>{unread>0&&<i/>}
//             </button>
//             {showNotifications&&<div className="notification-pop">
//               <div className="pop-head"><b>Notifications ({unread})</b><button onClick={()=>setNotifications(n=>n.map(x=>({...x,read:true})))}>Mark all read</button></div>
//               {notifications.slice(0,4).map(n=><div className={`pop-notice ${n.read?"":"unread"}`} key={n.id}>
//                 <b>{n.title}</b><p>{n.body}</p><small>{n.time}</small>
//               </div>)}
//               <button className="text-button full-link" onClick={()=>go("Notifications")}>View all notifications</button>
//             </div>}
//           </div>
//           <button className="top-avatar" onClick={()=>go("My Profile")} title="My Profile">{initials(user.name)}</button>
//           <button className="btn-logout-top" onClick={()=>setLogoutConfirm(true)} title="Logout">
//             <LogOut size={16}/><span className="hide-sm">Logout</span>
//           </button>
//         </div>
//       </header>

//       <div className="page-wrap">
//         {page==="Dashboard"&&<Dashboard user={user} stats={stats} apps={activeList} schemes={schemes} eligible={eligibleSchemes} role={role} go={go} setActiveApp={setActiveApp}/>}
//         {page==="Scholarships"&&<Scholarships schemes={filteredSchemes} search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} levelFilter={levelFilter} setLevelFilter={setLevelFilter} onView={setSelectedScheme} onApply={openApplyModal} isStudent={isStudent} appliedIds={appliedSchemeIds}/>}
//         {page==="AI Recommendations"&&<Recommendations schemes={eligibleSchemes} profile={profile} onView={setSelectedScheme} onApply={openApplyModal} appliedIds={appliedSchemeIds}/>}
//         {page==="My Applications"&&<Applications apps={myApps} onView={setActiveApp}/>}
//         {page==="Applications"&&<Applications apps={apps} onView={setActiveApp} admin/>}
//         {page==="Document Verification"&&<Applications apps={apps.filter(a=>["Submitted","Under Review","Correction Required"].includes(a.status))} onView={setActiveApp} admin/>}
//         {page==="Review & Approval"&&<Applications apps={apps.filter(a=>["Under Review","Submitted","Verified"].includes(a.status))} onView={setActiveApp} admin/>}
//         {page==="Disbursement"&&<Disbursement apps={apps} onChange={changeApp}/>}
//         {page==="My Profile"&&<Profile profile={profile} setProfile={setProfile} editing={profileEdit} setEditing={setProfileEdit} onSave={()=>{setProfileEdit(false);setUsers(u=>u.map(x=>x.email===user.email?{...x,...profile}:x));setUser(u=>({...u,...profile}));notify("Profile updated","Your profile details have been saved locally.");}}/>}
//         {page==="AI Assistant"&&<Assistant chat={chat} chatInput={chatInput} setChatInput={setChatInput} onSubmit={askBot} onQuickAsk={sendBotQuestion}/>}
//         {page==="Notifications"&&<Notifications notifications={notifications} setNotifications={setNotifications}/>}
//         {page==="Scholarship Management"&&<SchemeManagement schemes={schemes} onAdd={()=>{setSchemeForm({name:"",provider:"",level:"Undergraduate",amount:0,income:300000,marks:50,deadline:"2027-03-31",type:"Scholarship",description:"",course:"All courses"});setEditingScheme(null);setSchemeModal(true);}} onEdit={s=>{setSchemeForm(s);setEditingScheme(s);setSchemeModal(true);}} onDelete={id=>{setSchemes(s=>s.filter(x=>x.id!==id));notify("Scheme deleted","The scheme was removed from this browser demo.");}}/>}
//         {page==="User Management"&&<UserManagement users={users} setUsers={setUsers} onToast={showToast}/>}
//         {page==="Reports"&&<Reports apps={apps} schemes={schemes}/>}
//       </div>

//       <footer className="footer">
//         <span>© 2026 TribalScholar AI · SIH26239</span>
//         <div className="footer-links">
//           {/* <button className="text-button" onClick={resetDemoData}><RotateCcw size={13}/> Reset Demo Data</button> */}
//           <button className="text-button danger-txt" onClick={()=>setLogoutConfirm(true)}><LogOut size={13}/> Sign Out</button>
//         </div>
//       </footer>
//     </main>

//     {/* Mobile Bottom Navigation */}
//     <nav className="mobile-bottom-nav">
//       {mobileTabs.map(([target,Icon,shortLabel])=><button key={target} className={page===target?"active":""} onClick={()=>go(target)}>
//         <Icon size={18}/><span>{shortLabel}</span>
//       </button>)}
//       <button onClick={()=>setLogoutConfirm(true)} className="mobile-logout-tab">
//         <LogOut size={18}/><span>Logout</span>
//       </button>
//     </nav>

//     {/* Modals */}
//     {selectedScheme&&<Modal title="Scholarship details" onClose={()=>setSelectedScheme(null)}>
//       <SchemeDetails scheme={selectedScheme} profile={profile} onApply={()=>{const s=selectedScheme;setSelectedScheme(null);openApplyModal(s);}} isStudent={isStudent} alreadyApplied={appliedSchemeIds.has(selectedScheme.id)}/>
//     </Modal>}

//     {applyScheme&&<Modal title="Scholarship application" onClose={()=>setApplyScheme(null)} wide>
//       <form onSubmit={submitApplication} className="form-stack">
//         <div className="apply-summary">
//           <div className="scheme-icon"><GraduationCap/></div>
//           <div><b>{applyScheme.name}</b><small>{money(applyScheme.amount)} · Deadline {dateFmt(applyScheme.deadline)}</small></div>
//         </div>
//         <div className="form-grid">
//           <Field label="Student name"><input required placeholder="Your full name" value={profile.name||""} onChange={e=>setProfile(p=>({...p,name:e.target.value}))}/></Field>
//           <Field label="Email"><input value={user.email} readOnly/></Field>
//           <Field label="Institution"><input required placeholder="Enter institution name" value={profile.institution||""} onChange={e=>setProfile(p=>({...p,institution:e.target.value}))}/></Field>
//           <Field label="Course"><input required placeholder="Enter course / branch" value={profile.course||""} onChange={e=>setProfile(p=>({...p,course:e.target.value}))}/></Field>
//         </div>
//         <Field label="Purpose / Statement">
//           <textarea rows="3" placeholder="Briefly explain why you are applying..." value={applicationForm.purpose} onChange={e=>setApplicationForm(f=>({...f,purpose:e.target.value}))}/>
//         </Field>
//         <Field label="Upload supporting documents *">
//           <label className="upload-zone">
//             <Upload size={22}/><b>Click to upload documents</b>
//             <small>At least 1 file required (PDF, JPG or PNG) · Stored locally in browser demo</small>
//             <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={addToUploaded}/>
//           </label>
//           {uploaded.length>0&&<div className="file-list">{uploaded.map((f,i)=><div key={i}><FileText size={15}/><span>{f.name}</span><button type="button" onClick={()=>setUploaded(v=>v.filter((_,j)=>i!==j))}><X size={14}/></button></div>)}</div>}
//         </Field>
//         <label className="check-row">
//           <input type="checkbox" checked={applicationForm.declaration} onChange={e=>setApplicationForm(f=>({...f,declaration:e.target.checked}))}/>
//           <span>I declare that the information provided is true and correct.</span>
//         </label>
//         <div className="modal-actions">
//           <button type="button" className="btn secondary" onClick={()=>setApplyScheme(null)}>Cancel</button>
//           <button className="btn primary" type="submit">Submit application <ArrowUpRight size={16}/></button>
//         </div>
//       </form>
//     </Modal>}

//     {activeApp&&<Modal title={`Application ${activeApp.id}`} onClose={()=>setActiveApp(null)} wide>
//       <ApplicationDetail app={activeApp} role={role} onChange={changeApp}/>
//     </Modal>}

//     {schemeModal&&<Modal title={editingScheme?"Edit scholarship scheme":"Add scholarship scheme"} onClose={()=>setSchemeModal(false)} wide>
//       <form className="form-stack" onSubmit={saveScheme}>
//         <div className="form-grid">
//           <Field label="Scheme name"><input required value={schemeForm.name||""} onChange={e=>setSchemeForm(f=>({...f,name:e.target.value}))}/></Field>
//           <Field label="Provider"><input required value={schemeForm.provider||""} onChange={e=>setSchemeForm(f=>({...f,provider:e.target.value}))}/></Field>
//           <Field label="Education level"><select value={schemeForm.level||"Undergraduate"} onChange={e=>setSchemeForm(f=>({...f,level:e.target.value}))}>{["School","Undergraduate","Postgraduate","Research","All"].map(x=><option key={x}>{x}</option>)}</select></Field>
//           <Field label="Type"><select value={schemeForm.type||"Scholarship"} onChange={e=>setSchemeForm(f=>({...f,type:e.target.value}))}><option>Scholarship</option><option>Fellowship</option></select></Field>
//           <Field label="Award amount (₹)"><input type="number" required value={schemeForm.amount||""} onChange={e=>setSchemeForm(f=>({...f,amount:e.target.value}))}/></Field>
//           <Field label="Annual income limit (₹)"><input type="number" value={schemeForm.income||""} onChange={e=>setSchemeForm(f=>({...f,income:e.target.value}))}/></Field>
//           <Field label="Minimum marks (%)"><input type="number" value={schemeForm.marks||""} onChange={e=>setSchemeForm(f=>({...f,marks:e.target.value}))}/></Field>
//           <Field label="Application deadline"><input type="date" value={schemeForm.deadline||""} onChange={e=>setSchemeForm(f=>({...f,deadline:e.target.value}))}/></Field>
//         </div>
//         <Field label="Description"><textarea rows="3" value={schemeForm.description||""} onChange={e=>setSchemeForm(f=>({...f,description:e.target.value}))}/></Field>
//         <div className="modal-actions">
//           <button type="button" className="btn secondary" onClick={()=>setSchemeModal(false)}>Cancel</button>
//           <button className="btn primary" type="submit">Save scheme</button>
//         </div>
//       </form>
//     </Modal>}

//     {logoutConfirm&&<Modal title="Confirm Logout" onClose={()=>setLogoutConfirm(false)}>
//       <div className="detail-content">
//         <p className="detail-description">Are you sure you want to sign out of <b>{user.name}</b> ({user.role})? Your local demo changes are saved in this browser.</p>
//         <div className="modal-actions">
//           <button className="btn secondary" onClick={()=>setLogoutConfirm(false)}>Stay signed in</button>
//           <button className="btn danger" onClick={confirmLogout}><LogOut size={16}/> Yes, Logout</button>
//         </div>
//       </div>
//     </Modal>}

//     {toast&&<div className="toast"><CheckCircle2 size={17}/><span>{toast}</span></div>}
//   </div>;
// }

// function AuthScreen({authForm,setAuthForm,authMode,setAuthMode,authError,setAuthError,onSubmit,toast}) {
//   const quickFill = (email, password, role) => {
//     setAuthError("");
//     setAuthForm(f=>({...f, email, password, confirmPassword: password, role}));
//   };
//   const switchMode = (nextMode) => {
//     setAuthError("");
//     setAuthMode(nextMode);
//     setAuthForm(f=>({...f, password:"", confirmPassword:""}));
//   };

//   return <div className="auth-page">
//     <div className="auth-left">
//       <div className="auth-brand"><div className="brand-mark"><GraduationCap/></div><div><b>TribalScholar <span>AI</span></b><small>Scholarship & Fellowship Portal</small></div></div>
//       <div className="auth-hero">
//         <div className="eyebrow light"><Sparkles size={14}/> EMPOWERING EDUCATION</div>
//         <h1>Your future.<br/><em>Your opportunity.</em></h1>
//         <p>A smarter way to discover scholarships, manage applications and move closer to your educational goals.</p>
//         <div className="auth-feature"><span><CheckCircle2/></span><div><b>Find opportunities that fit you</b><small>Personalized scholarship recommendations</small></div></div>
//         <div className="auth-feature"><span><ShieldCheck/></span><div><b>One place for your applications</b><small>Secure and transparent application tracking</small></div></div>
//       </div>
//       <div className="auth-left-foot">Designed to support Scheduled Tribe students</div>
//     </div>

//     <div className="auth-right">
//       <form className="auth-card" onSubmit={onSubmit}>
//         <div className="auth-mobile-mark"><GraduationCap/></div>
//         <div className="eyebrow">WELCOME TO TRIBALSCHOLAR</div>
//         <h2>{authMode==="login"?"Sign in to your account":"Create your account"}</h2>
//         <p className="muted">{authMode==="login"?"Access scholarships and manage your applications.":"Register a fresh account and fill in your own details."}</p>

//         {authError&&<div className="auth-error"><AlertCircle size={16}/><span>{authError}</span></div>}

//         {authMode==="register"&&<Field label="Full name"><input required placeholder="Enter your full name" value={authForm.name} onChange={e=>{setAuthError("");setAuthForm(f=>({...f,name:e.target.value}))}}/></Field>}
//         <Field label="Email address"><input type="email" required placeholder="you@example.com" value={authForm.email} onChange={e=>{setAuthError("");setAuthForm(f=>({...f,email:e.target.value}))}}/></Field>
//         <Field label="Password"><input type="password" required placeholder={authMode==="register"?"At least 6 characters":"Enter your password"} value={authForm.password} onChange={e=>{setAuthError("");setAuthForm(f=>({...f,password:e.target.value}))}}/></Field>
//         {authMode==="register"&&<Field label="Confirm password"><input type="password" required placeholder="Re-enter your password" value={authForm.confirmPassword} onChange={e=>{setAuthError("");setAuthForm(f=>({...f,confirmPassword:e.target.value}))}}/></Field>}
//         <Field label="Account role"><select value={authForm.role} onChange={e=>{setAuthError("");setAuthForm(f=>({...f,role:e.target.value}))}}><option>Student</option><option>Administrator</option><option>Verification Officer</option><option>Scholarship Officer</option></select></Field>

//         <button className="btn primary full" type="submit">{authMode==="login"?"Sign in":"Create account"} <ArrowUpRight size={17}/></button>
//         <div className="auth-switch">{authMode==="login"?"New to TribalScholar?":"Already have an account?"} <button type="button" onClick={()=>switchMode(authMode==="login"?"register":"login")}>{authMode==="login"?"Create account":"Sign in"}</button></div>

//         {/* {authMode==="login"&&<div className="demo-box">
//           <b>Quick-fill demo accounts</b>
//           <div className="demo-pills">
//             <button type="button" className={`demo-pill ${authForm.role==="Student"?"selected":""}`} onClick={()=>quickFill("aarav@example.com","demo123","Student")}>Student</button>
//             <button type="button" className={`demo-pill ${authForm.role==="Administrator"?"selected":""}`} onClick={()=>quickFill("admin@tribal.gov.in","admin123","Administrator")}>Admin</button>
//             <button type="button" className={`demo-pill ${authForm.role==="Verification Officer"?"selected":""}`} onClick={()=>quickFill("verify@tribal.gov.in","verify123","Verification Officer")}>Verifier</button>
//             <button type="button" className={`demo-pill ${authForm.role==="Scholarship Officer"?"selected":""}`} onClick={()=>quickFill("officer@tribal.gov.in","officer123","Scholarship Officer")}>Officer</button>
//           </div>
//           <small>Demo passwords: Student <code>demo123</code> · Admin <code>admin123</code> · Verifier <code>verify123</code> · Officer <code>officer123</code></small>
//         </div>} */}
//       </form>
//     </div>
//     {toast&&<div className="toast"><CheckCircle2 size={17}/><span>{toast}</span></div>}
//   </div>;
// }

// function Field({label,children}) {return <label className="field"><span>{label}</span>{children}</label>;}
// function SectionTitle({eyebrow,title,description,action}) {return <div className="section-title"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description&&<p>{description}</p>}</div>{action}</div>;}
// function Status({value}) {let cls=value==="Approved"||value==="Disbursed"||value==="Verified"?"success":value==="Rejected"?"danger":value==="Correction Required"?"warning":"info";return <span className={`status ${cls}`}><i/>{value}</span>;}

// function Dashboard({user,stats,apps,schemes,eligible,role,go,setActiveApp}) {
//   const isStudent=role==="Student";
//   return <>
//     <div className="welcome-banner">
//       <div>
//         <div className="eyebrow light">YOUR SCHOLARSHIP JOURNEY</div>
//         <h1>{isStudent?`Welcome back, ${user.name.split(" ")[0]}!`:`Welcome, ${role}`}</h1>
//         <p>{isStudent?"Discover opportunities, track your applications and take the next step in your education.":"Manage scholarship applications and keep the process moving smoothly."}</p>
//         <div className="banner-actions">
//           <button className="btn white" onClick={()=>go(isStudent?"Scholarships":"Applications")}>{isStudent?"Explore scholarships":"View applications"} <ArrowUpRight size={16}/></button>
//           <button className="banner-link" onClick={()=>go(isStudent?"AI Recommendations":"Reports")}>{isStudent?"View AI matches":"View reports"} <ChevronRight size={15}/></button>
//         </div>
//       </div>
//       <div className="banner-art"><div className="art-circle"><GraduationCap size={68}/></div><div className="art-spark s1">✦</div><div className="art-spark s2">✧</div></div>
//     </div>

//     <SectionTitle eyebrow="OVERVIEW" title="Your dashboard" description="Here's what's happening with your scholarship journey."/>
//     <div className="stats-grid">{stats.map(s=><div className="stat-card" key={s.label}>
//       <div className={`stat-icon ${s.tone}`}><s.icon size={20}/></div>
//       <div className="stat-number">{s.value}</div>
//       <div className="stat-label">{s.label}</div>
//       <div className="stat-foot">Updated just now</div>
//     </div>)}</div>

//     <div className="dashboard-grid">
//       <div className="panel">
//         <div className="panel-head">
//           <div><h3>{isStudent?"Recent applications":"Application queue"}</h3><p>{isStudent?"Keep an eye on your application progress.":"Latest applications submitted to the portal."}</p></div>
//           <button className="text-button" onClick={()=>go(isStudent?"My Applications":"Applications")}>View all <ChevronRight size={15}/></button>
//         </div>
//         {apps.length?<div className="table-wrap"><table><thead><tr><th>APPLICATION</th><th>SCHEME</th><th>STATUS</th><th/></tr></thead><tbody>{apps.slice(0,4).map(a=><tr key={a.id} onClick={()=>setActiveApp(a)} className="clickable-row">
//           <td><b>{a.id}</b><small>{dateFmt(a.date)}</small></td>
//           <td className="scheme-cell">{a.scheme}</td>
//           <td><Status value={a.status}/></td>
//           <td><button className="icon-btn small" aria-label="View"><Eye size={16}/></button></td>
//         </tr>)}</tbody></table></div>:<Empty title="No applications yet" text="Explore scholarships and submit your first application." action={()=>go("Scholarships")}/>}
//       </div>

//       <div className="panel ai-panel">
//         <div className="ai-panel-icon"><Sparkles/></div>
//         <div className="eyebrow">POWERED BY SCHOLARAI</div>
//         <h3>Find your best-fit scholarship</h3>
//         <p>Get matched with schemes based on your academic profile, education level and family income.</p>
//         <div className="match-count"><b>{eligible.length}</b><span>potential matches for your profile</span></div>
//         <button className="btn primary full" onClick={()=>go(isStudent?"AI Recommendations":"Reports")}>{isStudent?"Explore recommendations":"Open analytics"} <ArrowUpRight size={16}/></button>
//       </div>
//     </div>

//     <div className="panel deadline-panel">
//       <div className="panel-head"><div><h3>Upcoming scholarship deadlines</h3><p>Stay ahead of important dates.</p></div><button className="text-button" onClick={()=>go("Scholarships")}>All schemes <ChevronRight size={15}/></button></div>
//       <div className="deadline-list">{schemes.slice().sort((a,b)=>a.deadline.localeCompare(b.deadline)).slice(0,3).map(s=><div className="deadline-item" key={s.id}>
//         <div className="date-box"><b>{new Date(s.deadline+"T00:00:00").getDate()}</b><small>{new Date(s.deadline+"T00:00:00").toLocaleDateString("en-IN",{month:"short"})}</small></div>
//         <div className="deadline-info"><b>{s.name}</b><small>{s.provider}</small></div>
//         <span className="amount">{money(s.amount)}</span>
//       </div>)}</div>
//     </div>
//   </>;
// }

// function Scholarships({schemes,search,setSearch,filter,setFilter,levelFilter,setLevelFilter,onView,onApply,isStudent,appliedIds}) {
//   return <>
//     <SectionTitle eyebrow="DISCOVER OPPORTUNITIES" title="Scholarships & fellowships" description="Explore financial assistance opportunities for your education."/>
//     <div className="search-toolbar">
//       <div className="search-box"><Search size={18}/><input placeholder="Search scholarships, providers..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
//       <div className="filter-group">
//         <div className="filter-box"><Filter size={16}/><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="All">All Types</option><option>Scholarship</option><option>Fellowship</option></select></div>
//         <div className="filter-box"><GraduationCap size={16}/><select value={levelFilter} onChange={e=>setLevelFilter(e.target.value)}><option value="All">All Levels</option><option>School</option><option>Undergraduate</option><option>Postgraduate</option><option>Research</option></select></div>
//       </div>
//     </div>
//     <div className="result-line">{schemes.length} opportunities found <span>· Updated scheme directory</span></div>
//     <div className="scheme-grid">{schemes.map(s=><SchemeCard key={s.id} scheme={s} onView={()=>onView(s)} onApply={()=>onApply(s)} isStudent={isStudent} alreadyApplied={appliedIds.has(s.id)}/>)}</div>
//     {!schemes.length&&<Empty title="No scholarships found" text="Try clearing your search or changing filters."/>}
//   </>;
// }

// function SchemeCard({scheme,onView,onApply,isStudent,alreadyApplied}) {
//   return <div className="scheme-card">
//     <div className="scheme-card-top">
//       <div className="scheme-icon"><GraduationCap size={21}/></div>
//       <div className="tag-cluster">
//         {alreadyApplied&&<span className="applied-tag"><Check size={12}/> Applied</span>}
//         <span className="type-tag">{scheme.type}</span>
//       </div>
//     </div>
//     <div className="scheme-provider">{scheme.provider}</div>
//     <h3>{scheme.name}</h3>
//     <p>{scheme.description}</p>
//     <div className="scheme-meta">
//       <div><small>AWARD AMOUNT</small><b>{money(scheme.amount)}</b></div>
//       <div><small>DEADLINE</small><b>{dateFmt(scheme.deadline)}</b></div>
//     </div>
//     <div className="scheme-tags"><span>{scheme.level}</span><span>{scheme.course}</span><span>Min {scheme.marks}%</span></div>
//     <div className="scheme-card-actions">
//       <button className="btn secondary" onClick={onView}>View details</button>
//       {isStudent&&<button className="btn primary" disabled={alreadyApplied} onClick={onApply}>{alreadyApplied?"Submitted":"Apply now"} {!alreadyApplied&&<ArrowUpRight size={15}/>}</button>}
//     </div>
//   </div>;
// }

// function SchemeDetails({scheme,profile,onApply,isStudent,alreadyApplied}) {
//   const eligible=Number(profile.income||0)<=scheme.income&&Number(profile.marks||0)>=scheme.marks&&(scheme.level===profile.level||scheme.level==="All");
//   return <div className="detail-content">
//     <div className="detail-hero"><div className="scheme-icon large"><GraduationCap size={27}/></div><div><span className="type-tag">{scheme.type}</span><h2>{scheme.name}</h2><p>{scheme.provider}</p></div></div>
//     <p className="detail-description">{scheme.description}</p>
//     <div className="detail-stats"><div><small>AWARD AMOUNT</small><b>{money(scheme.amount)}</b></div><div><small>APPLICATION DEADLINE</small><b>{dateFmt(scheme.deadline)}</b></div><div><small>EDUCATION LEVEL</small><b>{scheme.level}</b></div></div>
//     <h4>Eligibility criteria</h4>
//     <ul className="criteria-list"><li>Minimum academic marks: {scheme.marks}%</li><li>Annual family income limit: {money(scheme.income)}</li><li>Eligible course: {scheme.course}</li><li>Category: Scheduled Tribe (ST)</li></ul>
//     <div className={`eligibility-note ${eligible?"good":"caution"}`}>{eligible?<CheckCircle2/>:<AlertCircle/>}<span><b>{eligible?"You appear to meet the basic criteria":"Some criteria may not match"}</b><small>This is a preliminary check. Official verification determines final eligibility.</small></span></div>
//     {isStudent&&<button className="btn primary full" disabled={alreadyApplied} onClick={onApply}>{alreadyApplied?"Application Already Submitted":"Start application"} {!alreadyApplied&&<ArrowUpRight size={16}/>}</button>}
//   </div>;
// }

// function Recommendations({schemes,profile,onView,onApply,appliedIds}) {
//   return <>
//     <SectionTitle eyebrow="PERSONALIZED FOR YOU" title="AI scholarship recommendations" description="Potential matches based on your profile and eligibility rules."/>
//     <div className="recommend-banner"><div className="recommend-icon"><Sparkles size={25}/></div><div><b>Your profile has been analyzed</b><p>Education level: {profile.level || "Not set"} · Marks: {profile.marks || 0}% · Annual family income: {money(profile.income)}</p></div><span className="match-pill">{schemes.length} matches</span></div>
//     <div className="scheme-grid">{schemes.map((s,i)=><div className="recommend-card" key={s.id}><div className="match-top"><span><Sparkles size={14}/> AI MATCH</span><b>{Math.max(76,98-i*6)}% match</b></div><SchemeCard scheme={s} onView={()=>onView(s)} onApply={()=>onApply(s)} isStudent alreadyApplied={appliedIds.has(s.id)}/></div>)}</div>
//     {!schemes.length&&<Empty title="No matching schemes yet" text="Update your education level, marks, and annual income in My Profile to see matching schemes."/>}
//     <p className="disclaimer"><AlertCircle size={15}/> Recommendations are illustrative and based on profile rules. Always verify official scheme guidelines.</p>
//   </>;
// }

// function Applications({apps,onView,admin=false}) {
//   return <>
//     <SectionTitle eyebrow={admin?"APPLICATION WORKSPACE":"YOUR ACTIVITY"} title={admin?"Manage applications":"My applications"} description={admin?"Review submitted applications and take the next action.":"Track the progress of your scholarship applications."}/>
//     <div className="panel">
//       <div className="panel-head"><div><h3>{apps.length} application(s)</h3><p>Click an application to view details and available actions.</p></div><span className="type-tag">Live workspace</span></div>
//       {apps.length?<div className="table-wrap"><table><thead><tr>{admin&&<th>STUDENT</th>}<th>APPLICATION ID</th><th>SCHOLARSHIP</th><th>SUBMITTED</th><th>AMOUNT</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{apps.map(a=><tr key={a.id} onClick={()=>onView(a)} className="clickable-row">
//         {admin&&<td><b>{a.student}</b><small>{a.studentEmail}</small></td>}
//         <td><b>{a.id}</b></td>
//         <td className="scheme-cell">{a.scheme}</td>
//         <td>{dateFmt(a.date)}</td>
//         <td>{money(a.amount)}</td>
//         <td><Status value={a.status}/></td>
//         <td><button className="btn tiny secondary">Review <ChevronRight size={14}/></button></td>
//       </tr>)}</tbody></table></div>:<Empty title="No applications to show" text="Applications will appear here after submission."/>}
//     </div>
//   </>;
// }

// function ApplicationDetail({app,role,onChange}) {
//   const [remarks,setRemarks]=useState(app.remarks||"");
//   const [reuploadDocs,setReuploadDocs]=useState([]);
//   const canVerify=role==="Verification Officer"||role==="Administrator";
//   const canApprove=role==="Scholarship Officer"||role==="Administrator";
//   const isStudentCorrection = role==="Student" && app.status==="Correction Required";

//   return <div className="detail-content">
//     <div className="application-head"><div><span className="eyebrow">APPLICATION REFERENCE</span><h2>{app.id}</h2><p>{app.scheme}</p></div><Status value={app.status}/></div>
//     <div className="detail-stats"><div><small>STUDENT</small><b>{app.student}</b></div><div><small>SUBMITTED ON</small><b>{dateFmt(app.date)}</b></div><div><small>AWARD AMOUNT</small><b>{money(app.amount)}</b></div></div>
//     <h4>Submitted documents</h4>
//     <div className="document-list">{(app.docs||[]).length?app.docs.map((d,i)=><div key={i}><FileText size={17}/><span>{d}</span><span className="doc-label">Uploaded</span></div>):<p className="muted">No documents uploaded in this application.</p>}</div>
//     <div className="current-remarks"><b>Officer remarks</b><p>{app.remarks||"No remarks available."}</p></div>

//     {isStudentCorrection && <div className="correction-box">
//       <b>Action Required: Upload Corrected Document</b>
//       <label className="upload-zone compact">
//         <Upload size={18}/><span>Select corrected file (PDF/JPG/PNG)</span>
//         <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={e=>setReuploadDocs(Array.from(e.target.files||[]))}/>
//       </label>
//       {reuploadDocs.length>0&&<div className="file-list">{reuploadDocs.map((f,i)=><div key={i}><FileCheck2 size={15}/><span>{f.name}</span></div>)}</div>}
//       <button className="btn primary full" disabled={!reuploadDocs.length} onClick={()=>onChange(app.id,"Under Review","Corrected documents uploaded by student.",reuploadDocs.map(f=>f.name))}>
//         Resubmit Application <ArrowUpRight size={15}/>
//       </button>
//     </div>}

//     {(canVerify||canApprove)&&<Field label="Update officer remarks"><textarea rows="3" value={remarks} onChange={e=>setRemarks(e.target.value)} placeholder="Add remarks or correction instructions..."/></Field>}
//     <div className="modal-actions wrap">
//       {canVerify&&<>
//         <button className="btn secondary" onClick={()=>onChange(app.id,"Correction Required",remarks||"Please upload corrected documents.")}>Request correction</button>
//         <button className="btn primary" onClick={()=>onChange(app.id,"Verified",remarks||"Documents verified successfully.")}><Check size={16}/> Mark verified</button>
//       </>}
//       {canApprove&&<>
//         <button className="btn danger-outline" onClick={()=>onChange(app.id,"Rejected",remarks||"Application rejected after review.")}>Reject</button>
//         <button className="btn primary" onClick={()=>onChange(app.id,"Approved",remarks||"Application approved.")}><Check size={16}/> Approve application</button>
//       </>}
//     </div>
//   </div>;
// }

// function Disbursement({apps,onChange}) {
//   const rows=apps.filter(a=>["Approved","Disbursed","Payment Pending"].includes(a.status));
//   return <>
//     <SectionTitle eyebrow="AWARD PROCESSING" title="Disbursement tracking" description="View approved awards and simulate payment status updates."/>
//     <div className="panel">
//       <div className="table-wrap"><table><thead><tr><th>APPLICATION</th><th>STUDENT</th><th>AWARD</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{rows.map(a=><tr key={a.id}>
//         <td><b>{a.id}</b></td><td>{a.student}</td><td>{money(a.amount)}</td><td><Status value={a.status}/></td>
//         <td><button className="btn tiny primary" disabled={a.status==="Disbursed"} onClick={()=>onChange(a.id,"Disbursed","Payment marked as successfully disbursed.")}>{a.status==="Disbursed"?"Disbursed":"Mark disbursed"}</button></td>
//       </tr>)}</tbody></table></div>
//       {!rows.length&&<Empty title="No approved awards" text="Approved applications will appear here."/>}
//     </div>
//     <p className="disclaimer"><AlertCircle size={15}/> Payment is simulated for demonstration. No real money is transferred.</p>
//   </>;
// }

// function Profile({profile,setProfile,editing,setEditing,onSave}) {
//   const fields=[["name","Full name"],["email","Email address"],["phone","Phone number"],["tribe","Community category"],["state","State"],["district","District"],["institution","Institution"],["course","Course"],["level","Education level"],["year","Current year"],["marks","Academic marks (%)"],["income","Annual family income (₹)"]];
//   return <>
//     <SectionTitle eyebrow="ACCOUNT SETTINGS" title="My profile" description="Keep your personal and academic details up to date." action={<button className="btn primary" onClick={()=>editing?onSave():setEditing(true)}>{editing?<><Check size={16}/> Save changes</>:<><Pencil size={15}/> Edit profile</>}</button>}/>
//     <div className="profile-layout">
//       <div className="profile-card">
//         <div className="profile-cover"/>
//         <div className="profile-avatar">{initials(profile.name)}</div>
//         <h3>{profile.name}</h3>
//         <p>{profile.email}</p>
//         <span className="type-tag">{profile.role || "Student"}</span>
//         <div className="profile-card-foot"><ShieldCheck size={16}/> Account Profile</div>
//       </div>
//       <div className="panel profile-form">
//         <div className="panel-head"><div><h3>Personal & academic details</h3><p>Information used for scholarship matching.</p></div></div>
//         <div className="form-grid">{fields.map(([key,label])=><Field label={label} key={key}>
//           {key==="level"?<select disabled={!editing} value={profile[key]||"Undergraduate"} onChange={e=>setProfile(p=>({...p,[key]:e.target.value}))}>{["School","Undergraduate","Postgraduate","Research"].map(x=><option key={x}>{x}</option>)}</select>
//           :<input disabled={!editing} type={["marks","income"].includes(key)?"number":"text"} placeholder={editing?`Enter ${label.toLowerCase()}`:"—"} value={profile[key]??""} onChange={e=>setProfile(p=>({...p,[key]:e.target.value}))}/>}
//         </Field>)}</div>
//       </div>
//     </div>
//   </>;
// }

// function Assistant({chat,chatInput,setChatInput,onSubmit,onQuickAsk}) {
//   return <>
//     <SectionTitle eyebrow="YOUR DIGITAL GUIDE" title="ScholarAI assistant" description="Ask questions about scholarship eligibility, documents, deadlines and applications."/>
//     <div className="chat-layout">
//       <div className="chat-info">
//         <div className="chat-bot-icon"><Bot size={30}/></div>
//         <h3>How can I help you?</h3>
//         <p>I'm your scholarship guidance assistant. Tap any suggested question to get an instant answer.</p>
//         <div className="suggestion-list">{["Am I eligible for scholarships?","What documents do I need?","How can I track my application?","What are the upcoming deadlines?"].map(q=><button key={q} onClick={()=>onQuickAsk(q)}><span>{q}</span><ChevronRight size={15}/></button>)}</div>
//         <small className="muted">Demo assistant · Instant profile-aware answers</small>
//       </div>
//       <div className="chat-window">
//         <div className="chat-head"><div className="bot-avatar"><Bot/></div><div><b>ScholarAI</b><small><i className="online-dot"/> Online · Ready to help</small></div></div>
//         <div className="chat-messages">{chat.map((m,i)=><div className={`chat-message ${m.from}`} key={i}><div className="chat-message-avatar">{m.from==="bot"?<Bot size={16}/>:<UserRound size={16}/>}</div><div className="bubble">{m.text}</div></div>)}</div>
//         <form className="chat-input" onSubmit={onSubmit}><input value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder="Ask ScholarAI a question..."/><button className="btn primary" aria-label="Send"><Send size={17}/></button></form>
//       </div>
//     </div>
//   </>;
// }

// function Notifications({notifications,setNotifications}) {
//   return <>
//     <SectionTitle eyebrow="UPDATES" title="Notifications" description="Stay informed about application updates, deadlines and important announcements." action={<button className="btn secondary" onClick={()=>setNotifications(n=>n.map(x=>({...x,read:true})))}>Mark all as read</button>}/>
//     <div className="panel notification-list">{notifications.map(n=><div className={`notification-row ${n.read?"":"unread"}`} key={n.id}>
//       <div className="notification-icon"><Bell size={18}/></div>
//       <div className="notification-copy"><b>{n.title}</b><p>{n.body}</p><small>{n.time}</small></div>
//       {!n.read&&<span className="new-dot"/>}
//       <button className="icon-btn small" title="Mark as read" onClick={()=>setNotifications(old=>old.map(x=>x.id===n.id?{...x,read:true}:x))}><Check size={16}/></button>
//     </div>)}{!notifications.length&&<Empty title="You're all caught up" text="New notifications will appear here."/>}</div>
//   </>;
// }

// function SchemeManagement({schemes,onAdd,onEdit,onDelete}) {
//   return <>
//     <SectionTitle eyebrow="ADMINISTRATION" title="Scholarship management" description="Create, update and maintain scholarship and fellowship schemes." action={<button className="btn primary" onClick={onAdd}><Plus size={17}/> Add scheme</button>}/>
//     <div className="panel"><div className="table-wrap"><table><thead><tr><th>SCHEME</th><th>PROVIDER</th><th>LEVEL</th><th>AMOUNT</th><th>DEADLINE</th><th>ACTIONS</th></tr></thead><tbody>{schemes.map(s=><tr key={s.id}>
//       <td><b>{s.name}</b><small>{s.type}</small></td><td>{s.provider}</td><td>{s.level}</td><td>{money(s.amount)}</td><td>{dateFmt(s.deadline)}</td>
//       <td><div className="inline-actions"><button className="icon-btn small" onClick={()=>onEdit(s)} title="Edit"><Pencil size={15}/></button><button className="icon-btn small danger-icon" onClick={()=>onDelete(s.id)} title="Delete"><Trash2 size={15}/></button></div></td>
//     </tr>)}</tbody></table></div></div>
//   </>;
// }

// function UserManagement({users,setUsers,onToast}) {
//   const updateRole = (email, newRole) => {
//     setUsers(old => old.map(u => u.email === email ? {...u, role: newRole} : u));
//     onToast(`Updated role for ${email}`);
//   };
//   return <>
//     <SectionTitle eyebrow="ADMINISTRATION" title="User management" description="Manage portal users and assign roles."/>
//     <div className="panel"><div className="table-wrap"><table><thead><tr><th>USER</th><th>EMAIL</th><th>PHONE</th><th>ROLE</th><th>ACCESS</th></tr></thead><tbody>{users.map(u=><tr key={u.email}>
//       <td><div className="user-table"><span className="avatar">{initials(u.name)}</span><b>{u.name}</b></div></td>
//       <td>{u.email}</td><td>{u.phone||"—"}</td>
//       <td>
//         <select className="inline-select" value={u.role} onChange={e=>updateRole(u.email, e.target.value)}>
//           <option>Student</option><option>Administrator</option><option>Verification Officer</option><option>Scholarship Officer</option>
//         </select>
//       </td>
//       <td><span className="status success"><i/>Active</span></td>
//     </tr>)}</tbody></table></div></div>
//   </>;
// }

// function Reports({apps,schemes}) {
//   const approved=apps.filter(a=>["Approved","Disbursed"].includes(a.status)).length;
//   const pending=apps.filter(a=>["Submitted","Under Review","Verified"].includes(a.status)).length;
//   const rejected=apps.filter(a=>a.status==="Rejected").length;
//   const total=apps.length;
//   return <>
//     <SectionTitle eyebrow="INSIGHTS & ANALYTICS" title="System reports" description="A quick overview of scholarship scheme and application activity."/>
//     <div className="stats-grid">
//       <div className="stat-card"><div className="stat-icon green"><FileText/></div><div className="stat-number">{total}</div><div className="stat-label">Total applications</div></div>
//       <div className="stat-card"><div className="stat-icon blue"><CheckCircle2/></div><div className="stat-number">{approved}</div><div className="stat-label">Approved / disbursed</div></div>
//       <div className="stat-card"><div className="stat-icon amber"><Clock3/></div><div className="stat-number">{pending}</div><div className="stat-label">Pending review</div></div>
//       <div className="stat-card"><div className="stat-icon purple"><XCircle/></div><div className="stat-number">{rejected}</div><div className="stat-label">Rejected</div></div>
//     </div>
//     <div className="report-grid">
//       <div className="panel">
//         <h3>Application status overview</h3><p className="muted">Distribution of portal applications.</p>
//         {[["Approved",approved,"#23845b"],["Pending review",pending,"#4778c8"],["Rejected",rejected,"#cf6666"],["Correction required",apps.filter(a=>a.status==="Correction Required").length,"#d59b42"]].map(([label,n,c])=><div className="bar-row" key={label}><div><span>{label}</span><b>{n}</b></div><div className="bar-track"><i style={{width:`${total?Math.max(n/total*100,n?6:0):0}%`,background:c}}/></div></div>)}
//       </div>
//       <div className="panel">
//         <h3>Scheme directory</h3><p className="muted">Current schemes available in the portal.</p>
//         <div className="report-big">{schemes.length}</div><span className="muted">Active schemes</span>
//         <div className="report-divider"/>
//         <div className="report-stat-line"><span>Scholarships</span><b>{schemes.filter(s=>s.type==="Scholarship").length}</b></div>
//         <div className="report-stat-line"><span>Fellowships</span><b>{schemes.filter(s=>s.type==="Fellowship").length}</b></div>
//         <button className="btn secondary full" onClick={()=>window.print()}><Download size={16}/> Print / save report</button>
//       </div>
//     </div>
//   </>;
// }

// function Empty({title,text,action}) {return <div className="empty-state"><div className="empty-icon"><FileText size={25}/></div><b>{title}</b><p>{text}</p>{action&&<button className="btn primary" onClick={action}>Explore scholarships</button>}</div>;}
// function Modal({title,onClose,children,wide}) {return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className={`modal ${wide?"wide":""}`}><div className="modal-head"><h3>{title}</h3><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18}/></button></div><div className="modal-body">{children}</div></div></div>;}

// export default App;
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  LayoutDashboard, GraduationCap, Search, FileText, UserRound, Bell,
  LogOut, Menu, X, Sparkles, Wallet, CheckCircle2, Clock3,
  AlertCircle, Upload, MessageCircle, Plus, Pencil, Trash2, Eye,
  ChevronRight, Filter, Download, ShieldCheck, Users,
  ArrowUpRight, Send, ClipboardCheck, CircleHelp,
  ChartNoAxesCombined, Check, XCircle, Bot, RotateCcw, FileCheck2
} from "lucide-react";

const initialSchemes = [
  {id:1,name:"Post-Matric Scholarship for ST Students",provider:"Ministry of Tribal Affairs",level:"Undergraduate",amount:48000,income:250000,marks:50,deadline:"2027-01-31",type:"Scholarship",description:"Financial assistance for Scheduled Tribe students pursuing post-matric education in recognized institutions.",course:"All courses",eligible:true},
  {id:2,name:"National Fellowship for ST Students",provider:"Ministry of Tribal Affairs",level:"Postgraduate",amount:360000,income:600000,marks:55,deadline:"2027-02-15",type:"Fellowship",description:"Fellowship support for ST students pursuing higher studies and research at recognized institutions.",course:"PG / Research",eligible:true},
  {id:3,name:"Pre-Matric Scholarship for ST Students",provider:"State Tribal Welfare Department",level:"School",amount:12000,income:200000,marks:40,deadline:"2027-01-15",type:"Scholarship",description:"Support for school-level education to encourage continued learning among ST students.",course:"Class IX–X",eligible:true},
  {id:4,name:"Top Class Education Scholarship",provider:"Ministry of Tribal Affairs",level:"Undergraduate",amount:250000,income:600000,marks:60,deadline:"2027-03-10",type:"Scholarship",description:"Support for eligible ST students admitted to notified premier institutions.",course:"UG / PG",eligible:true},
  {id:5,name:"ST Research Fellowship",provider:"National Research Support Board",level:"Research",amount:420000,income:800000,marks:60,deadline:"2027-03-25",type:"Fellowship",description:"Research funding for eligible ST scholars enrolled in doctoral programmes.",course:"PhD",eligible:true},
  {id:6,name:"State Merit Scholarship – Tribal Students",provider:"Karnataka Tribal Welfare Department",level:"Undergraduate",amount:30000,income:300000,marks:65,deadline:"2027-02-28",type:"Scholarship",description:"Merit-based support for ST students studying in Karnataka institutions.",course:"UG",eligible:true}
];

const initialApps = [
  {id:"APP-2026-001",student:"Aarav M.",studentEmail:"aarav@example.com",scheme:"Post-Matric Scholarship for ST Students",schemeId:1,date:"2026-11-18",status:"Under Review",docs:["Aadhaar Card.pdf","Caste Certificate.pdf","Marks Card.pdf"],remarks:"Documents received. Awaiting officer review.",amount:48000},
  {id:"APP-2026-002",student:"Aarav M.",studentEmail:"aarav@example.com",scheme:"State Merit Scholarship – Tribal Students",schemeId:6,date:"2026-10-29",status:"Approved",docs:["Aadhaar Card.pdf","Income Certificate.pdf"],remarks:"Application approved. Sanction process initiated.",amount:30000},
  {id:"APP-2026-003",student:"Aarav M.",studentEmail:"aarav@example.com",scheme:"Top Class Education Scholarship",schemeId:4,date:"2026-10-12",status:"Correction Required",docs:["Aadhaar Card.pdf"],remarks:"Please upload a valid income certificate.",amount:250000}
];

const seedUser = {name:"Aarav M.",email:"aarav@example.com",password:"demo123",phone:"9876543210",role:"Student",tribe:"Scheduled Tribe",state:"Karnataka",district:"Bengaluru",institution:"BMS College of Engineering",course:"Computer Science Engineering",level:"Undergraduate",year:"3rd Year",marks:78,income:180000,category:"ST",avatar:"AM"};
const seedUsers = [
  seedUser,
  {name:"Priya Admin",email:"admin@tribal.gov.in",password:"admin123",phone:"9000000001",role:"Administrator",tribe:"",state:"Karnataka",district:"Bengaluru"},
  {name:"Ravi Officer",email:"verify@tribal.gov.in",password:"verify123",phone:"9000000002",role:"Verification Officer",tribe:"",state:"Karnataka",district:"Bengaluru"},
  {name:"Meera Officer",email:"officer@tribal.gov.in",password:"officer123",phone:"9000000003",role:"Scholarship Officer",tribe:"",state:"Karnataka",district:"Bengaluru"}
];

const buildFreshAccount = ({ name, email, password, role }) => {
  const cleanName = (name || email.split("@")[0] || "New User").trim();
  const base = {
    name: cleanName,
    email: email.trim().toLowerCase(),
    password,
    phone: "",
    role,
    tribe: role === "Student" ? "" : "",
    state: "",
    district: "",
    category: role === "Student" ? "ST" : ""
  };
  if (role === "Student") {
    return {
      ...base,
      institution: "",
      course: "",
      level: "Undergraduate",
      year: "",
      marks: 0,
      income: 0
    };
  }
  return base;
};

const initialNotifications = [
  {id:1,title:"Application received",body:"Your Post-Matric Scholarship application has been submitted.",time:"Today",read:false},
  {id:2,title:"Correction required",body:"Please upload a valid income certificate for APP-2026-003.",time:"Yesterday",read:false},
  {id:3,title:"Application approved",body:"Your State Merit Scholarship application has been approved.",time:"2 days ago",read:true}
];

const readStore = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    if (v === null || v === undefined || v === "undefined") return fallback;
    const parsed = JSON.parse(v);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch {
    return fallback;
  }
};
const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");
const dateFmt = d => new Date(d + "T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
const initials = n => (n || "U").split(" ").map(x=>x[0]).join("").slice(0,2).toUpperCase();

function App() {
  const [users,setUsers] = useState(()=> {
    const raw = readStore("ts_users", seedUsers);
    const list = Array.isArray(raw) ? raw : seedUsers;
    return seedUsers.map(def => {
      const existing = list.find(u => u && u.email && u.email.toLowerCase() === def.email.toLowerCase());
      return existing ? { ...def, ...existing, password: existing.password || def.password } : def;
    }).concat(
      list.filter(u => u && u.email && !seedUsers.some(def => def.email.toLowerCase() === u.email.toLowerCase()))
    );
  });
  const [schemes,setSchemes] = useState(()=>readStore("ts_schemes",initialSchemes));
  const [apps,setApps] = useState(()=>readStore("ts_apps",initialApps));
  const [notifications,setNotifications] = useState(()=>readStore("ts_notifications",initialNotifications));
  const [user,setUser] = useState(()=>readStore("ts_session",null));
  const [page,setPage] = useState("Dashboard");
  const [sidebar,setSidebar] = useState(false);
  const [toast,setToast] = useState("");
  const [authMode,setAuthMode] = useState("login");
  const [authForm,setAuthForm] = useState({name:"",email:"",password:"",confirmPassword:"",role:"Student"});
  const [authError,setAuthError] = useState("");
  const [profile,setProfile] = useState(()=>readStore("ts_profile",buildFreshAccount({name:"",email:"",password:"",role:"Student"})));
  const [search,setSearch] = useState("");
  const [filter,setFilter] = useState("All");
  const [levelFilter,setLevelFilter] = useState("All");
  const [selectedScheme,setSelectedScheme] = useState(null);
  const [applyScheme,setApplyScheme] = useState(null);
  const [applicationForm,setApplicationForm] = useState({purpose:"",declaration:false});
  const [uploaded,setUploaded] = useState([]);
  const [chatInput,setChatInput] = useState("");
  const [chat,setChat] = useState([{from:"bot",text:"Hello! I'm ScholarAI. Ask me about scholarship eligibility, documents, deadlines or application status."}]);
  const [schemeModal,setSchemeModal] = useState(false);
  const [schemeForm,setSchemeForm] = useState({});
  const [editingScheme,setEditingScheme] = useState(null);
  const [activeApp,setActiveApp] = useState(null);
  const [showNotifications,setShowNotifications] = useState(false);
  const [profileEdit,setProfileEdit] = useState(false);
  const [logoutConfirm,setLogoutConfirm] = useState(false);
  const notifRef = useRef(null);

  useEffect(()=>localStorage.setItem("ts_users",JSON.stringify(users)),[users]);
  useEffect(()=>localStorage.setItem("ts_schemes",JSON.stringify(schemes)),[schemes]);
  useEffect(()=>localStorage.setItem("ts_apps",JSON.stringify(apps)),[apps]);
  useEffect(()=>localStorage.setItem("ts_notifications",JSON.stringify(notifications)),[notifications]);
  useEffect(()=>localStorage.setItem("ts_session",JSON.stringify(user)),[user]);
  useEffect(()=>localStorage.setItem("ts_profile",JSON.stringify(profile)),[profile]);

  useEffect(() => {
    if (!showNotifications) return;
    const onOutsideClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowNotifications(false);
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showNotifications]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(()=>setToast(""),2800);
  };

  const notify = (title,body) => {
    setNotifications(n=>[{id:Date.now(),title,body,time:"Just now",read:false},...n]);
    showToast(title);
  };

  const handleAuthSubmit = e => {
    e.preventDefault();
    setAuthError("");
    const emailClean = authForm.email.trim().toLowerCase();
    const passwordClean = authForm.password.trim();

    if (!emailClean || !passwordClean) {
      setAuthError("Please enter both email address and password.");
      return;
    }

    if (authMode === "register") {
      if (passwordClean.length < 6) {
        setAuthError("Password must be at least 6 characters long.");
        return;
      }
      if (passwordClean !== authForm.confirmPassword.trim()) {
        setAuthError("Passwords do not match.");
        return;
      }
      const existing = users.find(u => u.email.toLowerCase() === emailClean);
      if (existing) {
        setAuthError("An account with this email already exists. Please sign in instead.");
        return;
      }

      const freshAccount = buildFreshAccount({
        name: authForm.name,
        email: emailClean,
        password: passwordClean,
        role: authForm.role
      });

      setUsers(prev => [...prev, freshAccount]);
      setUser(freshAccount);
      setProfile(freshAccount);
      setProfileEdit(true);
      setPage("My Profile");
      setAuthForm({ name: "", email: "", password: "", confirmPassword: "", role: "Student" });
      showToast(`Account created for ${freshAccount.name}. Complete your profile details.`);
      return;
    }

    const emailOnlyMatches = users.filter(u => u.email.toLowerCase() === emailClean);
    if (!emailOnlyMatches.length) {
      setAuthError("No account found with that email. Switch to Create account to register.");
      return;
    }

    const found = emailOnlyMatches.find(u => u.role === authForm.role) || emailOnlyMatches[0];
    if (String(found.password || "").trim() !== passwordClean) {
      setAuthError("Incorrect password. Please try again.");
      return;
    }

    setUser(found);
    setProfile(found);
    setProfileEdit(false);
    setPage("Dashboard");
    setAuthForm(f => ({ ...f, password: "", confirmPassword: "" }));
    showToast(`Signed in as ${found.name}`);
  };

  const confirmLogout = () => {
    setUser(null);
    setPage("Dashboard");
    setAuthMode("login");
    setAuthError("");
    setAuthForm({ name: "", email: "", password: "", confirmPassword: "", role: "Student" });
    setLogoutConfirm(false);
    setSidebar(false);
    setShowNotifications(false);
    showToast("You have been logged out safely.");
  };

  const resetDemoData = () => {
    localStorage.clear();
    setUsers(seedUsers);
    setSchemes(initialSchemes);
    setApps(initialApps);
    setNotifications(initialNotifications);
    setProfile(seedUser);
    showToast("Demo data restored to defaults.");
  };

  const role = user?.role || "Student";
  const isStudent = role==="Student";
  const unread = notifications.filter(n=>!n.read).length;
  const myApps = apps.filter(a=>a.studentEmail===user?.email);
  const appliedSchemeIds = useMemo(()=>new Set(myApps.map(a=>a.schemeId)),[myApps]);

  const hasAcademicProfile = Boolean(profile.level) && profile.marks !== "" && profile.marks !== undefined && profile.income !== "" && profile.income !== undefined;
  const eligibleSchemes = useMemo(() => {
    if (!isStudent) return schemes;
    if (!hasAcademicProfile) return [];
    return schemes.filter(s =>
      (!s.level || s.level === profile.level || s.level === "All") &&
      Number(profile.income || 0) <= Number(s.income || Infinity) &&
      Number(profile.marks || 0) >= Number(s.marks || 0)
    );
  }, [schemes, profile, isStudent, hasAcademicProfile]);

  const filteredSchemes = schemes.filter(s=>{
    const match=(s.name+" "+s.provider+" "+s.level+" "+s.type).toLowerCase().includes(search.toLowerCase());
    const typeOk = filter==="All" || s.type===filter;
    const levelOk = levelFilter==="All" || s.level===levelFilter;
    return match && typeOk && levelOk;
  });

  const nav = isStudent
    ? [{label:"Overview",items:[["Dashboard",LayoutDashboard],["Scholarships",GraduationCap],["My Applications",FileText],["AI Recommendations",Sparkles]]},{label:"My Account",items:[["My Profile",UserRound],["AI Assistant",MessageCircle],["Notifications",Bell]]}]
    : [{label:"Workspace",items:[["Dashboard",LayoutDashboard],["Applications",FileText],...(role==="Administrator"?[["Scholarship Management",GraduationCap],["User Management",Users],["Reports",ChartNoAxesCombined]]:[]),...(role==="Verification Officer"?[["Document Verification",ClipboardCheck]]:[]),...(role==="Scholarship Officer"?[["Review & Approval",ShieldCheck],["Disbursement",Wallet]]:[])]},{label:"Account",items:[["Notifications",Bell],["My Profile",UserRound]]}];

  const changeApp = (id, status, remarks, extraDocs=[]) => {
    setApps(old=>old.map(a=>a.id===id?{...a,status,remarks:remarks||a.remarks,docs:[...(a.docs||[]),...extraDocs]}:a));
    const app=apps.find(a=>a.id===id);
    if(app) notify("Application updated",`${id} status changed to ${status}.`);
    setActiveApp(null);
  };

  const openApplyModal = (scheme) => {
    if (appliedSchemeIds.has(scheme.id)) {
      showToast("You have already submitted an application for this scheme.");
      return;
    }
    setUploaded([]);
    setApplicationForm({purpose:"",declaration:false});
    setApplyScheme(scheme);
  };

  const submitApplication = e => {
    e.preventDefault();
    if (!uploaded.length) {
      showToast("Please upload at least one supporting document before submitting.");
      return;
    }
    if (!applicationForm.declaration) {
      showToast("Please accept the declaration before submitting.");
      return;
    }
    const newApp = {
      id: `APP-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`,
      student: profile.name || user.name,
      studentEmail: user.email,
      scheme: applyScheme.name,
      schemeId: applyScheme.id,
      date: new Date().toISOString().slice(0, 10),
      status: "Submitted",
      docs: uploaded.map(f => f.name),
      remarks: "Application submitted successfully. Awaiting verification.",
      amount: applyScheme.amount
    };
    setApps(a => [newApp, ...a]);
    notify("Application submitted", `Your application ${newApp.id} has been submitted.`);
    setApplyScheme(null);
    setUploaded([]);
    setApplicationForm({ purpose: "", declaration: false });
    setPage("My Applications");
  };

  const saveScheme = e => {
    e.preventDefault();
    const item={...schemeForm,id:editingScheme?.id||Date.now(),amount:Number(schemeForm.amount),income:Number(schemeForm.income),marks:Number(schemeForm.marks),deadline:schemeForm.deadline||"2027-03-31",type:schemeForm.type||"Scholarship"};
    setSchemes(old=>editingScheme?old.map(s=>s.id===editingScheme.id?item:s):[item,...old]);
    setSchemeModal(false);
    setEditingScheme(null);
    notify("Scheme saved","Scholarship scheme details have been saved.");
  };

  const sendBotQuestion = (questionText) => {
    const q = questionText.trim();
    if(!q) return;
    let answer="I can help with scholarship discovery, eligibility, documents, application tracking and deadlines. Please ask a question about one of these topics.";
    if(/eligib|qualif|eligible/i.test(q)) answer=`Based on your profile (${profile.level || "Not set"}, ${profile.marks || 0}% marks, ${money(profile.income)} annual income), ${eligibleSchemes.length} scheme(s) currently match your eligibility criteria.`;
    else if(/document|upload|certificate/i.test(q)) answer="Common required documents include: ST/Caste Certificate, Income Certificate, Aadhaar Card, Previous-Year Marks Card, Bonafide Certificate, and Bank Passbook.";
    else if(/status|track|application/i.test(q)) answer=`You currently have ${myApps.length} application(s): ${myApps.map(a=>`${a.id} (${a.status})`).join(", ") || "None submitted yet"}. Visit My Applications for full details.`;
    else if(/deadline|last date|date/i.test(q)) answer=`Upcoming deadlines: ${schemes.slice().sort((a,b)=>a.deadline.localeCompare(b.deadline)).slice(0,3).map(s=>`${s.name} (${dateFmt(s.deadline)})`).join(" · ")}.`;
    else if(/recommend|scholarship|scheme/i.test(q)) answer=`You have ${eligibleSchemes.length} recommended matches! Open AI Recommendations from the sidebar to review and apply directly.`;
    setChat(c=>[...c,{from:"user",text:q},{from:"bot",text:answer}]);
    setChatInput("");
  };

  const askBot = e => {
    e.preventDefault();
    sendBotQuestion(chatInput);
  };

  if(!user) return <AuthScreen authForm={authForm} setAuthForm={setAuthForm} authMode={authMode} setAuthMode={setAuthMode} authError={authError} setAuthError={setAuthError} onSubmit={handleAuthSubmit} toast={toast}/>;

  const go = p => {setPage(p);setSidebar(false);setSelectedScheme(null);setActiveApp(null);setShowNotifications(false);};
  const addToUploaded = e => setUploaded(v=>[...v,...Array.from(e.target.files||[])]);

  const markNotifRead = (id) => {
    setNotifications(old => old.map(x => x.id === id ? { ...x, read: true } : x));
  };

  const handleNotifItemClick = (n) => {
    markNotifRead(n.id);
    const appMatch = apps.find(a => n.body && n.body.includes(a.id));
    setShowNotifications(false);
    setPage(isStudent ? "My Applications" : "Applications");
    if (appMatch) setActiveApp(appMatch);
  };

  const activeList = isStudent ? myApps : apps;
  const stats = [
    {
      label:"Available schemes",
      value:schemes.length,
      icon:GraduationCap,
      tone:"green",
      target:isStudent?"Scholarships":role==="Administrator"?"Scholarship Management":"Dashboard"
    },
    {
      label:isStudent?"My applications":"Total applications",
      value:activeList.length,
      icon:FileText,
      tone:"blue",
      target:isStudent?"My Applications":"Applications"
    },
    {
      label:"Approved / Disbursed",
      value:activeList.filter(a=>a.status==="Approved"||a.status==="Disbursed").length,
      icon:CheckCircle2,
      tone:"amber",
      target:isStudent?"My Applications":role==="Scholarship Officer"?"Disbursement":"Applications"
    },
    {
      label:"Under review",
      value:activeList.filter(a=>a.status==="Under Review"||a.status==="Submitted").length,
      icon:Clock3,
      tone:"purple",
      target:isStudent?"My Applications":role==="Verification Officer"?"Document Verification":"Applications"
    }
  ];

  const mobileTabs = isStudent
    ? [["Dashboard",LayoutDashboard,"Home"],["Scholarships",GraduationCap,"Schemes"],["My Applications",FileText,"Apps"],["AI Assistant",MessageCircle,"ScholarAI"]]
    : [["Dashboard",LayoutDashboard,"Home"],["Applications",FileText,"Apps"],["Notifications",Bell,"Alerts"],["My Profile",UserRound,"Profile"]];

  return <div className="app-shell">
    <aside className={`sidebar ${sidebar?"open":""}`}>
      <div className="brand">
        <div className="brand-mark"><GraduationCap size={22}/></div>
        <div><b>TribalScholar <span>AI</span></b><small>Scholarship Portal</small></div>
        <button className="icon-btn mobile-close" onClick={()=>setSidebar(false)} aria-label="Close menu"><X size={18}/></button>
      </div>

      <div className="sidebar-scroll">
        <div className="workspace-label">WORKSPACE</div>
        {nav.map(group=><div className="nav-group" key={group.label}>
          <div className="nav-caption">{group.label}</div>
          {group.items.map(([label,Icon])=><button key={label} onClick={()=>go(label)} className={`nav-link ${page===label?"active":""}`}>
            <Icon size={18}/><span>{label}</span>
            {label==="Notifications"&&unread>0&&<i className="nav-count">{unread}</i>}
          </button>)}
        </div>)}
      </div>

      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon"><CircleHelp size={18}/></div>
          <b>Need help?</b>
          <p>Get guidance with your scholarship application.</p>
          <button onClick={()=>go(isStudent?"AI Assistant":"Notifications")}>Get assistance <ArrowUpRight size={14}/></button>
        </div>

        <div className="user-mini">
          <div className="avatar">{initials(user.name)}</div>
          <div className="user-mini-text"><b>{user.name}</b><small>{user.role}</small></div>
        </div>

        <button className="logout-sidebar-btn" onClick={()=>setLogoutConfirm(true)}>
          <LogOut size={16}/><span>Logout</span>
        </button>
      </div>
    </aside>

    {sidebar&&<div className="sidebar-scrim" onClick={()=>setSidebar(false)}/>}

    <main className="main-area">
      <header className="topbar">
        <div className="top-left">
          <button className="icon-btn menu-btn" onClick={()=>setSidebar(true)} aria-label="Open menu"><Menu size={20}/></button>
          <div className="breadcrumb"><span className="hide-xs">Workspace</span> <ChevronRight size={14} className="hide-xs"/> <b>{page}</b></div>
        </div>
        <div className="top-actions">
          <div className="role-pill"><span className="online-dot"/>{user.role}</div>
          <div className="notif-anchor" ref={notifRef}>
            <button
              type="button"
              className={`icon-btn notification-btn ${showNotifications?"active":""}`}
              onClick={()=>setShowNotifications(v=>!v)}
              aria-label="Notifications"
              aria-expanded={showNotifications}
            >
              <Bell size={19}/>{unread>0&&<i className="notif-badge">{unread}</i>}
            </button>
            {showNotifications&&<div className="notification-pop" role="dialog" aria-label="Recent notifications">
              <div className="pop-head">
                <b>Notifications ({unread} unread)</b>
                <div className="pop-head-actions">
                  {unread>0&&<button type="button" onClick={()=>setNotifications(n=>n.map(x=>({...x,read:true})))}>Mark all read</button>}
                  <button type="button" className="pop-close" onClick={()=>setShowNotifications(false)} aria-label="Close notifications"><X size={15}/></button>
                </div>
              </div>
              <div className="pop-body">
                {notifications.length ? notifications.slice(0,4).map(n=><div className={`pop-notice ${n.read?"":"unread"}`} key={n.id}>
                  <button type="button" className="pop-notice-btn" onClick={()=>handleNotifItemClick(n)}>
                    <div className="pop-notice-top">
                      <b>{n.title}</b>
                      <small>{n.time}</small>
                    </div>
                    <p>{n.body}</p>
                  </button>
                  {!n.read&&<button type="button" className="pop-mark-one" title="Mark as read" onClick={()=>markNotifRead(n.id)}><Check size={14}/></button>}
                </div>) : <div className="pop-empty">No notifications yet.</div>}
              </div>
              <button type="button" className="text-button full-link" onClick={()=>go("Notifications")}>View all notifications ({notifications.length})</button>
            </div>}
          </div>
          <button className="top-avatar" onClick={()=>go("My Profile")} title="My Profile">{initials(user.name)}</button>
          <button className="btn-logout-top" onClick={()=>setLogoutConfirm(true)} title="Logout">
            <LogOut size={16}/><span className="hide-sm">Logout</span>
          </button>
        </div>
      </header>

      <div className="page-wrap">
        {page==="Dashboard"&&<Dashboard user={user} stats={stats} apps={activeList} schemes={schemes} eligible={eligibleSchemes} role={role} go={go} setActiveApp={setActiveApp}/>}
        {page==="Scholarships"&&<Scholarships schemes={filteredSchemes} search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} levelFilter={levelFilter} setLevelFilter={setLevelFilter} onView={setSelectedScheme} onApply={openApplyModal} isStudent={isStudent} appliedIds={appliedSchemeIds}/>}
        {page==="AI Recommendations"&&<Recommendations schemes={eligibleSchemes} profile={profile} onView={setSelectedScheme} onApply={openApplyModal} appliedIds={appliedSchemeIds}/>}
        {page==="My Applications"&&<Applications apps={myApps} onView={setActiveApp}/>}
        {page==="Applications"&&<Applications apps={apps} onView={setActiveApp} admin/>}
        {page==="Document Verification"&&<Applications apps={apps.filter(a=>["Submitted","Under Review","Correction Required"].includes(a.status))} onView={setActiveApp} admin/>}
        {page==="Review & Approval"&&<Applications apps={apps.filter(a=>["Under Review","Submitted","Verified"].includes(a.status))} onView={setActiveApp} admin/>}
        {page==="Disbursement"&&<Disbursement apps={apps} onChange={changeApp}/>}
        {page==="My Profile"&&<Profile profile={profile} setProfile={setProfile} editing={profileEdit} setEditing={setProfileEdit} onSave={()=>{setProfileEdit(false);setUsers(u=>u.map(x=>x.email===user.email?{...x,...profile}:x));setUser(u=>({...u,...profile}));notify("Profile updated","Your profile details have been saved locally.");}}/>}
        {page==="AI Assistant"&&<Assistant chat={chat} chatInput={chatInput} setChatInput={setChatInput} onSubmit={askBot} onQuickAsk={sendBotQuestion}/>}
        {page==="Notifications"&&<Notifications notifications={notifications} setNotifications={setNotifications}/>}
        {page==="Scholarship Management"&&<SchemeManagement schemes={schemes} onAdd={()=>{setSchemeForm({name:"",provider:"",level:"Undergraduate",amount:0,income:300000,marks:50,deadline:"2027-03-31",type:"Scholarship",description:"",course:"All courses"});setEditingScheme(null);setSchemeModal(true);}} onEdit={s=>{setSchemeForm(s);setEditingScheme(s);setSchemeModal(true);}} onDelete={id=>{setSchemes(s=>s.filter(x=>x.id!==id));notify("Scheme deleted","The scheme was removed from this browser demo.");}}/>}
        {page==="User Management"&&<UserManagement users={users} setUsers={setUsers} onToast={showToast}/>}
        {page==="Reports"&&<Reports apps={apps} schemes={schemes}/>}
      </div>

      <footer className="footer">
        <span>© 2026 TribalScholar AI · SIH26239</span>
        <div className="footer-links">
          {/* <button className="text-button" onClick={resetDemoData}><RotateCcw size={13}/> Reset Demo Data</button> */}
          <button className="text-button danger-txt" onClick={()=>setLogoutConfirm(true)}><LogOut size={13}/> Sign Out</button>
        </div>
      </footer>
    </main>

    {/* Mobile Bottom Navigation */}
    <nav className="mobile-bottom-nav">
      {mobileTabs.map(([target,Icon,shortLabel])=><button key={target} className={page===target?"active":""} onClick={()=>go(target)}>
        <Icon size={18}/><span>{shortLabel}</span>
      </button>)}
      <button onClick={()=>setLogoutConfirm(true)} className="mobile-logout-tab">
        <LogOut size={18}/><span>Logout</span>
      </button>
    </nav>

    {/* Modals */}
    {selectedScheme&&<Modal title="Scholarship details" onClose={()=>setSelectedScheme(null)}>
      <SchemeDetails scheme={selectedScheme} profile={profile} onApply={()=>{const s=selectedScheme;setSelectedScheme(null);openApplyModal(s);}} isStudent={isStudent} alreadyApplied={appliedSchemeIds.has(selectedScheme.id)}/>
    </Modal>}

    {applyScheme&&<Modal title="Scholarship application" onClose={()=>setApplyScheme(null)} wide>
      <form onSubmit={submitApplication} className="form-stack">
        <div className="apply-summary">
          <div className="scheme-icon"><GraduationCap/></div>
          <div><b>{applyScheme.name}</b><small>{money(applyScheme.amount)} · Deadline {dateFmt(applyScheme.deadline)}</small></div>
        </div>
        <div className="form-grid">
          <Field label="Student name"><input required placeholder="Your full name" value={profile.name||""} onChange={e=>setProfile(p=>({...p,name:e.target.value}))}/></Field>
          <Field label="Email"><input value={user.email} readOnly/></Field>
          <Field label="Institution"><input required placeholder="Enter institution name" value={profile.institution||""} onChange={e=>setProfile(p=>({...p,institution:e.target.value}))}/></Field>
          <Field label="Course"><input required placeholder="Enter course / branch" value={profile.course||""} onChange={e=>setProfile(p=>({...p,course:e.target.value}))}/></Field>
        </div>
        <Field label="Purpose / Statement">
          <textarea rows="3" placeholder="Briefly explain why you are applying..." value={applicationForm.purpose} onChange={e=>setApplicationForm(f=>({...f,purpose:e.target.value}))}/>
        </Field>
        <Field label="Upload supporting documents *">
          <label className="upload-zone">
            <Upload size={22}/><b>Click to upload documents</b>
            <small>At least 1 file required (PDF, JPG or PNG) · Stored locally in browser demo</small>
            <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={addToUploaded}/>
          </label>
          {uploaded.length>0&&<div className="file-list">{uploaded.map((f,i)=><div key={i}><FileText size={15}/><span>{f.name}</span><button type="button" onClick={()=>setUploaded(v=>v.filter((_,j)=>i!==j))}><X size={14}/></button></div>)}</div>}
        </Field>
        <label className="check-row">
          <input type="checkbox" checked={applicationForm.declaration} onChange={e=>setApplicationForm(f=>({...f,declaration:e.target.checked}))}/>
          <span>I declare that the information provided is true and correct.</span>
        </label>
        <div className="modal-actions">
          <button type="button" className="btn secondary" onClick={()=>setApplyScheme(null)}>Cancel</button>
          <button className="btn primary" type="submit">Submit application <ArrowUpRight size={16}/></button>
        </div>
      </form>
    </Modal>}

    {activeApp&&<Modal title={`Application ${activeApp.id}`} onClose={()=>setActiveApp(null)} wide>
      <ApplicationDetail app={activeApp} role={role} onChange={changeApp}/>
    </Modal>}

    {schemeModal&&<Modal title={editingScheme?"Edit scholarship scheme":"Add scholarship scheme"} onClose={()=>setSchemeModal(false)} wide>
      <form className="form-stack" onSubmit={saveScheme}>
        <div className="form-grid">
          <Field label="Scheme name"><input required value={schemeForm.name||""} onChange={e=>setSchemeForm(f=>({...f,name:e.target.value}))}/></Field>
          <Field label="Provider"><input required value={schemeForm.provider||""} onChange={e=>setSchemeForm(f=>({...f,provider:e.target.value}))}/></Field>
          <Field label="Education level"><select value={schemeForm.level||"Undergraduate"} onChange={e=>setSchemeForm(f=>({...f,level:e.target.value}))}>{["School","Undergraduate","Postgraduate","Research","All"].map(x=><option key={x}>{x}</option>)}</select></Field>
          <Field label="Type"><select value={schemeForm.type||"Scholarship"} onChange={e=>setSchemeForm(f=>({...f,type:e.target.value}))}><option>Scholarship</option><option>Fellowship</option></select></Field>
          <Field label="Award amount (₹)"><input type="number" required value={schemeForm.amount||""} onChange={e=>setSchemeForm(f=>({...f,amount:e.target.value}))}/></Field>
          <Field label="Annual income limit (₹)"><input type="number" value={schemeForm.income||""} onChange={e=>setSchemeForm(f=>({...f,income:e.target.value}))}/></Field>
          <Field label="Minimum marks (%)"><input type="number" value={schemeForm.marks||""} onChange={e=>setSchemeForm(f=>({...f,marks:e.target.value}))}/></Field>
          <Field label="Application deadline"><input type="date" value={schemeForm.deadline||""} onChange={e=>setSchemeForm(f=>({...f,deadline:e.target.value}))}/></Field>
        </div>
        <Field label="Description"><textarea rows="3" value={schemeForm.description||""} onChange={e=>setSchemeForm(f=>({...f,description:e.target.value}))}/></Field>
        <div className="modal-actions">
          <button type="button" className="btn secondary" onClick={()=>setSchemeModal(false)}>Cancel</button>
          <button className="btn primary" type="submit">Save scheme</button>
        </div>
      </form>
    </Modal>}

    {logoutConfirm&&<Modal title="Confirm Logout" onClose={()=>setLogoutConfirm(false)}>
      <div className="detail-content">
        <p className="detail-description">Are you sure you want to sign out of <b>{user.name}</b> ({user.role})? Your local demo changes are saved in this browser.</p>
        <div className="modal-actions">
          <button className="btn secondary" onClick={()=>setLogoutConfirm(false)}>Stay signed in</button>
          <button className="btn danger" onClick={confirmLogout}><LogOut size={16}/> Yes, Logout</button>
        </div>
      </div>
    </Modal>}

    {toast&&<div className="toast"><CheckCircle2 size={17}/><span>{toast}</span></div>}
  </div>;
}

function AuthScreen({authForm,setAuthForm,authMode,setAuthMode,authError,setAuthError,onSubmit,toast}) {
  const quickFill = (email, password, role) => {
    setAuthError("");
    setAuthForm(f=>({...f, email, password, confirmPassword: password, role}));
  };
  const switchMode = (nextMode) => {
    setAuthError("");
    setAuthMode(nextMode);
    setAuthForm(f=>({...f, password:"", confirmPassword:""}));
  };

  return <div className="auth-page">
    <div className="auth-left">
      <div className="auth-brand"><div className="brand-mark"><GraduationCap/></div><div><b>TribalScholar <span>AI</span></b><small>Scholarship & Fellowship Portal</small></div></div>
      <div className="auth-hero">
        <div className="eyebrow light"><Sparkles size={14}/> EMPOWERING EDUCATION</div>
        <h1>Your future.<br/><em>Your opportunity.</em></h1>
        <p>A smarter way to discover scholarships, manage applications and move closer to your educational goals.</p>
        <div className="auth-feature"><span><CheckCircle2/></span><div><b>Find opportunities that fit you</b><small>Personalized scholarship recommendations</small></div></div>
        <div className="auth-feature"><span><ShieldCheck/></span><div><b>One place for your applications</b><small>Secure and transparent application tracking</small></div></div>
      </div>
      <div className="auth-left-foot">Designed to support Scheduled Tribe students</div>
    </div>

    <div className="auth-right">
      <form className="auth-card" onSubmit={onSubmit}>
        <div className="auth-mobile-mark"><GraduationCap/></div>
        <div className="eyebrow">WELCOME TO TRIBALSCHOLAR</div>
        <h2>{authMode==="login"?"Sign in to your account":"Create your account"}</h2>
        <p className="muted">{authMode==="login"?"Access scholarships and manage your applications.":"Register a fresh account and fill in your own details."}</p>

        {authError&&<div className="auth-error"><AlertCircle size={16}/><span>{authError}</span></div>}

        {authMode==="register"&&<Field label="Full name"><input required placeholder="Enter your full name" value={authForm.name} onChange={e=>{setAuthError("");setAuthForm(f=>({...f,name:e.target.value}))}}/></Field>}
        <Field label="Email address"><input type="email" required placeholder="you@example.com" value={authForm.email} onChange={e=>{setAuthError("");setAuthForm(f=>({...f,email:e.target.value}))}}/></Field>
        <Field label="Password"><input type="password" required placeholder={authMode==="register"?"At least 6 characters":"Enter your password"} value={authForm.password} onChange={e=>{setAuthError("");setAuthForm(f=>({...f,password:e.target.value}))}}/></Field>
        {authMode==="register"&&<Field label="Confirm password"><input type="password" required placeholder="Re-enter your password" value={authForm.confirmPassword} onChange={e=>{setAuthError("");setAuthForm(f=>({...f,confirmPassword:e.target.value}))}}/></Field>}
        <Field label="Account role"><select value={authForm.role} onChange={e=>{setAuthError("");setAuthForm(f=>({...f,role:e.target.value}))}}><option>Student</option><option>Administrator</option><option>Verification Officer</option><option>Scholarship Officer</option></select></Field>

        <button className="btn primary full" type="submit">{authMode==="login"?"Sign in":"Create account"} <ArrowUpRight size={17}/></button>
        <div className="auth-switch">{authMode==="login"?"New to TribalScholar?":"Already have an account?"} <button type="button" onClick={()=>switchMode(authMode==="login"?"register":"login")}>{authMode==="login"?"Create account":"Sign in"}</button></div>

        {/* {authMode==="login"&&<div className="demo-box">
          <b>Quick-fill demo accounts</b>
          <div className="demo-pills">
            <button type="button" className={`demo-pill ${authForm.role==="Student"?"selected":""}`} onClick={()=>quickFill("aarav@example.com","demo123","Student")}>Student</button>
            <button type="button" className={`demo-pill ${authForm.role==="Administrator"?"selected":""}`} onClick={()=>quickFill("admin@tribal.gov.in","admin123","Administrator")}>Admin</button>
            <button type="button" className={`demo-pill ${authForm.role==="Verification Officer"?"selected":""}`} onClick={()=>quickFill("verify@tribal.gov.in","verify123","Verification Officer")}>Verifier</button>
            <button type="button" className={`demo-pill ${authForm.role==="Scholarship Officer"?"selected":""}`} onClick={()=>quickFill("officer@tribal.gov.in","officer123","Scholarship Officer")}>Officer</button>
          </div>
          <small>Demo passwords: Student <code>demo123</code> · Admin <code>admin123</code> · Verifier <code>verify123</code> · Officer <code>officer123</code></small>
        </div>} */}
      </form>
    </div>
    {toast&&<div className="toast"><CheckCircle2 size={17}/><span>{toast}</span></div>}
  </div>;
}

function Field({label,children}) {return <label className="field"><span>{label}</span>{children}</label>;}
function SectionTitle({eyebrow,title,description,action}) {return <div className="section-title"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description&&<p>{description}</p>}</div>{action}</div>;}
function Status({value}) {let cls=value==="Approved"||value==="Disbursed"||value==="Verified"?"success":value==="Rejected"?"danger":value==="Correction Required"?"warning":"info";return <span className={`status ${cls}`}><i/>{value}</span>;}

function Dashboard({user,stats,apps,schemes,eligible,role,go,setActiveApp}) {
  const isStudent=role==="Student";
  return <>
    <div className="welcome-banner">
      <div>
        <div className="eyebrow light">YOUR SCHOLARSHIP JOURNEY</div>
        <h1>{isStudent?`Welcome back, ${user.name.split(" ")[0]}!`:`Welcome, ${role}`}</h1>
        <p>{isStudent?"Discover opportunities, track your applications and take the next step in your education.":"Manage scholarship applications and keep the process moving smoothly."}</p>
        <div className="banner-actions">
          <button className="btn white" onClick={()=>go(isStudent?"Scholarships":"Applications")}>{isStudent?"Explore scholarships":"View applications"} <ArrowUpRight size={16}/></button>
          <button className="banner-link" onClick={()=>go(isStudent?"AI Recommendations":"Reports")}>{isStudent?"View AI matches":"View reports"} <ChevronRight size={15}/></button>
        </div>
      </div>
      <div className="banner-art"><div className="art-circle"><GraduationCap size={68}/></div><div className="art-spark s1">✦</div><div className="art-spark s2">✧</div></div>
    </div>

    <SectionTitle eyebrow="OVERVIEW" title="Your dashboard" description="Here's what's happening with your scholarship journey."/>
    <div className="stats-grid">{stats.map(s=><div
      className="stat-card clickable-stat"
      key={s.label}
      role="button"
      tabIndex={0}
      onClick={()=>s.target&&go(s.target)}
      onKeyDown={e=>{if((e.key==="Enter"||e.key===" ")&&s.target){e.preventDefault();go(s.target);}}}
    >
      <div className="stat-top-row">
        <div className={`stat-icon ${s.tone}`}><s.icon size={20}/></div>
        {/* <span className="stat-open-hint"> <ChevronRight size={14}/></span> */}
      </div>
      <div className="stat-number">{s.value}</div>
      <div className="stat-label">{s.label}</div>
      <div className="stat-foot">Updated just now</div>
    </div>)}</div>

    <div className="dashboard-grid">
      <div className="panel">
        <div className="panel-head">
          <div><h3>{isStudent?"Recent applications":"Application queue"}</h3><p>{isStudent?"Keep an eye on your application progress.":"Latest applications submitted to the portal."}</p></div>
          <button className="text-button" onClick={()=>go(isStudent?"My Applications":"Applications")}>View all <ChevronRight size={15}/></button>
        </div>
        {apps.length?<div className="table-wrap"><table><thead><tr><th>APPLICATION</th><th>SCHEME</th><th>STATUS</th><th/></tr></thead><tbody>{apps.slice(0,4).map(a=><tr key={a.id} onClick={()=>setActiveApp(a)} className="clickable-row">
          <td><b>{a.id}</b><small>{dateFmt(a.date)}</small></td>
          <td className="scheme-cell">{a.scheme}</td>
          <td><Status value={a.status}/></td>
          <td><button className="icon-btn small" aria-label="View"><Eye size={16}/></button></td>
        </tr>)}</tbody></table></div>:<Empty title="No applications yet" text="Explore scholarships and submit your first application." action={()=>go("Scholarships")}/>}
      </div>

      <div className="panel ai-panel">
        <div className="ai-panel-icon"><Sparkles/></div>
        <div className="eyebrow">POWERED BY SCHOLARAI</div>
        <h3>Find your best-fit scholarship</h3>
        <p>Get matched with schemes based on your academic profile, education level and family income.</p>
        <div className="match-count"><b>{eligible.length}</b><span>potential matches for your profile</span></div>
        <button className="btn primary full" onClick={()=>go(isStudent?"AI Recommendations":"Reports")}>{isStudent?"Explore recommendations":"Open analytics"} <ArrowUpRight size={16}/></button>
      </div>
    </div>

    <div className="panel deadline-panel">
      <div className="panel-head"><div><h3>Upcoming scholarship deadlines</h3><p>Stay ahead of important dates.</p></div><button className="text-button" onClick={()=>go("Scholarships")}>All schemes <ChevronRight size={15}/></button></div>
      <div className="deadline-list">{schemes.slice().sort((a,b)=>a.deadline.localeCompare(b.deadline)).slice(0,3).map(s=><div className="deadline-item" key={s.id}>
        <div className="date-box"><b>{new Date(s.deadline+"T00:00:00").getDate()}</b><small>{new Date(s.deadline+"T00:00:00").toLocaleDateString("en-IN",{month:"short"})}</small></div>
        <div className="deadline-info"><b>{s.name}</b><small>{s.provider}</small></div>
        <span className="amount">{money(s.amount)}</span>
      </div>)}</div>
    </div>
  </>;
}

function Scholarships({schemes,search,setSearch,filter,setFilter,levelFilter,setLevelFilter,onView,onApply,isStudent,appliedIds}) {
  return <>
    <SectionTitle eyebrow="DISCOVER OPPORTUNITIES" title="Scholarships & fellowships" description="Explore financial assistance opportunities for your education."/>
    <div className="search-toolbar">
      <div className="search-box"><Search size={18}/><input placeholder="Search scholarships, providers..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
      <div className="filter-group">
        <div className="filter-box"><Filter size={16}/><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="All">All Types</option><option>Scholarship</option><option>Fellowship</option></select></div>
        <div className="filter-box"><GraduationCap size={16}/><select value={levelFilter} onChange={e=>setLevelFilter(e.target.value)}><option value="All">All Levels</option><option>School</option><option>Undergraduate</option><option>Postgraduate</option><option>Research</option></select></div>
      </div>
    </div>
    <div className="result-line">{schemes.length} opportunities found <span>· Updated scheme directory</span></div>
    <div className="scheme-grid">{schemes.map(s=><SchemeCard key={s.id} scheme={s} onView={()=>onView(s)} onApply={()=>onApply(s)} isStudent={isStudent} alreadyApplied={appliedIds.has(s.id)}/>)}</div>
    {!schemes.length&&<Empty title="No scholarships found" text="Try clearing your search or changing filters."/>}
  </>;
}

function SchemeCard({scheme,onView,onApply,isStudent,alreadyApplied}) {
  return <div className="scheme-card">
    <div className="scheme-card-top">
      <div className="scheme-icon"><GraduationCap size={21}/></div>
      <div className="tag-cluster">
        {alreadyApplied&&<span className="applied-tag"><Check size={12}/> Applied</span>}
        <span className="type-tag">{scheme.type}</span>
      </div>
    </div>
    <div className="scheme-provider">{scheme.provider}</div>
    <h3>{scheme.name}</h3>
    <p>{scheme.description}</p>
    <div className="scheme-meta">
      <div><small>AWARD AMOUNT</small><b>{money(scheme.amount)}</b></div>
      <div><small>DEADLINE</small><b>{dateFmt(scheme.deadline)}</b></div>
    </div>
    <div className="scheme-tags"><span>{scheme.level}</span><span>{scheme.course}</span><span>Min {scheme.marks}%</span></div>
    <div className="scheme-card-actions">
      <button className="btn secondary" onClick={onView}>View details</button>
      {isStudent&&<button className="btn primary" disabled={alreadyApplied} onClick={onApply}>{alreadyApplied?"Submitted":"Apply now"} {!alreadyApplied&&<ArrowUpRight size={15}/>}</button>}
    </div>
  </div>;
}

function SchemeDetails({scheme,profile,onApply,isStudent,alreadyApplied}) {
  const eligible=Number(profile.income||0)<=scheme.income&&Number(profile.marks||0)>=scheme.marks&&(scheme.level===profile.level||scheme.level==="All");
  return <div className="detail-content">
    <div className="detail-hero"><div className="scheme-icon large"><GraduationCap size={27}/></div><div><span className="type-tag">{scheme.type}</span><h2>{scheme.name}</h2><p>{scheme.provider}</p></div></div>
    <p className="detail-description">{scheme.description}</p>
    <div className="detail-stats"><div><small>AWARD AMOUNT</small><b>{money(scheme.amount)}</b></div><div><small>APPLICATION DEADLINE</small><b>{dateFmt(scheme.deadline)}</b></div><div><small>EDUCATION LEVEL</small><b>{scheme.level}</b></div></div>
    <h4>Eligibility criteria</h4>
    <ul className="criteria-list"><li>Minimum academic marks: {scheme.marks}%</li><li>Annual family income limit: {money(scheme.income)}</li><li>Eligible course: {scheme.course}</li><li>Category: Scheduled Tribe (ST)</li></ul>
    <div className={`eligibility-note ${eligible?"good":"caution"}`}>{eligible?<CheckCircle2/>:<AlertCircle/>}<span><b>{eligible?"You appear to meet the basic criteria":"Some criteria may not match"}</b><small>This is a preliminary check. Official verification determines final eligibility.</small></span></div>
    {isStudent&&<button className="btn primary full" disabled={alreadyApplied} onClick={onApply}>{alreadyApplied?"Application Already Submitted":"Start application"} {!alreadyApplied&&<ArrowUpRight size={16}/>}</button>}
  </div>;
}

function Recommendations({schemes,profile,onView,onApply,appliedIds}) {
  return <>
    <SectionTitle eyebrow="PERSONALIZED FOR YOU" title="AI scholarship recommendations" description="Potential matches based on your profile and eligibility rules."/>
    <div className="recommend-banner"><div className="recommend-icon"><Sparkles size={25}/></div><div><b>Your profile has been analyzed</b><p>Education level: {profile.level || "Not set"} · Marks: {profile.marks || 0}% · Annual family income: {money(profile.income)}</p></div><span className="match-pill">{schemes.length} matches</span></div>
    <div className="scheme-grid">{schemes.map((s,i)=><div className="recommend-card" key={s.id}><div className="match-top"><span><Sparkles size={14}/> AI MATCH</span><b>{Math.max(76,98-i*6)}% match</b></div><SchemeCard scheme={s} onView={()=>onView(s)} onApply={()=>onApply(s)} isStudent alreadyApplied={appliedIds.has(s.id)}/></div>)}</div>
    {!schemes.length&&<Empty title="No matching schemes yet" text="Update your education level, marks, and annual income in My Profile to see matching schemes."/>}
    <p className="disclaimer"><AlertCircle size={15}/> Recommendations are illustrative and based on profile rules. Always verify official scheme guidelines.</p>
  </>;
}

function Applications({apps,onView,admin=false}) {
  return <>
    <SectionTitle eyebrow={admin?"APPLICATION WORKSPACE":"YOUR ACTIVITY"} title={admin?"Manage applications":"My applications"} description={admin?"Review submitted applications and take the next action.":"Track the progress of your scholarship applications."}/>
    <div className="panel">
      <div className="panel-head"><div><h3>{apps.length} application(s)</h3><p>Click an application to view details and available actions.</p></div><span className="type-tag">Live workspace</span></div>
      {apps.length?<div className="table-wrap"><table><thead><tr>{admin&&<th>STUDENT</th>}<th>APPLICATION ID</th><th>SCHOLARSHIP</th><th>SUBMITTED</th><th>AMOUNT</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{apps.map(a=><tr key={a.id} onClick={()=>onView(a)} className="clickable-row">
        {admin&&<td><b>{a.student}</b><small>{a.studentEmail}</small></td>}
        <td><b>{a.id}</b></td>
        <td className="scheme-cell">{a.scheme}</td>
        <td>{dateFmt(a.date)}</td>
        <td>{money(a.amount)}</td>
        <td><Status value={a.status}/></td>
        <td><button className="btn tiny secondary">Review <ChevronRight size={14}/></button></td>
      </tr>)}</tbody></table></div>:<Empty title="No applications to show" text="Applications will appear here after submission."/>}
    </div>
  </>;
}

function ApplicationDetail({app,role,onChange}) {
  const [remarks,setRemarks]=useState(app.remarks||"");
  const [reuploadDocs,setReuploadDocs]=useState([]);
  const canVerify=role==="Verification Officer"||role==="Administrator";
  const canApprove=role==="Scholarship Officer"||role==="Administrator";
  const isStudentCorrection = role==="Student" && app.status==="Correction Required";

  return <div className="detail-content">
    <div className="application-head"><div><span className="eyebrow">APPLICATION REFERENCE</span><h2>{app.id}</h2><p>{app.scheme}</p></div><Status value={app.status}/></div>
    <div className="detail-stats"><div><small>STUDENT</small><b>{app.student}</b></div><div><small>SUBMITTED ON</small><b>{dateFmt(app.date)}</b></div><div><small>AWARD AMOUNT</small><b>{money(app.amount)}</b></div></div>
    <h4>Submitted documents</h4>
    <div className="document-list">{(app.docs||[]).length?app.docs.map((d,i)=><div key={i}><FileText size={17}/><span>{d}</span><span className="doc-label">Uploaded</span></div>):<p className="muted">No documents uploaded in this application.</p>}</div>
    <div className="current-remarks"><b>Officer remarks</b><p>{app.remarks||"No remarks available."}</p></div>

    {isStudentCorrection && <div className="correction-box">
      <b>Action Required: Upload Corrected Document</b>
      <label className="upload-zone compact">
        <Upload size={18}/><span>Select corrected file (PDF/JPG/PNG)</span>
        <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={e=>setReuploadDocs(Array.from(e.target.files||[]))}/>
      </label>
      {reuploadDocs.length>0&&<div className="file-list">{reuploadDocs.map((f,i)=><div key={i}><FileCheck2 size={15}/><span>{f.name}</span></div>)}</div>}
      <button className="btn primary full" disabled={!reuploadDocs.length} onClick={()=>onChange(app.id,"Under Review","Corrected documents uploaded by student.",reuploadDocs.map(f=>f.name))}>
        Resubmit Application <ArrowUpRight size={15}/>
      </button>
    </div>}

    {(canVerify||canApprove)&&<Field label="Update officer remarks"><textarea rows="3" value={remarks} onChange={e=>setRemarks(e.target.value)} placeholder="Add remarks or correction instructions..."/></Field>}
    <div className="modal-actions wrap">
      {canVerify&&<>
        <button className="btn secondary" onClick={()=>onChange(app.id,"Correction Required",remarks||"Please upload corrected documents.")}>Request correction</button>
        <button className="btn primary" onClick={()=>onChange(app.id,"Verified",remarks||"Documents verified successfully.")}><Check size={16}/> Mark verified</button>
      </>}
      {canApprove&&<>
        <button className="btn danger-outline" onClick={()=>onChange(app.id,"Rejected",remarks||"Application rejected after review.")}>Reject</button>
        <button className="btn primary" onClick={()=>onChange(app.id,"Approved",remarks||"Application approved.")}><Check size={16}/> Approve application</button>
      </>}
    </div>
  </div>;
}

function Disbursement({apps,onChange}) {
  const rows=apps.filter(a=>["Approved","Disbursed","Payment Pending"].includes(a.status));
  return <>
    <SectionTitle eyebrow="AWARD PROCESSING" title="Disbursement tracking" description="View approved awards and simulate payment status updates."/>
    <div className="panel">
      <div className="table-wrap"><table><thead><tr><th>APPLICATION</th><th>STUDENT</th><th>AWARD</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{rows.map(a=><tr key={a.id}>
        <td><b>{a.id}</b></td><td>{a.student}</td><td>{money(a.amount)}</td><td><Status value={a.status}/></td>
        <td><button className="btn tiny primary" disabled={a.status==="Disbursed"} onClick={()=>onChange(a.id,"Disbursed","Payment marked as successfully disbursed.")}>{a.status==="Disbursed"?"Disbursed":"Mark disbursed"}</button></td>
      </tr>)}</tbody></table></div>
      {!rows.length&&<Empty title="No approved awards" text="Approved applications will appear here."/>}
    </div>
    <p className="disclaimer"><AlertCircle size={15}/> Payment is simulated for demonstration. No real money is transferred.</p>
  </>;
}

function Profile({profile,setProfile,editing,setEditing,onSave}) {
  const fields=[["name","Full name"],["email","Email address"],["phone","Phone number"],["tribe","Community category"],["state","State"],["district","District"],["institution","Institution"],["course","Course"],["level","Education level"],["year","Current year"],["marks","Academic marks (%)"],["income","Annual family income (₹)"]];
  return <>
    <SectionTitle eyebrow="ACCOUNT SETTINGS" title="My profile" description="Keep your personal and academic details up to date." action={<button className="btn primary" onClick={()=>editing?onSave():setEditing(true)}>{editing?<><Check size={16}/> Save changes</>:<><Pencil size={15}/> Edit profile</>}</button>}/>
    <div className="profile-layout">
      <div className="profile-card">
        <div className="profile-cover"/>
        <div className="profile-avatar">{initials(profile.name)}</div>
        <h3>{profile.name}</h3>
        <p>{profile.email}</p>
        <span className="type-tag">{profile.role || "Student"}</span>
        <div className="profile-card-foot"><ShieldCheck size={16}/> Account Profile</div>
      </div>
      <div className="panel profile-form">
        <div className="panel-head"><div><h3>Personal & academic details</h3><p>Information used for scholarship matching.</p></div></div>
        <div className="form-grid">{fields.map(([key,label])=><Field label={label} key={key}>
          {key==="level"?<select disabled={!editing} value={profile[key]||"Undergraduate"} onChange={e=>setProfile(p=>({...p,[key]:e.target.value}))}>{["School","Undergraduate","Postgraduate","Research"].map(x=><option key={x}>{x}</option>)}</select>
          :<input disabled={!editing} type={["marks","income"].includes(key)?"number":"text"} placeholder={editing?`Enter ${label.toLowerCase()}`:"—"} value={profile[key]??""} onChange={e=>setProfile(p=>({...p,[key]:e.target.value}))}/>}
        </Field>)}</div>
      </div>
    </div>
  </>;
}

function Assistant({chat,chatInput,setChatInput,onSubmit,onQuickAsk}) {
  return <>
    <SectionTitle eyebrow="YOUR DIGITAL GUIDE" title="ScholarAI assistant" description="Ask questions about scholarship eligibility, documents, deadlines and applications."/>
    <div className="chat-layout">
      <div className="chat-info">
        <div className="chat-bot-icon"><Bot size={30}/></div>
        <h3>How can I help you?</h3>
        <p>I'm your scholarship guidance assistant. Tap any suggested question to get an instant answer.</p>
        <div className="suggestion-list">{["Am I eligible for scholarships?","What documents do I need?","How can I track my application?","What are the upcoming deadlines?"].map(q=><button key={q} onClick={()=>onQuickAsk(q)}><span>{q}</span><ChevronRight size={15}/></button>)}</div>
        <small className="muted">Demo assistant · Instant profile-aware answers</small>
      </div>
      <div className="chat-window">
        <div className="chat-head"><div className="bot-avatar"><Bot/></div><div><b>ScholarAI</b><small><i className="online-dot"/> Online · Ready to help</small></div></div>
        <div className="chat-messages">{chat.map((m,i)=><div className={`chat-message ${m.from}`} key={i}><div className="chat-message-avatar">{m.from==="bot"?<Bot size={16}/>:<UserRound size={16}/>}</div><div className="bubble">{m.text}</div></div>)}</div>
        <form className="chat-input" onSubmit={onSubmit}><input value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder="Ask ScholarAI a question..."/><button className="btn primary" aria-label="Send"><Send size={17}/></button></form>
      </div>
    </div>
  </>;
}

function Notifications({notifications,setNotifications}) {
  return <>
    <SectionTitle eyebrow="UPDATES" title="Notifications" description="Stay informed about application updates, deadlines and important announcements." action={<button className="btn secondary" onClick={()=>setNotifications(n=>n.map(x=>({...x,read:true})))}>Mark all as read</button>}/>
    <div className="panel notification-list">{notifications.map(n=><div className={`notification-row ${n.read?"":"unread"}`} key={n.id}>
      <div className="notification-icon"><Bell size={18}/></div>
      <div className="notification-copy"><b>{n.title}</b><p>{n.body}</p><small>{n.time}</small></div>
      {!n.read&&<span className="new-dot"/>}
      <button className="icon-btn small" title="Mark as read" onClick={()=>setNotifications(old=>old.map(x=>x.id===n.id?{...x,read:true}:x))}><Check size={16}/></button>
    </div>)}{!notifications.length&&<Empty title="You're all caught up" text="New notifications will appear here."/>}</div>
  </>;
}

function SchemeManagement({schemes,onAdd,onEdit,onDelete}) {
  return <>
    <SectionTitle eyebrow="ADMINISTRATION" title="Scholarship management" description="Create, update and maintain scholarship and fellowship schemes." action={<button className="btn primary" onClick={onAdd}><Plus size={17}/> Add scheme</button>}/>
    <div className="panel"><div className="table-wrap"><table><thead><tr><th>SCHEME</th><th>PROVIDER</th><th>LEVEL</th><th>AMOUNT</th><th>DEADLINE</th><th>ACTIONS</th></tr></thead><tbody>{schemes.map(s=><tr key={s.id}>
      <td><b>{s.name}</b><small>{s.type}</small></td><td>{s.provider}</td><td>{s.level}</td><td>{money(s.amount)}</td><td>{dateFmt(s.deadline)}</td>
      <td><div className="inline-actions"><button className="icon-btn small" onClick={()=>onEdit(s)} title="Edit"><Pencil size={15}/></button><button className="icon-btn small danger-icon" onClick={()=>onDelete(s.id)} title="Delete"><Trash2 size={15}/></button></div></td>
    </tr>)}</tbody></table></div></div>
  </>;
}

function UserManagement({users,setUsers,onToast}) {
  const updateRole = (email, newRole) => {
    setUsers(old => old.map(u => u.email === email ? {...u, role: newRole} : u));
    onToast(`Updated role for ${email}`);
  };
  return <>
    <SectionTitle eyebrow="ADMINISTRATION" title="User management" description="Manage portal users and assign roles."/>
    <div className="panel"><div className="table-wrap"><table><thead><tr><th>USER</th><th>EMAIL</th><th>PHONE</th><th>ROLE</th><th>ACCESS</th></tr></thead><tbody>{users.map(u=><tr key={u.email}>
      <td><div className="user-table"><span className="avatar">{initials(u.name)}</span><b>{u.name}</b></div></td>
      <td>{u.email}</td><td>{u.phone||"—"}</td>
      <td>
        <select className="inline-select" value={u.role} onChange={e=>updateRole(u.email, e.target.value)}>
          <option>Student</option><option>Administrator</option><option>Verification Officer</option><option>Scholarship Officer</option>
        </select>
      </td>
      <td><span className="status success"><i/>Active</span></td>
    </tr>)}</tbody></table></div></div>
  </>;
}

function Reports({apps,schemes}) {
  const approved=apps.filter(a=>["Approved","Disbursed"].includes(a.status)).length;
  const pending=apps.filter(a=>["Submitted","Under Review","Verified"].includes(a.status)).length;
  const rejected=apps.filter(a=>a.status==="Rejected").length;
  const total=apps.length;
  return <>
    <SectionTitle eyebrow="INSIGHTS & ANALYTICS" title="System reports" description="A quick overview of scholarship scheme and application activity."/>
    <div className="stats-grid">
      <div className="stat-card"><div className="stat-icon green"><FileText/></div><div className="stat-number">{total}</div><div className="stat-label">Total applications</div></div>
      <div className="stat-card"><div className="stat-icon blue"><CheckCircle2/></div><div className="stat-number">{approved}</div><div className="stat-label">Approved / disbursed</div></div>
      <div className="stat-card"><div className="stat-icon amber"><Clock3/></div><div className="stat-number">{pending}</div><div className="stat-label">Pending review</div></div>
      <div className="stat-card"><div className="stat-icon purple"><XCircle/></div><div className="stat-number">{rejected}</div><div className="stat-label">Rejected</div></div>
    </div>
    <div className="report-grid">
      <div className="panel">
        <h3>Application status overview</h3><p className="muted">Distribution of portal applications.</p>
        {[["Approved",approved,"#23845b"],["Pending review",pending,"#4778c8"],["Rejected",rejected,"#cf6666"],["Correction required",apps.filter(a=>a.status==="Correction Required").length,"#d59b42"]].map(([label,n,c])=><div className="bar-row" key={label}><div><span>{label}</span><b>{n}</b></div><div className="bar-track"><i style={{width:`${total?Math.max(n/total*100,n?6:0):0}%`,background:c}}/></div></div>)}
      </div>
      <div className="panel">
        <h3>Scheme directory</h3><p className="muted">Current schemes available in the portal.</p>
        <div className="report-big">{schemes.length}</div><span className="muted">Active schemes</span>
        <div className="report-divider"/>
        <div className="report-stat-line"><span>Scholarships</span><b>{schemes.filter(s=>s.type==="Scholarship").length}</b></div>
        <div className="report-stat-line"><span>Fellowships</span><b>{schemes.filter(s=>s.type==="Fellowship").length}</b></div>
        <button className="btn secondary full" onClick={()=>window.print()}><Download size={16}/> Print / save report</button>
      </div>
    </div>
  </>;
}

function Empty({title,text,action}) {return <div className="empty-state"><div className="empty-icon"><FileText size={25}/></div><b>{title}</b><p>{text}</p>{action&&<button className="btn primary" onClick={action}>Explore scholarships</button>}</div>;}
function Modal({title,onClose,children,wide}) {return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className={`modal ${wide?"wide":""}`}><div className="modal-head"><h3>{title}</h3><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18}/></button></div><div className="modal-body">{children}</div></div></div>;}

export default App;