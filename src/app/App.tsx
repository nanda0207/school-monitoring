import { useState, useEffect } from "react";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardList,
  BarChart3, DollarSign, Truck, Building2, Bell, Search, Menu, X,
  TrendingUp, TrendingDown, UserCheck, UserX, Calendar, AlertCircle,
  ChevronDown, ChevronRight, Settings, LogOut, Shield, Cpu, Heart,
  Library, FlaskConical, Trophy, Megaphone, FileText, Package,
  Home, Activity, Star, ArrowUpRight, ArrowDownRight, MoreHorizontal,
  Brain, Wifi, CircleCheck, Clock, Filter, Download, RefreshCw,
  Bus, Dumbbell, Wrench, Globe, Mail, MessageSquare, Compass, Key, Sparkles, Briefcase
} from "lucide-react";

// ─── Role-Based Access Control (RBAC) System ───
const PERMISSIONS = {
  Principal: {
    dashboard: ["view", "export", "ai"],
    analytics: ["view", "ai"],
    students: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    attendance: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    teachers: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    academics: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    homework_track: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    exams: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    communication: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    calendar_events: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    documents: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    mobile_app: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    sdp: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    infrastructure: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    smart_classroom: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    facilities: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    sports: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    health: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    gov_schemes: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    csr: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    reports: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    hr: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    transport: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"],
    finance: ["view", "create", "edit", "delete", "approve", "export", "ai", "config"]
  },
  Teacher: {
    dashboard: ["view", "export", "ai"],
    analytics: ["view", "ai"],
    students: ["view", "create", "edit"],
    attendance: ["view", "create", "edit", "export"],
    teachers: ["view"],
    academics: ["view", "create", "edit", "export"],
    homework_track: ["view", "create", "edit", "export"],
    exams: ["view", "create", "edit", "export"],
    communication: ["view", "create", "edit", "export"],
    calendar_events: ["view", "create", "edit", "export"],
    documents: ["view", "create", "edit", "export"],
    mobile_app: ["view"],
    smart_classroom: ["view", "create", "edit"],
    facilities: ["view", "create"],
    sports: ["view", "edit"],
    health: ["view"]
  },
  Student: {
    dashboard: ["view"],
    analytics: ["view", "ai"],
    students: ["view"],
    attendance: ["view"],
    academics: ["view"],
    homework_track: ["view"],
    exams: ["view"],
    calendar_events: ["view"],
    documents: ["view"],
    mobile_app: ["view"],
    facilities: ["view"],
    sports: ["view"],
    health: ["view"]
  },
  Parent: {
    dashboard: ["view"],
    analytics: ["view", "ai"],
    students: ["view"],
    attendance: ["view"],
    academics: ["view"],
    homework_track: ["view"],
    exams: ["view"],
    communication: ["view", "create"],
    calendar_events: ["view"],
    documents: ["view"],
    mobile_app: ["view"],
    facilities: ["view"],
    sports: ["view"],
    health: ["view"]
  },
  GovOfficer: {
    dashboard: ["view", "export"],
    analytics: ["view", "export", "ai"],
    students: ["view"],
    attendance: ["view"],
    teachers: ["view"],
    academics: ["view"],
    exams: ["view"],
    calendar_events: ["view"],
    documents: ["view"],
    mobile_app: ["view"],
    sdp: ["view", "export"],
    infrastructure: ["view", "export"],
    smart_classroom: ["view", "export"],
    facilities: ["view", "export"],
    sports: ["view", "export"],
    health: ["view", "export"],
    gov_schemes: ["view", "create", "edit", "export"],
    csr: ["view", "export"],
    reports: ["view", "export"],
    hr: ["view"],
    transport: ["view"],
    finance: ["view"]
  }
};

const hasPermission = (role, moduleId, action) => {
  const rolePerms = PERMISSIONS[role];
  if (!rolePerms) return false;
  const moduleActions = rolePerms[moduleId];
  return moduleActions ? moduleActions.includes(action) : false;
};

import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// â”€â”€â”€ Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const attendanceTrend = [
  { month: "Jan", students: 94, teachers: 97 },
  { month: "Feb", students: 91, teachers: 96 },
  { month: "Mar", students: 96, teachers: 98 },
  { month: "Apr", students: 89, teachers: 95 },
  { month: "May", students: 93, teachers: 97 },
  { month: "Jun", students: 95, teachers: 99 },
  { month: "Jul", students: 97, teachers: 98 },
];

const performanceTrend = [
  { subject: "Math", grade8: 72, grade9: 68, grade10: 74 },
  { subject: "Science", grade8: 78, grade9: 75, grade10: 80 },
  { subject: "English", grade8: 82, grade9: 80, grade10: 85 },
  { subject: "History", grade8: 70, grade9: 73, grade10: 71 },
  { subject: "Hindi", grade8: 88, grade9: 86, grade10: 84 },
];

const feeCollection = [
  { month: "Jan", collected: 420000, pending: 80000 },
  { month: "Feb", collected: 380000, pending: 120000 },
  { month: "Mar", collected: 460000, pending: 40000 },
  { month: "Apr", collected: 430000, pending: 70000 },
  { month: "May", collected: 390000, pending: 110000 },
  { month: "Jun", collected: 470000, pending: 30000 },
  { month: "Jul", collected: 450000, pending: 50000 },
];

const gradeDistribution = [
  { name: "A+", value: 18, color: "#2563EB" },
  { name: "A", value: 28, color: "#10B981" },
  { name: "B+", value: 22, color: "#F59E0B" },
  { name: "B", value: 16, color: "#8B5CF6" },
  { name: "C", value: 11, color: "#64748B" },
  { name: "F", value: 5, color: "#EF4444" },
];

const recentActivities = [
  { id: 1, type: "alert", icon: AlertCircle, color: "text-red-500", text: "12 students absent in Grade 10-A", time: "5m ago" },
  { id: 2, type: "success", icon: CircleCheck, color: "text-emerald-500", text: "Mid-term results published for Grade 8", time: "23m ago" },
  { id: 3, type: "info", icon: Bell, color: "text-blue-500", text: "Parent-Teacher meeting scheduled for Aug 15", time: "1h ago" },
  { id: 4, type: "warning", icon: Clock, color: "text-amber-500", text: "Fee deadline approaching â€” 47 pending payments", time: "2h ago" },
  { id: 5, type: "success", icon: UserCheck, color: "text-emerald-500", text: "New teacher Mr. Rajesh Kumar onboarded", time: "3h ago" },
  { id: 6, type: "info", icon: Cpu, color: "text-blue-500", text: "AI predicted 8 dropout-risk students flagged", time: "5h ago" },
];

const topStudents = [
  { name: "Priya Sharma", grade: "10-A", score: 98.4, trend: "up" },
  { name: "Arjun Mehta", grade: "9-B", score: 97.1, trend: "up" },
  { name: "Sneha Patel", grade: "10-B", score: 96.8, trend: "down" },
  { name: "Rohit Gupta", grade: "8-A", score: 96.2, trend: "up" },
  { name: "Ananya Iyer", grade: "9-A", score: 95.9, trend: "up" },
];

const teacherPerformance = [
  { name: "Mrs. Kavitha", subject: "Mathematics", score: 94, classes: 6 },
  { name: "Mr. Suresh", subject: "Science", score: 91, classes: 5 },
  { name: "Mrs. Deepa", subject: "English", score: 96, classes: 7 },
  { name: "Mr. Arun", subject: "History", score: 88, classes: 5 },
];

const upcomingEvents = [
  { date: "Aug 10", event: "Annual Sports Day", type: "sports" },
  { date: "Aug 15", event: "Independence Day Celebration", type: "cultural" },
  { date: "Aug 18", event: "Parent-Teacher Meeting", type: "academic" },
  { date: "Aug 22", event: "Unit Test â€” Grade 9 & 10", type: "exam" },
  { date: "Sep 01", event: "Science Exhibition", type: "academic" },
];

// â”€â”€â”€ Navigation Structure â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const navGroups = [
  {
    label: "Overview",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "analytics", label: "AI Analytics & Smart Reports", icon: Brain },
    ]
  },
  {
    label: "Management Modules",
    items: [
      { id: "students", label: "Student Directory", icon: Users },
      { id: "attendance", label: "Student Attendance Management", icon: UserCheck },
      { id: "teachers", label: "Teacher Performance Monitoring", icon: GraduationCap },
      { id: "academics", label: "Academic Progress Tracking", icon: BookOpen },
      { id: "homework_track", label: "Homework & Assignment Tracking", icon: ClipboardList },
      { id: "exams", label: "Examination & Result Analysis", icon: BarChart3 },
      { id: "communication", label: "Parent Communication Portal", icon: MessageSquare },
      { id: "calendar_events", label: "School Calendar & Events", icon: Calendar },
      { id: "documents", label: "Document Management", icon: FileText },
      { id: "mobile_app", label: "Mobile App for All Users", icon: Globe },
      { id: "hr", label: "HR & Payroll Management", icon: UserCheck },
      { id: "transport", label: "Transport & Route Management", icon: Truck },
      { id: "finance", label: "Finance & Fees Management", icon: DollarSign },
    ]
  },
  {
    label: "Facilities & Strategy",
    items: [
      { id: "sdp", label: "School Development Plan (SDP)", icon: Activity },
      { id: "infrastructure", label: "Infrastructure Monitoring", icon: Building2 },
      { id: "smart_classroom", label: "Smart Classroom Management", icon: Cpu },
      { 
        id: "facilities", 
        label: "Library & Laboratory Management", 
        icon: Library,
        children: [
          { label: "Library Catalog", subId: "library" },
          { label: "Laboratory Inventory", subId: "laboratory" }
        ]
      },
      { id: "sports", label: "Sports & Cultural Activities", icon: Trophy },
      { id: "health", label: "Health & Safety Monitoring", icon: Heart },
      { id: "gov_schemes", label: "Government Scheme Tracking", icon: Shield },
      { id: "csr", label: "CSR Project Management", icon: Package },
      { id: "reports", label: "Annual School Performance Reports", icon: FileText }
    ]
  }
];;

// â”€â”€â”€ KPI Cards â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const kpiData = [
  {
    label: "Total Students",
    value: "2,847",
    change: "+124",
    changeType: "up",
    sub: "vs last year",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
    iconBg: "bg-blue-100",
  },
  {
    label: "Total Teachers",
    value: "186",
    change: "+8",
    changeType: "up",
    sub: "vs last year",
    icon: GraduationCap,
    color: "bg-emerald-50 text-emerald-600",
    iconBg: "bg-emerald-100",
  },
  {
    label: "Today Attendance",
    value: "94.7%",
    change: "+1.2%",
    changeType: "up",
    sub: "vs yesterday",
    icon: UserCheck,
    color: "bg-violet-50 text-violet-600",
    iconBg: "bg-violet-100",
  },
  {
    label: "Absent Today",
    value: "151",
    change: "-34",
    changeType: "down",
    sub: "vs yesterday",
    icon: UserX,
    color: "bg-red-50 text-red-600",
    iconBg: "bg-red-100",
  },
  {
    label: "Fee Collected",
    value: "â‚¹4.5L",
    change: "+12%",
    changeType: "up",
    sub: "this month",
    icon: DollarSign,
    color: "bg-amber-50 text-amber-600",
    iconBg: "bg-amber-100",
  },
  {
    label: "Active Classes",
    value: "64",
    change: "100%",
    changeType: "neutral",
    sub: "running now",
    icon: BookOpen,
    color: "bg-sky-50 text-sky-600",
    iconBg: "bg-sky-100",
  },
  {
    label: "School Score",
    value: "87/100",
    change: "+3",
    changeType: "up",
    sub: "performance index",
    icon: Star,
    color: "bg-orange-50 text-orange-600",
    iconBg: "bg-orange-100",
  },
  {
    label: "Pending Tasks",
    value: "23",
    change: "+5",
    changeType: "down",
    sub: "need action",
    icon: AlertCircle,
    color: "bg-rose-50 text-rose-600",
    iconBg: "bg-rose-100",
  },
];

// â”€â”€â”€ Sub-page Components â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function StudentsPage() {
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, directory, admission, academics, behavior
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedRisk, setSelectedRisk] = useState("All");
  const [viewingStudentId, setViewingStudentId] = useState<string | null>(null);

  useEffect(() => {
    const handleTabChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setActiveTab(customEvent.detail);
        setViewingStudentId(null);
      }
    };
    window.addEventListener("student-tab-change", handleTabChange);
    return () => window.removeEventListener("student-tab-change", handleTabChange);
  }, []);

  const studentStats = [
    { label: "Total Students", value: "2,847", sub: "1,495 Boys Â· 1,352 Girls", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Present Today", value: "2,696", sub: "94.7% attendance rate", icon: UserCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "New Admissions", value: "124", sub: "This academic term", icon: Star, color: "text-violet-600", bg: "bg-violet-50" },
    { label: "AI At-Risk Students", value: "34", sub: "8 Critical Â· 12 High Â· 14 Medium", icon: AlertCircle, color: "text-rose-600", bg: "bg-rose-50" }
  ];

  const students = [
    {
      id: "ADM-2024-001",
      name: "Priya Sharma",
      class: "10-A",
      attendance: "98%",
      performance: "96.4%",
      risk: "Low",
      status: "Active",
      father: "Mr. Sharma",
      phone: "+91 98765 00001",
      address: "Miyapur, Hyderabad",
      allergies: "None",
      busNo: "Bus 12",
      booksIssued: "2",
      behaviourScore: "Excellent",
      timeline: ["Admitted to Grade 1 (2017)", "Sports Captain (2024)", "State Science Fair Runner Up (2025)"],
      scholarship: "Merit-based (50% fee waiver)"
    },
    {
      id: "ADM-2024-006",
      name: "Kiran Reddy",
      class: "7-B",
      attendance: "74%",
      performance: "72.1%",
      risk: "Critical",
      status: "Active",
      father: "Mr. Reddy",
      phone: "+91 98765 00006",
      address: "Gachibowli, Hyderabad",
      allergies: "Dust allergy",
      busNo: "Bus 4",
      booksIssued: "0",
      behaviourScore: "Needs Review",
      timeline: ["Admitted to Grade 5 (2024)", "Attendance warning issued (Jul 2026)"],
      scholarship: "None"
    },
    {
      id: "ADM-2024-008",
      name: "Aditya Kumar",
      class: "10-A",
      attendance: "68%",
      performance: "65.3%",
      risk: "High",
      status: "Active",
      father: "Mr. Kumar",
      phone: "+91 98765 00008",
      address: "Kukatpally, Hyderabad",
      allergies: "Peanuts",
      busNo: "Bus 9",
      booksIssued: "1",
      behaviourScore: "Good",
      timeline: ["Admitted to Grade 6 (2022)", "Remedial classes allocated for Math (Aug 2026)"],
      scholarship: "None"
    }
  ];

  const filteredStudents = students.filter(s => {
    const matchesClass = selectedClass === "All" || s.class.startsWith(selectedClass);
    const matchesRisk = selectedRisk === "All" || s.risk === selectedRisk;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesClass && matchesRisk && matchesSearch;
  });

  const selectedStudent = students.find(s => s.id === viewingStudentId);

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Student Lifecycle & Intelligence Hub</h1>
        </div>
        <div className="flex gap-2">
          <button onClick={() => alert("Student register exported to Excel")} className="px-3.5 py-2 text-xs font-semibold border border-slate-200 rounded-lg bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer">
            Export Register
          </button>
          <button onClick={() => alert("New admission intake form opened")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer">
            + Register Student
          </button>
        </div>
      </div>

      {/* RENDER TAB: Dashboard */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {studentStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg`}>
                  <stat.icon size={18} className={stat.color} />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Operational Focus List</h3>
              <div className="space-y-3">
                {students.map((s) => (
                  <div key={s.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/30">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-xs">
                        {s.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-800">{s.name}</div>
                        <div className="text-[10px] text-slate-400">Class {s.class} Â· ID {s.id}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-xs text-right">
                      <div>
                        <div className="text-[9px] text-slate-400 uppercase font-semibold">Attendance</div>
                        <div className="font-medium text-slate-700">{s.attendance}</div>
                      </div>
                      <div>
                        <div className="text-[9px] text-slate-400 uppercase font-semibold">Risk Rating</div>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          s.risk === "Critical" ? "bg-red-100 text-red-700" :
                          s.risk === "High" ? "bg-orange-100 text-orange-700" : "bg-emerald-100 text-emerald-700"
                        }`}>{s.risk}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Recommendations</h3>
              <div className="space-y-3">
                <div className="p-3 bg-red-50/50 border border-red-100 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase bg-red-100 text-red-700 px-2 py-0.5 rounded">Attendance Dip</span>
                  <p className="text-xs font-medium text-slate-700 leading-relaxed">Kiran Reddy's attendance has dipped to 74%. Schedule counselor parent meeting.</p>
                </div>
                <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Scholarship</span>
                  <p className="text-xs font-medium text-slate-700 leading-relaxed">Priya Sharma is eligible for academic excellence scholarship renewals.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RENDER TAB: Directory */}
      {activeTab === "directory" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800">Student Directory</h3>
              <div className="flex gap-2 w-full md:w-auto">
                <input 
                  placeholder="Search name or ID..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-3 py-1.5 text-xs border border-slate-200 rounded-lg outline-none w-full md:w-48 bg-slate-50 focus:bg-white"
                />
                <select 
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="px-2 py-1.5 text-xs border border-slate-200 rounded-lg outline-none bg-white text-slate-700"
                >
                  <option value="All">All Grades</option>
                  <option value="10">Grade 10</option>
                  <option value="7">Grade 7</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredStudents.map((s) => (
                <div key={s.id} className="py-3 flex items-center justify-between hover:bg-slate-50/50 px-2 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                      {s.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">{s.name}</div>
                      <div className="text-[10px] text-slate-400">Class {s.class} Â· ID {s.id}</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setViewingStudentId(s.id)}
                    className="px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                  >
                    View 360Â° Profile
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            {selectedStudent ? (
              <div className="space-y-4">
                <div className="text-center pb-4 border-b border-slate-100">
                  <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center font-extrabold text-lg mx-auto mb-2">
                    {selectedStudent.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <h3 className="font-bold text-slate-800">{selectedStudent.name}</h3>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mt-0.5">Class {selectedStudent.class}</p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between border-b border-slate-50 pb-1.5">
                    <span className="text-slate-400">Student ID</span>
                    <span className="font-semibold text-slate-800 font-mono">{selectedStudent.id}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-1.5">
                    <span className="text-slate-400">Father</span>
                    <span className="font-semibold text-slate-800">{selectedStudent.father}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-1.5">
                    <span className="text-slate-400">Contact</span>
                    <span className="font-semibold text-slate-800">{selectedStudent.phone}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-1.5">
                    <span className="text-slate-400">Allergies</span>
                    <span className="font-semibold text-slate-800">{selectedStudent.allergies}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-1.5">
                    <span className="text-slate-400">Bus Assigned</span>
                    <span className="font-semibold text-slate-800">{selectedStudent.busNo}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-1.5">
                    <span className="text-slate-400">Library Fines</span>
                    <span className="font-semibold text-slate-850">â‚¹0</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-1.5">
                    <span className="text-slate-400">Scholarship</span>
                    <span className="font-semibold text-slate-800 truncate max-w-32">{selectedStudent.scholarship}</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                  <div className="font-bold text-slate-800 flex items-center gap-1.5 mb-1.5">
                    <Activity size={12} className="text-blue-600" />
                    Student Timeline
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-600">
                    {selectedStudent.timeline.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center text-slate-400">
                <Users size={32} className="text-slate-300 mb-2" />
                <p className="text-xs">Select a student from the roster to view 360Â° logs, parent contacts, timelines, and alert matrices.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* RENDER TAB: Admission Workflow */}
      {activeTab === "admission" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Online Admission Approval Workflow</h3>
          <div className="space-y-3">
            {[
              { id: "APP-401", name: "Rohan Varma", class: "Grade 10", status: "Entrance Test Scheduled", parent: "Dr. Varma" },
              { id: "APP-402", name: "Zara Sheikh", class: "Grade 7", status: "Pending Verification", parent: "Mr. Sheikh" }
            ].map((app) => (
              <div key={app.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>{app.name}</strong> Â· <span className="text-slate-500">{app.class} Admission</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Parent: {app.parent} Â· Status: {app.status}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => alert("Approved Admission")} className="px-2.5 py-1 bg-emerald-600 text-white rounded text-[10px] font-bold cursor-pointer">Approve</button>
                  <button onClick={() => alert("Rejected Admission")} className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded text-[10px] font-bold cursor-pointer">Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RENDER TAB: Academics */}
      {activeTab === "academics" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Academic Marks Ledger & Subject Performance</h3>
          <div className="space-y-4">
            {students.map((s) => (
              <div key={s.id} className="space-y-2 border border-slate-150 rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-slate-800">{s.name}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">ID: {s.id} Â· Class Average Rating</p>
                  </div>
                  <span className="text-sm font-extrabold text-blue-600">{s.performance}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: s.performance }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RENDER TAB: Behavior */}
      {activeTab === "behavior" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Student Conduct & Behavior Scorecards</h3>
          <div className="space-y-3">
            {students.map((s) => (
              <div key={s.id} className="flex justify-between items-center p-3 rounded-lg border border-slate-100">
                <div>
                  <span className="text-xs font-bold text-slate-800">{s.name}</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Last warning: None Â· Appraisals active</p>
                </div>
                <span className={`text-xs font-bold ${
                  s.behaviourScore === "Excellent" ? "text-emerald-600" :
                  s.behaviourScore === "Good" ? "text-blue-600" : "text-rose-600"
                }`}>{s.behaviourScore}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function TeachersPage({ selectedRole }: { selectedRole?: string }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedDept, setSelectedDept] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewingTeacherId, setViewingTeacherId] = useState<string | null>(null);

  useEffect(() => {
    const handleTabChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) { setActiveTab(customEvent.detail); setViewingTeacherId(null); }
    };
    window.addEventListener("teacher-tab-change", handleTabChange);
    return () => window.removeEventListener("teacher-tab-change", handleTabChange);
  }, []);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "profiles", label: "Teacher Profiles" },
    { id: "subjects", label: "Subject Allocation" },
    { id: "timetable", label: "Timetable" },
    { id: "lessons", label: "Lesson Completion" },
    { id: "observation", label: "Classroom Observation" },
    { id: "feedback", label: "Student Feedback" },
    { id: "evaluation", label: "Principal Evaluation" },
    { id: "scorecard", label: "Performance Scorecard" },
    { id: "ai", label: "AI Analysis" },
  ];

  const teachers = [
    { id: "TCH-001", name: "Mrs. Kavitha", specialization: "Mathematics", dept: "Science & Math", attendance: "98%", performance: 94, classes: "Grade 10-A, 9-B", workload: "28 hrs/wk", burnoutRisk: "Low", status: "Present", phone: "+91 98765 43210", email: "kavitha@school.edu", qualification: "M.Sc, B.Ed", joining: "12-Jun-2018", experience: "8 Years", lessonPlans: 94, homeworkPending: 3, observationScore: 92, studentRating: 4.8, parentRating: 4.6, principalScore: 95, timetable: [{ period: "Period 1 (8:30 AM)", class: "10-A", subject: "Geometry" }, { period: "Period 3 (10:30 AM)", class: "9-B", subject: "Algebra" }, { period: "Period 5 (1:00 PM)", class: "10-A", subject: "Trigonometry" }] },
    { id: "TCH-002", name: "Mr. Suresh", specialization: "Science (Physics)", dept: "Science & Math", attendance: "94%", performance: 91, classes: "Grade 10-B, 8-C", workload: "32 hrs/wk", burnoutRisk: "Medium", status: "Present", phone: "+91 98765 43211", email: "suresh@school.edu", qualification: "Ph.D, B.Ed", joining: "05-Jan-2020", experience: "12 Years", lessonPlans: 88, homeworkPending: 12, observationScore: 85, studentRating: 4.3, parentRating: 4.1, principalScore: 88, timetable: [{ period: "Period 2 (9:30 AM)", class: "10-B", subject: "Physics Practical" }, { period: "Period 4 (11:30 AM)", class: "8-C", subject: "General Science" }] },
    { id: "TCH-003", name: "Mrs. Deepa", specialization: "English Literature", dept: "Humanities", attendance: "96%", performance: 96, classes: "Grade 9-A, 8-A", workload: "24 hrs/wk", burnoutRisk: "Low", status: "On Leave", phone: "+91 98765 43212", email: "deepa@school.edu", qualification: "M.A (English), B.Ed", joining: "14-Feb-2015", experience: "10 Years", lessonPlans: 100, homeworkPending: 0, observationScore: 97, studentRating: 4.9, parentRating: 4.8, principalScore: 97, timetable: [] },
    { id: "TCH-004", name: "Mr. Arun", specialization: "History & Civics", dept: "Humanities", attendance: "88%", performance: 88, classes: "Grade 10-A, 9-C", workload: "34 hrs/wk", burnoutRisk: "High", status: "Present", phone: "+91 98765 43213", email: "arun@school.edu", qualification: "M.A (History)", joining: "22-Jul-2021", experience: "6 Years", lessonPlans: 72, homeworkPending: 21, observationScore: 79, studentRating: 3.9, parentRating: 3.7, principalScore: 82, timetable: [{ period: "Period 1 (8:30 AM)", class: "9-C", subject: "Indian History" }, { period: "Period 5 (1:00 PM)", class: "10-A", subject: "Civics" }] },
    { id: "TCH-005", name: "Mrs. Priya", specialization: "Hindi Language", dept: "Languages", attendance: "97%", performance: 93, classes: "Grade 8-A, 8-B", workload: "26 hrs/wk", burnoutRisk: "Low", status: "Present", phone: "+91 98765 43214", email: "priya@school.edu", qualification: "M.A (Hindi), B.Ed", joining: "10-Mar-2017", experience: "9 Years", lessonPlans: 96, homeworkPending: 5, observationScore: 90, studentRating: 4.6, parentRating: 4.5, principalScore: 93, timetable: [{ period: "Period 2 (9:30 AM)", class: "8-A", subject: "Hindi Grammar" }, { period: "Period 4 (11:30 AM)", class: "8-B", subject: "Hindi Literature" }] },
    { id: "TCH-006", name: "Mr. Raj", specialization: "Computer Science", dept: "Technology", attendance: "95%", performance: 89, classes: "Grade 9-A, 10-B", workload: "22 hrs/wk", burnoutRisk: "Low", status: "Present", phone: "+91 98765 43215", email: "raj@school.edu", qualification: "M.Tech, B.Ed", joining: "01-Jun-2019", experience: "7 Years", lessonPlans: 85, homeworkPending: 8, observationScore: 87, studentRating: 4.4, parentRating: 4.2, principalScore: 89, timetable: [{ period: "Period 3 (10:30 AM)", class: "9-A", subject: "Python Programming" }, { period: "Period 5 (1:00 PM)", class: "10-B", subject: "Databases" }] },
  ];

  const teacherStats = [
    { label: "Total Teachers", value: "186", sub: "100% contracted", icon: Users, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
    { label: "Present Today", value: "174", sub: "93.5% attendance", icon: UserCheck, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
    { label: "On Leave Today", value: "12", sub: "4 substitutes active", icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
    { label: "Classes Today", value: "48", sub: "Across all sections", icon: Calendar, color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-100" },
    { label: "Pending Lesson Plans", value: "18", sub: "Requires approval", icon: ClipboardList, color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100" },
    { label: "Pending Evaluations", value: "36", sub: "Homework & test sheets", icon: FileText, color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100" },
    { label: "AI Workload Index", value: "78%", sub: "Balanced distribution", icon: Brain, color: "text-teal-600", bg: "bg-teal-50", border: "border-teal-100" },
    { label: "Avg Performance Score", value: "89/100", sub: "Excellent index", icon: Star, color: "text-yellow-600", bg: "bg-yellow-50", border: "border-yellow-100" },
  ];

  const aiAlerts = [
    { color: "text-rose-700", bg: "bg-rose-50", border: "border-rose-100", text: "Mrs. Deepa is on leave. Substituting Period 3 in 9-B with Mrs. Kavitha automatically.", time: "8:00 AM" },
    { color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-100", text: "Mr. Arun flagged for high burnout risk. Teaching 34 hrs/wk exceeds threshold.", time: "Yesterday" },
    { color: "text-blue-700", bg: "bg-blue-50", border: "border-blue-100", text: "AI recommends 'Digital Boards Workshop' for Mr. Arun to reduce manual prep time.", time: "2 days ago" },
  ];

  const filteredTeachers = teachers.filter(t => {
    const matchesDept = selectedDept === "All" || t.dept === selectedDept;
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    const map: Record<string, string> = {
      Present: "bg-emerald-50 text-emerald-700 border border-emerald-100",
      "On Leave": "bg-amber-50 text-amber-700 border border-amber-100",
      Absent: "bg-rose-50 text-rose-700 border border-rose-100",
      Low: "bg-emerald-50 text-emerald-700 border border-emerald-100",
      Medium: "bg-amber-50 text-amber-700 border border-amber-100",
      High: "bg-rose-50 text-rose-700 border border-rose-100",
    };
    return `inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${map[status] ?? "bg-slate-100 text-slate-600"}`;
  };

  const viewingTeacher = teachers.find(t => t.id === viewingTeacherId);

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Teacher Management & Performance Intelligence</h1>
          <p className="text-sm text-slate-400 mt-0.5">Comprehensive faculty monitoring, evaluation, and AI-driven performance insights</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => alert("Faculty list exported")} className="px-3.5 py-2 text-xs font-semibold border border-slate-200 rounded-lg bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer">Export Roster</button>
          <button onClick={() => alert("New teacher form opened")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer">+ Register Faculty</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); setViewingTeacherId(null); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* â”€â”€ OVERVIEW TAB â”€â”€ */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {teacherStats.map(stat => (
              <div key={stat.label} className={`bg-white rounded-xl p-4 border ${stat.border} flex items-center gap-3`}>
                <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}><stat.icon size={18} className={stat.color} /></div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800">Operational Focus Roster</h3>
                <button onClick={() => setActiveTab("profiles")} className="text-xs font-bold text-blue-600 hover:underline cursor-pointer">View All</button>
              </div>
              <div className="space-y-3">
                {teachers.map(t => (
                  <div key={t.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/30 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0">{t.name.split(" ").map(n => n[0]).join("")}</div>
                      <div>
                        <div className="text-xs font-bold text-slate-800">{t.name}</div>
                        <div className="text-[10px] text-slate-400">{t.specialization} Â· {t.dept}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-5 text-xs text-right">
                      <div><div className="text-[9px] text-slate-400 uppercase font-semibold">Plans</div><div className="font-semibold text-slate-700">{t.lessonPlans}% Complete</div></div>
                      <div><div className="text-[9px] text-slate-400 uppercase font-semibold">Evaluation</div><div className="font-semibold text-slate-700">{t.homeworkPending} Reviews</div></div>
                      <div><div className="text-[9px] text-slate-400 uppercase font-semibold">Rating</div><div className="font-bold text-slate-800">{t.performance}/100</div></div>
                      <span className={getStatusBadge(t.status)}>{t.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Teacher Analytics</h3>
              {aiAlerts.map((a, i) => (
                <div key={i} className={`p-3 ${a.bg} border ${a.border} rounded-xl flex gap-2`}>
                  <Brain size={13} className={`${a.color} shrink-0 mt-0.5`} />
                  <div>
                    <p className={`text-xs font-semibold leading-relaxed ${a.color}`}>{a.text}</p>
                    <span className="text-[9px] text-slate-400 mt-0.5 block">{a.time}</span>
                  </div>
                </div>
              ))}
              <div className="pt-3 border-t border-slate-100">
                <p className="text-[11px] text-slate-500 italic leading-relaxed"><strong>AI Workload Suggestion:</strong> Reallocate 2 humanities teaching hours to balance Mr. Arun's invigilation load.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Faculty Workload Distribution</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={[{ name: "Science", hrs: 28 }, { name: "Math", hrs: 32 }, { name: "Languages", hrs: 24 }, { name: "Humanities", hrs: 34 }, { name: "Tech", hrs: 22 }]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="name" tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 10 }} /><Tooltip />
                  <Bar dataKey="hrs" fill="#3B82F6" radius={[4, 4, 0, 0]} name="hrs/week" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Teacher Attendance This Week</h3>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={[{ day: "Mon", rate: 94 }, { day: "Tue", rate: 96 }, { day: "Wed", rate: 93 }, { day: "Thu", rate: 95 }, { day: "Fri", rate: 97 }]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="day" tick={{ fontSize: 10 }} /><YAxis domain={[90, 100]} tick={{ fontSize: 10 }} /><Tooltip />
                  <Line type="monotone" dataKey="rate" stroke="#10B981" strokeWidth={2} dot={{ r: 3 }} name="Attendance %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Avg Performance Trend</h3>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={[{ term: "T1", score: 82 }, { term: "T2", score: 86 }, { term: "T3", score: 89 }]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="term" tick={{ fontSize: 10 }} /><YAxis domain={[70, 100]} tick={{ fontSize: 10 }} /><Tooltip />
                  <Area type="monotone" dataKey="score" stroke="#8B5CF6" fill="#F3E8FF" name="Score" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* â”€â”€ TEACHER PROFILES TAB â”€â”€ */}
      {activeTab === "profiles" && (
        viewingTeacher ? (
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <button onClick={() => setViewingTeacherId(null)} className="px-3.5 py-1.5 text-xs font-bold border border-slate-200 rounded-lg bg-white text-slate-700 hover:bg-slate-50 cursor-pointer">â† Back to Roster</button>
              <h2 className="text-sm font-bold text-slate-800">Teacher Detail Profile</h2>
            </div>
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center font-extrabold text-lg shrink-0">{viewingTeacher.name.split(" ").map(n => n[0]).join("")}</div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-slate-800 text-base">{viewingTeacher.name}</h3>
                  <span className="text-[9px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold font-mono">{viewingTeacher.id}</span>
                  <span className={getStatusBadge(viewingTeacher.status)}>{viewingTeacher.status}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{viewingTeacher.specialization} Â· {viewingTeacher.dept}</p>
                <div className="flex gap-4 mt-1.5 text-[10px] text-slate-400 flex-wrap">
                  <span>ðŸ“… Joined: {viewingTeacher.joining}</span><span>ðŸ’¼ Exp: {viewingTeacher.experience}</span><span>ðŸ“ž {viewingTeacher.phone}</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
                <h4 className="font-bold text-slate-800 text-xs border-b border-slate-200 pb-1.5">Personal & Professional</h4>
                {[["Qualification", viewingTeacher.qualification], ["Email", viewingTeacher.email], ["Department", viewingTeacher.dept], ["Assigned Classes", viewingTeacher.classes], ["Weekly Workload", viewingTeacher.workload]].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs"><span className="text-slate-400">{k}</span><span className="font-semibold text-slate-700 text-right">{v}</span></div>
                ))}
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
                <h4 className="font-bold text-slate-800 text-xs border-b border-slate-200 pb-1.5">Performance Snapshot</h4>
                {[["Lesson Plans", `${viewingTeacher.lessonPlans}% Complete`], ["Pending Reviews", `${viewingTeacher.homeworkPending} files`], ["Observation Score", `${viewingTeacher.observationScore}/100`], ["Student Rating", `${viewingTeacher.studentRating}/5.0`], ["Principal Score", `${viewingTeacher.principalScore}/100`], ["Burnout Risk", viewingTeacher.burnoutRisk]].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs"><span className="text-slate-400">{k}</span><span className="font-semibold text-slate-700">{v}</span></div>
                ))}
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5 md:col-span-2">
                <h4 className="font-bold text-slate-800 text-xs border-b border-slate-200 pb-1.5">Today's Timetable</h4>
                {viewingTeacher.timetable.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {viewingTeacher.timetable.map((slot, i) => (
                      <div key={i} className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs">
                        <div className="text-[10px] text-slate-400">{slot.period}</div>
                        <div className="font-bold text-slate-800">{slot.subject}</div>
                        <div className="text-[10px] text-blue-600 font-semibold">Class {slot.class}</div>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-xs text-slate-400 italic">No classes scheduled today.</p>}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <h3 className="font-bold text-slate-800">Faculty Roster</h3>
              <div className="flex gap-2">
                <input placeholder="Search faculty..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="px-3 py-1.5 text-xs border border-slate-200 rounded-lg outline-none w-48 bg-slate-50 focus:bg-white" />
                <select value={selectedDept} onChange={e => setSelectedDept(e.target.value)} className="px-2 py-1.5 text-xs border border-slate-200 rounded-lg outline-none bg-white text-slate-700 cursor-pointer">
                  <option>All</option><option value="Science & Math">Science & Math</option><option>Humanities</option><option>Languages</option><option>Technology</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead><tr className="border-b border-slate-100">{["Teacher", "Department", "Classes", "Workload", "Burnout Risk", "Status", "Action"].map(h => <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredTeachers.map(t => (
                    <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-[10px] shrink-0">{t.name.split(" ").map(n => n[0]).join("")}</div>
                          <div><div className="font-semibold text-slate-800">{t.name}</div><div className="text-[10px] text-slate-400">{t.specialization}</div></div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-500">{t.dept}</td>
                      <td className="py-3 px-3 text-slate-500">{t.classes}</td>
                      <td className="py-3 px-3 text-slate-500">{t.workload}</td>
                      <td className="py-3 px-3"><span className={getStatusBadge(t.burnoutRisk)}>{t.burnoutRisk}</span></td>
                      <td className="py-3 px-3"><span className={getStatusBadge(t.status)}>{t.status}</span></td>
                      <td className="py-3 px-3"><button onClick={() => setViewingTeacherId(t.id)} className="px-2.5 py-1 text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-lg hover:bg-blue-100 cursor-pointer">View Profile</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* â”€â”€ SUBJECT ALLOCATION TAB â”€â”€ */}
      {activeTab === "subjects" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[{ label: "Total Subjects", value: "18", sub: "Across all grades", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100", icon: BookOpen },
              { label: "Unallocated Slots", value: "3", sub: "Need assignment", color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100", icon: AlertCircle },
              { label: "Avg Subjects/Teacher", value: "2.4", sub: "Balanced load", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", icon: UserCheck }].map(s => (
              <div key={s.label} className={`bg-white rounded-xl p-4 border ${s.border} flex items-center gap-3`}>
                <div className={`${s.bg} p-2.5 rounded-lg shrink-0`}><s.icon size={18} className={s.color} /></div>
                <div><div className="text-xl font-extrabold text-slate-900">{s.value}</div><div className="text-xs font-semibold text-slate-700">{s.label}</div><div className="text-[10px] text-slate-400 mt-0.5">{s.sub}</div></div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800">Subject Allocation Matrix</h3>
              <button className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">+ Assign Subject</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead><tr className="border-b border-slate-100">{["Teacher", "Primary Subject", "Assigned Classes", "Hrs/Week", "Lesson Completion", "Burnout Risk"].map(h => <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {teachers.map(t => (
                    <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-3 font-semibold text-slate-800">{t.name}</td>
                      <td className="py-3 px-3 text-slate-600">{t.specialization}</td>
                      <td className="py-3 px-3 text-slate-500">{t.classes}</td>
                      <td className="py-3 px-3 text-slate-500">{t.workload}</td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className={`h-full rounded-full ${t.lessonPlans >= 90 ? "bg-emerald-500" : t.lessonPlans >= 75 ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${t.lessonPlans}%` }} /></div>
                          <span className={`font-semibold ${t.lessonPlans >= 90 ? "text-emerald-600" : t.lessonPlans >= 75 ? "text-amber-600" : "text-rose-600"}`}>{t.lessonPlans}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-3"><span className={getStatusBadge(t.burnoutRisk)}>{t.burnoutRisk}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Department Subject Coverage</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={[{ dept: "Sci & Math", subjects: 6, teachers: 4 }, { dept: "Humanities", subjects: 5, teachers: 3 }, { dept: "Languages", subjects: 4, teachers: 2 }, { dept: "Technology", subjects: 3, teachers: 2 }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="dept" tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 10 }} /><Tooltip /><Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="subjects" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Subjects" />
                <Bar dataKey="teachers" fill="#10B981" radius={[4, 4, 0, 0]} name="Teachers" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* â”€â”€ TIMETABLE TAB â”€â”€ */}
      {activeTab === "timetable" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800">Operational Timetable Monitor</h3>
              <select className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 outline-none cursor-pointer text-slate-600">
                <option>All Teachers</option>{teachers.map(t => <option key={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div className="space-y-4">
              {teachers.map(t => (
                <div key={t.id} className="space-y-2 border border-slate-100 rounded-xl p-3 bg-slate-50/50">
                  <div className="flex justify-between items-center text-xs">
                    <strong className="text-slate-800">{t.name} <span className="text-slate-400 font-normal">â€” {t.specialization}</span></strong>
                    <span className="text-slate-400">{t.workload}</span>
                  </div>
                  {t.timetable.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      {t.timetable.map((slot, idx) => (
                        <div key={idx} className="bg-white border border-slate-200 p-2.5 rounded-lg text-xs">
                          <div className="text-[10px] text-slate-400 font-semibold">{slot.period}</div>
                          <div className="font-bold text-slate-800">{slot.subject}</div>
                          <div className="text-[10px] text-blue-600 font-semibold">Class {slot.class}</div>
                        </div>
                      ))}
                    </div>
                  ) : <div className="text-xs text-slate-400 italic py-1">No active classes (On Leave / Free Period).</div>}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Leave & Substitution</h3>
              {[{ name: "Mrs. Deepa", type: "Sick Leave", duration: "1 Day (Today)", reason: "Fever", sub: "Mrs. Kavitha assigned" },
                { name: "Mr. Suresh", type: "Casual Leave", duration: "2 Days (Aug 12â€“13)", reason: "Personal", sub: "Pending Assignment" }].map((req, i) => (
                <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-800">{req.name}</span>
                    <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-1.5 py-0.5 rounded-full font-semibold">{req.type}</span>
                  </div>
                  <p className="text-slate-500">Reason: {req.reason} Â· {req.duration}</p>
                  <div className={`text-[10px] p-2 rounded-lg font-semibold ${req.sub.includes("Pending") ? "bg-rose-50 text-rose-700 border border-rose-100" : "bg-emerald-50 text-emerald-700 border border-emerald-100"}`}>{req.sub}</div>
                  {req.sub.includes("Pending") && (
                    <button onClick={() => alert("Substitute assigned")} className="w-full py-1 bg-blue-600 text-white rounded text-[10px] font-semibold hover:bg-blue-700 cursor-pointer">Assign Substitute</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* â”€â”€ LESSON COMPLETION TAB â”€â”€ */}
      {activeTab === "lessons" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[{ label: "Plans Submitted", value: "168", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100", icon: ClipboardList },
              { label: "Approved", value: "144", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", icon: CircleCheck },
              { label: "Pending Approval", value: "18", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100", icon: Clock },
              { label: "Delayed / Overdue", value: "6", color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100", icon: AlertCircle }].map(s => (
              <div key={s.label} className={`bg-white rounded-xl p-4 border ${s.border} flex items-center gap-3`}>
                <div className={`${s.bg} p-2.5 rounded-lg shrink-0`}><s.icon size={18} className={s.color} /></div>
                <div><div className="text-xl font-extrabold text-slate-900">{s.value}</div><div className="text-xs font-semibold text-slate-700">{s.label}</div></div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Lesson Plan Completion Tracker</h3>
            <div className="space-y-4">
              {teachers.map(t => (
                <div key={t.id} className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div><span className="font-semibold text-slate-800">{t.name}</span><span className="text-slate-400 ml-2">{t.specialization}</span></div>
                    <div className="flex items-center gap-3">
                      <span className={`font-bold ${t.lessonPlans >= 90 ? "text-emerald-600" : t.lessonPlans >= 75 ? "text-amber-600" : "text-rose-600"}`}>{t.lessonPlans}%</span>
                      {t.lessonPlans < 80 && <button onClick={() => alert(`Nudge sent to ${t.name}`)} className="px-2 py-0.5 text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-lg cursor-pointer">Nudge</button>}
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${t.lessonPlans >= 90 ? "bg-emerald-500" : t.lessonPlans >= 75 ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${t.lessonPlans}%` }} />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>{Math.round(t.lessonPlans * 0.24)} of 24 topics covered</span>
                    <span>{t.homeworkPending > 0 ? `${t.homeworkPending} evaluations pending` : "All evaluations complete"}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Syllabus Completion by Subject</h3>
            <div className="space-y-3">
              {[{ subject: "Mathematics", completion: 82, teacher: "Mrs. Kavitha", status: "On Track" }, { subject: "Physics", completion: 74, teacher: "Mr. Suresh", status: "On Track" }, { subject: "English Lit", completion: 90, teacher: "Mrs. Deepa", status: "Ahead" }, { subject: "History", completion: 60, teacher: "Mr. Arun", status: "Delayed" }, { subject: "Hindi", completion: 78, teacher: "Mrs. Priya", status: "On Track" }, { subject: "Computer Sci", completion: 85, teacher: "Mr. Raj", status: "On Track" }].map((s, i) => (
                <div key={i} className="flex items-center gap-3 text-xs">
                  <span className="text-slate-600 font-medium w-28 shrink-0">{s.subject}</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden"><div className={`h-full rounded-full ${s.completion >= 85 ? "bg-emerald-500" : s.completion >= 70 ? "bg-blue-500" : "bg-rose-500"}`} style={{ width: `${s.completion}%` }} /></div>
                  <span className={`font-bold w-8 text-right ${s.completion >= 85 ? "text-emerald-600" : s.completion >= 70 ? "text-blue-600" : "text-rose-600"}`}>{s.completion}%</span>
                  <span className="text-slate-400 w-24 text-right">{s.teacher}</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border w-20 text-center ${s.status === "Ahead" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : s.status === "Delayed" ? "bg-rose-50 text-rose-700 border-rose-100" : "bg-blue-50 text-blue-700 border-blue-100"}`}>{s.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* â”€â”€ CLASSROOM OBSERVATION TAB â”€â”€ */}
      {activeTab === "observation" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800">Classroom Observation Reports</h3>
              <button className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">+ Schedule Observation</button>
            </div>
            <div className="space-y-4">
              {teachers.map(t => (
                <div key={t.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">{t.name.split(" ").map(n => n[0]).join("")}</div>
                      <div><div className="text-xs font-bold text-slate-800">{t.name}</div><div className="text-[10px] text-slate-400">{t.specialization} Â· Last observed: 3 weeks ago</div></div>
                    </div>
                    <span className={`text-2xl font-black ${t.observationScore >= 90 ? "text-emerald-600" : t.observationScore >= 80 ? "text-blue-600" : "text-amber-600"}`}>{t.observationScore}<span className="text-sm font-normal text-slate-400">/100</span></span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-[10px]">
                    {[["Content Mastery", Math.round(t.observationScore / 10)], ["Student Engagement", Math.round(t.observationScore / 10.5)], ["Classroom Mgmt", Math.round(t.observationScore / 11)], ["Communication", Math.round(t.observationScore / 10.2)], ["Use of Tech", Math.round(t.observationScore / 12)]].map(([label, score]) => (
                      <div key={label as string} className="bg-white border border-slate-100 rounded-lg p-2 text-center">
                        <div className={`font-bold text-sm ${(score as number) >= 9 ? "text-emerald-600" : (score as number) >= 7 ? "text-blue-600" : "text-amber-600"}`}>{score}/10</div>
                        <div className="text-slate-400 mt-0.5 leading-tight">{label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-slate-500 bg-white border border-slate-100 rounded-lg p-2.5 italic">
                    {t.id === "TCH-001" ? "Excellent student interaction. Clear concept explanations. Recommended for advanced pedagogy workshop." :
                     t.id === "TCH-002" ? "Needs support in Grade 8-C classroom discipline. Recommend peer observation session." :
                     t.id === "TCH-003" ? "Outstanding lesson design and delivery. Very high student satisfaction. Model teacher for others." :
                     t.id === "TCH-004" ? "High administrative workload affecting classroom energy. Recommend workload redistribution." :
                     t.id === "TCH-005" ? "Strong language pedagogy. Students highly engaged during reading activities." :
                     "Innovative use of coding tools. Students show high interest. Recommend lab expansion."}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* â”€â”€ STUDENT FEEDBACK TAB â”€â”€ */}
      {activeTab === "feedback" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Student Feedback Summary</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead><tr className="border-b border-slate-100">{["Teacher", "Student Rating", "Parent Rating", "Clarity", "Engagement", "Fairness", "Sentiment"].map(h => <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {teachers.map(t => (
                    <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-3 font-semibold text-slate-800">{t.name}</td>
                      <td className="py-3 px-3"><span className="text-amber-500">â˜…</span> <span className="font-bold">{t.studentRating}</span>/5</td>
                      <td className="py-3 px-3"><span className="text-amber-500">â˜…</span> <span className="font-bold">{t.parentRating}</span>/5</td>
                      <td className="py-3 px-3 text-slate-500">{(Math.min(t.studentRating * 1.05, 5)).toFixed(1)}/5</td>
                      <td className="py-3 px-3 text-slate-500">{(t.studentRating * 0.97).toFixed(1)}/5</td>
                      <td className="py-3 px-3 text-slate-500">{(Math.min(t.studentRating * 1.02, 5)).toFixed(1)}/5</td>
                      <td className="py-3 px-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${t.studentRating >= 4.5 ? "bg-emerald-50 text-emerald-700 border-emerald-100" : t.studentRating >= 4.0 ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-amber-50 text-amber-700 border-amber-100"}`}>{t.studentRating >= 4.5 ? "Excellent" : t.studentRating >= 4.0 ? "Good" : "Needs Improvement"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Recent Student Comments</h3>
              {[{ teacher: "Mrs. Kavitha", comment: "Explains formulas very clearly. Makes math fun with real-world examples.", grade: "10-A" },
                { teacher: "Mrs. Deepa", comment: "Best English teacher. Encourages creative writing and open discussion.", grade: "9-A" },
                { teacher: "Mr. Suresh", comment: "Physics experiments are engaging. Could improve pacing in theory sessions.", grade: "10-B" },
                { teacher: "Mr. Arun", comment: "History lessons are informative but could use more visual aids and maps.", grade: "9-C" }].map((c, i) => (
                <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs">
                  <div className="flex justify-between items-center mb-1"><span className="font-semibold text-slate-800">{c.teacher}</span><span className="text-[10px] text-slate-400">Grade {c.grade}</span></div>
                  <p className="text-slate-500 italic">"{c.comment}"</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Rating Distribution</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={teachers.map(t => ({ name: t.name.split(" ").slice(-1)[0], students: t.studentRating, parents: t.parentRating }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="name" tick={{ fontSize: 10 }} /><YAxis domain={[0, 5]} tick={{ fontSize: 10 }} /><Tooltip /><Legend wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="students" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Students" />
                  <Bar dataKey="parents" fill="#10B981" radius={[4, 4, 0, 0]} name="Parents" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* â”€â”€ PRINCIPAL EVALUATION TAB â”€â”€ */}
      {activeTab === "evaluation" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800">Principal Evaluation Dashboard</h3>
              <button className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">+ New Evaluation</button>
            </div>
            <div className="space-y-4">
              {teachers.map(t => (
                <div key={t.id} className="p-4 border border-slate-100 rounded-xl space-y-3 bg-slate-50/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">{t.name.split(" ").map(n => n[0]).join("")}</div>
                      <div><div className="text-xs font-bold text-slate-800">{t.name}</div><div className="text-[10px] text-slate-400">{t.specialization} Â· Term 1 Evaluation</div></div>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-black ${t.principalScore >= 90 ? "text-emerald-600" : t.principalScore >= 80 ? "text-blue-600" : "text-amber-600"}`}>{t.principalScore}</div>
                      <div className="text-[10px] text-slate-400">/ 100</div>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${t.principalScore >= 90 ? "bg-emerald-500" : t.principalScore >= 80 ? "bg-blue-500" : "bg-amber-500"}`} style={{ width: `${t.principalScore}%` }} />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px]">
                    {[["Punctuality", Math.round(t.principalScore * 0.98)], ["Curriculum Adherence", Math.round(t.principalScore * 0.96)], ["Student Relations", Math.min(100, Math.round(t.principalScore * 1.02))], ["Professional Dev", Math.round(t.principalScore * 0.94)]].map(([label, score]) => (
                      <div key={label as string} className="bg-white border border-slate-100 rounded-lg p-2 text-center">
                        <div className={`font-bold text-sm ${(score as number) >= 90 ? "text-emerald-600" : (score as number) >= 80 ? "text-blue-600" : "text-amber-600"}`}>{score}</div>
                        <div className="text-slate-400 mt-0.5 leading-tight">{label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => alert(`Evaluation submitted for ${t.name}`)} className="px-3 py-1 text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg cursor-pointer hover:bg-emerald-100">Submit Evaluation</button>
                    <button onClick={() => alert(`Remarks added for ${t.name}`)} className="px-3 py-1 text-[10px] font-semibold bg-slate-100 text-slate-600 rounded-lg cursor-pointer hover:bg-slate-200">Add Remarks</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* â”€â”€ PERFORMANCE SCORECARD TAB â”€â”€ */}
      {activeTab === "scorecard" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Faculty Performance Scorecard â€” Term 1, 2026</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead><tr className="border-b border-slate-100">{["Teacher", "Attendance", "Lesson Plans", "Observation", "Student Rating", "Principal Score", "KPI Score", "Grade"].map(h => <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {teachers.map(t => {
                    const kpi = Math.round((parseFloat(t.attendance) * 0.2 + t.lessonPlans * 0.2 + t.observationScore * 0.2 + t.studentRating * 20 * 0.2 + t.principalScore * 0.2));
                    const grade = kpi >= 90 ? "A+" : kpi >= 80 ? "A" : kpi >= 70 ? "B+" : "B";
                    return (
                      <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3 px-3 font-semibold text-slate-800">{t.name}</td>
                        <td className="py-3 px-3 text-slate-600">{t.attendance}</td>
                        <td className="py-3 px-3"><span className={t.lessonPlans >= 90 ? "text-emerald-600 font-semibold" : t.lessonPlans >= 75 ? "text-amber-600 font-semibold" : "text-rose-600 font-semibold"}>{t.lessonPlans}%</span></td>
                        <td className="py-3 px-3 text-slate-600">{t.observationScore}/100</td>
                        <td className="py-3 px-3"><span className="text-amber-500">â˜…</span> {t.studentRating}/5</td>
                        <td className="py-3 px-3 text-slate-600">{t.principalScore}/100</td>
                        <td className="py-3 px-3 font-bold text-blue-600">{kpi}/100</td>
                        <td className="py-3 px-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${grade === "A+" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : grade === "A" ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-amber-50 text-amber-700 border-amber-100"}`}>{grade}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Department Rankings</h3>
              {[{ rank: 1, name: "Science & Math", rating: "92.5%", teachers: "4 teachers" }, { rank: 2, name: "Languages", rating: "90.2%", teachers: "2 teachers" }, { rank: 3, name: "Technology", rating: "89.0%", teachers: "2 teachers" }, { rank: 4, name: "Humanities", rating: "88.1%", teachers: "2 teachers" }].map(dept => (
                <div key={dept.rank} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${dept.rank === 1 ? "bg-yellow-100 text-yellow-700" : "bg-slate-100 text-slate-600"}`}>{dept.rank}</span>
                    <div><div className="text-xs font-bold text-slate-800">{dept.name}</div><div className="text-[10px] text-slate-400">{dept.teachers}</div></div>
                  </div>
                  <span className={`text-xs font-bold ${dept.rank === 1 ? "text-emerald-600" : "text-blue-600"}`}>{dept.rating}</span>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Performance Trend (All Terms)</h3>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={[{ term: "T1'25", score: 82 }, { term: "T2'25", score: 85 }, { term: "T3'25", score: 87 }, { term: "T1'26", score: 89 }]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="term" tick={{ fontSize: 10 }} /><YAxis domain={[70, 100]} tick={{ fontSize: 10 }} /><Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 4 }} name="Avg Score" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* â”€â”€ AI ANALYSIS TAB â”€â”€ */}
      {activeTab === "ai" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[{ label: "Burnout Risk Flags", value: "1", sub: "Mr. Arun â€” High risk", color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100", icon: Brain },
              { label: "AI Model Accuracy", value: "93.2%", sub: "Based on 6-term data", color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100", icon: Activity },
              { label: "Training Suggestions", value: "4", sub: "Auto-recommendations", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100", icon: Star }].map(s => (
              <div key={s.label} className={`bg-white rounded-xl p-4 border ${s.border} flex items-center gap-3`}>
                <div className={`${s.bg} p-2.5 rounded-lg shrink-0`}><s.icon size={18} className={s.color} /></div>
                <div><div className="text-xl font-extrabold text-slate-900">{s.value}</div><div className="text-xs font-semibold text-slate-700">{s.label}</div><div className="text-[10px] text-slate-400 mt-0.5">{s.sub}</div></div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800">AI Performance Insights Per Teacher</h3>
                <span className="text-[10px] font-bold bg-violet-50 text-violet-600 border border-violet-100 px-2 py-1 rounded-lg">AI Engine v2.4</span>
              </div>
              <div className="space-y-3">
                {[{ teacher: "Mrs. Kavitha", insight: "Top performer this term. Lesson completion 94%. Recommended for 'Master Educator' recognition award.", bg: "bg-emerald-50", border: "border-emerald-100", color: "text-emerald-700" },
                  { teacher: "Mr. Arun", insight: "High burnout risk detected. Teaching 34 hrs/wk above 28 hr threshold. Recommend reassigning 2 extra-curricular duties.", bg: "bg-rose-50", border: "border-rose-100", color: "text-rose-700" },
                  { teacher: "Mr. Suresh", insight: "Classroom management score dipped in Grade 8-C. AI recommends peer observation with Mrs. Kavitha.", bg: "bg-amber-50", border: "border-amber-100", color: "text-amber-700" },
                  { teacher: "Mrs. Deepa", insight: "Perfect lesson completion (100%). Student satisfaction 4.9/5. AI recommends as mentor for new teachers.", bg: "bg-emerald-50", border: "border-emerald-100", color: "text-emerald-700" },
                  { teacher: "Mrs. Priya", insight: "Strong consistency in teaching. AI predicts 3% performance improvement next term with current trajectory.", bg: "bg-blue-50", border: "border-blue-100", color: "text-blue-700" },
                  { teacher: "Mr. Raj", insight: "Innovation index high. AI recommends expanding CS lab for hands-on learning sessions.", bg: "bg-blue-50", border: "border-blue-100", color: "text-blue-700" }].map((item, i) => (
                  <div key={i} className={`flex items-start gap-3 p-3 ${item.bg} border ${item.border} rounded-xl`}>
                    <Brain size={13} className={`${item.color} shrink-0 mt-0.5`} />
                    <div><span className={`text-[10px] font-bold ${item.color}`}>{item.teacher}</span><p className="text-xs text-slate-700 font-medium mt-0.5 leading-relaxed">{item.insight}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">KPI Tracking Dashboard</h3>
                {[{ label: "Lesson Plan Rate", value: 86.8, target: 90, unit: "%" }, { label: "Avg Attendance", value: 94.7, target: 95, unit: "%" }, { label: "Evaluation Rate", value: 78.2, target: 85, unit: "%" }, { label: "Parent Satisfaction", value: 91.0, target: 90, unit: "%" }, { label: "Observation Score", value: 88.3, target: 85, unit: "%" }].map((kpi, i) => {
                  const ok = kpi.value >= kpi.target;
                  return (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-600 font-medium">{kpi.label}</span>
                        <span className={`font-bold ${ok ? "text-emerald-600" : "text-amber-600"}`}>{kpi.value}{kpi.unit} <span className="text-slate-400 font-normal">/ {kpi.target}{kpi.unit}</span></span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${ok ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${Math.min(kpi.value, 100)}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Training Recommendations</h3>
                {[{ teacher: "Mr. Arun", training: "Workload Management Workshop", urgency: "High" }, { teacher: "Mr. Suresh", training: "Classroom Discipline Peer Session", urgency: "Medium" }, { teacher: "Mr. Raj", training: "Smart Classroom Tech Certification", urgency: "Low" }, { teacher: "Mrs. Priya", training: "Digital Pedagogy Bootcamp", urgency: "Low" }].map((rec, i) => (
                  <div key={i} className="flex items-start justify-between text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-xl gap-2">
                    <div><div className="font-semibold text-slate-800">{rec.teacher}</div><div className="text-slate-400 mt-0.5">{rec.training}</div></div>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${rec.urgency === "High" ? "bg-rose-50 text-rose-700" : rec.urgency === "Medium" ? "bg-amber-50 text-amber-700" : "bg-blue-50 text-blue-700"}`}>{rec.urgency}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


function AcademicsPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedClass, setSelectedClass] = useState("Grade 10-A");
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  useEffect(() => {
    const handleTabChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setActiveTab(customEvent.detail);
      }
    };
    window.addEventListener("academic-tab-change", handleTabChange);
    return () => window.removeEventListener("academic-tab-change", handleTabChange);
  }, []);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "records", label: "Student Records" },
    { id: "subjects", label: "Subject Performance" },
    { id: "assignments", label: "Assignment Tracking" },
    { id: "progress-cards", label: "Progress Cards" },
    { id: "comparison", label: "Class Comparison" },
    { id: "weak-subjects", label: "Weak Subjects" },
    { id: "outcomes", label: "Learning Outcomes" },
    { id: "trends", label: "Progress Trends" },
    { id: "ai-insights", label: "AI Insights" },
    { id: "parent-reports", label: "Parent Reports" },
  ];

  const students = [
    { id: "STU-001", name: "Aarav Sharma", class: "Grade 10-A", average: 92, subjects: { Math: 95, Science: 94, English: 90, Social: 89, Hindi: 92 }, assignments: "12/12 Completed", weakSubject: "Social Science", parentReportStatus: "Delivered", parentSeen: "Yes" },
    { id: "STU-002", name: "Ananya Iyer", class: "Grade 10-A", average: 88, subjects: { Math: 82, Science: 89, English: 95, Social: 86, Hindi: 88 }, assignments: "11/12 Completed", weakSubject: "Mathematics", parentReportStatus: "Delivered", parentSeen: "Yes" },
    { id: "STU-003", name: "Kabir Verma", class: "Grade 10-A", average: 74, subjects: { Math: 68, Science: 72, English: 78, Social: 75, Hindi: 77 }, assignments: "9/12 Completed", weakSubject: "Mathematics", parentReportStatus: "Sent", parentSeen: "No" },
    { id: "STU-004", name: "Meera Nair", class: "Grade 10-A", average: 95, subjects: { Math: 98, Science: 96, English: 94, Social: 93, Hindi: 94 }, assignments: "12/12 Completed", weakSubject: "None", parentReportStatus: "Delivered", parentSeen: "Yes" },
    { id: "STU-005", name: "Rohan Das", class: "Grade 10-A", average: 62, subjects: { Math: 55, Science: 60, English: 68, Social: 64, Hindi: 63 }, assignments: "8/12 Completed", weakSubject: "Mathematics", parentReportStatus: "Sent", parentSeen: "No" },
  ];

  const academicStats = [
    { label: "Grade Average Score", value: "82.2%", sub: "Term 1 average", icon: Star, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Curriculum Complete", value: "76.4%", sub: "Slightly ahead of target", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Assignment Submissions", value: "90.5%", sub: "1,248 total homeworks", icon: ClipboardList, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "AI Academic Health", value: "94/100", sub: "Excellent progress index", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const getBadgeStyle = (status: string) => {
    if (status === "Delivered" || status === "Yes" || status === "None") {
      return "bg-emerald-50 text-emerald-700 border border-emerald-100";
    }
    if (status === "Sent" || status === "No") {
      return "bg-amber-50 text-amber-700 border border-amber-100";
    }
    return "bg-rose-50 text-rose-700 border border-rose-100";
  };

  const selectedStudentData = students.find(s => s.id === selectedStudent);

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Academic Progress Tracking & Student Intelligence</h1>
          <p className="text-sm text-slate-400 mt-0.5">Holistic analysis of performance, outcomes, and parent-aligned reports</p>
        </div>
        <button onClick={() => alert("Academic Report Exported")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shrink-0">
          Export Academic Report
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); setSelectedStudent(null); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {academicStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}>
                  <stat.icon size={18} className={stat.color} />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800">Top Performing Students</h3>
                <button onClick={() => setActiveTab("records")} className="text-xs font-bold text-blue-600 hover:underline cursor-pointer">View All Records</button>
              </div>
              <div className="space-y-3">
                {students.map(s => (
                  <div key={s.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/30 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">{s.name[0]}</div>
                      <div>
                        <div className="text-xs font-bold text-slate-800">{s.name}</div>
                        <div className="text-[10px] text-slate-450">{s.class} · {s.assignments} Assignments</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <span className="text-slate-400">Average Score</span>
                      <span className={`text-sm font-black ${s.average >= 90 ? "text-emerald-600" : s.average >= 80 ? "text-blue-600" : s.average >= 70 ? "text-amber-600" : "text-rose-600"}`}>{s.average}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Academic Alerts</h3>
              <div className="space-y-3">
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-1.5"><Brain size={13} className="text-rose-700" /><span className="text-[10px] font-bold text-rose-700 uppercase">Weak Subject Flag</span></div>
                  <p className="text-xs font-semibold text-rose-800 leading-relaxed">3 students in {selectedClass} are flagged at risk in Mathematics. Recommending extra support tutorials.</p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-1.5"><Brain size={13} className="text-blue-700" /><span className="text-[10px] font-bold text-blue-700 uppercase">Learning Outcome Peak</span></div>
                  <p className="text-xs font-semibold text-blue-800 leading-relaxed">Quadratic Equations comprehension reached 94% across Section A. Target successfully achieved.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── STUDENT RECORDS TAB ── */}
      {activeTab === "records" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h3 className="font-bold text-slate-800">Student Academic Directory</h3>
            <div className="flex gap-2">
              <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} className="px-2 py-1.5 text-xs border border-slate-200 rounded-lg outline-none bg-white text-slate-700 cursor-pointer">
                <option>Grade 10-A</option><option>Grade 10-B</option><option>Grade 9-A</option>
              </select>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100">
                  {["Student", "Average Score", "Assignments", "Weakest Subject", "Parent Progress Card", "Action"].map(h => (
                    <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {students.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-semibold text-slate-800">{s.name}</td>
                    <td className="py-3 px-3 font-bold text-blue-600">{s.average}%</td>
                    <td className="py-3 px-3 text-slate-500">{s.assignments}</td>
                    <td className="py-3 px-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${s.weakSubject === "None" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-rose-50 text-rose-700 border-rose-100"}`}>{s.weakSubject}</span></td>
                    <td className="py-3 px-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(s.parentReportStatus)}`}>{s.parentReportStatus}</span></td>
                    <td className="py-3 px-3">
                      <button onClick={() => { setSelectedStudent(s.id); setActiveTab("progress-cards"); }} className="px-2.5 py-1 text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-lg hover:bg-blue-100 cursor-pointer">View Progress</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── SUBJECT PERFORMANCE TAB ── */}
      {activeTab === "subjects" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Subject Performance Analysis</h3>
            <div className="space-y-4">
              {Object.entries({ Math: 81, Science: 84, English: 90, Social: 79, Hindi: 82 }).map(([sub, avg]) => (
                <div key={sub} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-800">{sub}</span>
                    <span className="text-blue-600">{avg}% average</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${avg}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Subject-wise Grade Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={[{ name: "Math", Avg: 81, High: 98 }, { name: "Science", Avg: 84, High: 96 }, { name: "English", Avg: 90, High: 95 }, { name: "Social", Avg: 79, High: 93 }, { name: "Hindi", Avg: 82, High: 94 }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="name" tick={{ fontSize: 10 }} /><YAxis domain={[0, 100]} tick={{ fontSize: 10 }} /><Tooltip /><Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="Avg" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Average Score %" />
                <Bar dataKey="High" fill="#10B981" radius={[4, 4, 0, 0]} name="Highest Score %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── ASSIGNMENT TRACKING TAB ── */}
      {activeTab === "assignments" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800">Classroom Homework & Assignment Submissions</h3>
              <button className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">+ Add Assignment</button>
            </div>
            <div className="space-y-4">
              {[{ title: "Algebra Chapter 3 Homework", subject: "Math", submitted: "38/40", date: "Due Today", status: "On Time" },
                { title: "Wave Mechanics Lab Record", subject: "Science", submitted: "32/40", date: "Due Yesterday", status: "Overdue" },
                { title: "Civics Constitution Revision Sheet", subject: "Social Science", submitted: "40/40", date: "Due 3 days ago", status: "Completed" }].map((a, idx) => (
                <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-bold text-slate-800 block">{a.title}</span>
                    <span className="text-[10px] text-slate-400">{a.subject} · {a.date}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-slate-700">Submissions: {a.submitted}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${a.status === "Completed" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : a.status === "Overdue" ? "bg-rose-50 text-rose-700 border-rose-100" : "bg-blue-50 text-blue-700 border-blue-100"}`}>{a.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── PROGRESS CARDS TAB ── */}
      {activeTab === "progress-cards" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Student Progress Cards</h3>
            <select value={selectedStudent || ""} onChange={e => setSelectedStudent(e.target.value || null)} className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 outline-none cursor-pointer text-slate-600 bg-white">
              <option value="">Select a student...</option>
              {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          {selectedStudentData ? (
            <div className="p-5 border border-slate-200 rounded-xl space-y-4 bg-slate-50/30">
              <div className="flex flex-col sm:flex-row justify-between gap-3 pb-3 border-b border-slate-200">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{selectedStudentData.name}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{selectedStudentData.class} · Academic Term 1</p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-slate-400">Cumulative Average Score</span>
                  <div className="text-xl font-black text-blue-600">{selectedStudentData.average}%</div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {Object.entries(selectedStudentData.subjects).map(([subject, score]) => (
                  <div key={subject} className="bg-white border border-slate-150 rounded-xl p-3 text-center">
                    <span className="text-[10px] text-slate-400 font-semibold block">{subject}</span>
                    <strong className="text-base text-slate-800 font-extrabold mt-1 block">{score}%</strong>
                  </div>
                ))}
              </div>
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl">
                <span className="text-[10px] font-bold text-blue-700 uppercase block mb-1">AI Teacher Assessment</span>
                <p className="text-xs text-slate-700 italic leading-relaxed">
                  {selectedStudentData.average >= 90 ? "Excellent understanding across all key subjects. Ready to challenge with higher level problems." :
                   selectedStudentData.average >= 70 ? "Consistent effort visible. Needs focused revision in Mathematics formulas to secure an A-grade." :
                   "Requires urgent targeted practice sessions in Mathematics. Peer tutoring and extra worksheets assigned."}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic text-center py-8">Select a student from the dropdown list above to render their detailed progress card report.</p>
          )}
        </div>
      )}

      {/* ── CLASS COMPARISON TAB ── */}
      {activeTab === "comparison" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Class Performance Comparison</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead><tr className="border-b border-slate-100">{["Class Section", "Class Strength", "Math Average", "Science Average", "Overall Average", "Rank"].map(h => <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-slate-50">
                  {[{ name: "Grade 10-A", strength: "40 Students", Math: "81%", Science: "84%", Overall: "82.2%", rank: 1 },
                    { name: "Grade 10-B", strength: "38 Students", Math: "76%", Science: "78%", Overall: "77.5%", rank: 2 },
                    { name: "Grade 9-A", strength: "42 Students", Math: "79%", Science: "81%", Overall: "80.1%", rank: 3 }].map(c => (
                    <tr key={c.name} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-3 font-semibold text-slate-800">{c.name}</td>
                      <td className="py-3 px-3 text-slate-550">{c.strength}</td>
                      <td className="py-3 px-3 text-slate-600">{c.Math}</td>
                      <td className="py-3 px-3 text-slate-600">{c.Science}</td>
                      <td className="py-3 px-3 font-bold text-blue-600">{c.Overall}</td>
                      <td className="py-3 px-3"><span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[10px]">{c.rank}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Class average score metrics</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={[{ name: "10-A", Avg: 82.2 }, { name: "10-B", Avg: 77.5 }, { name: "9-A", Avg: 80.1 }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="name" tick={{ fontSize: 10 }} /><YAxis domain={[50, 100]} tick={{ fontSize: 10 }} /><Tooltip />
                <Bar dataKey="Avg" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Overall Average Score %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── WEAK SUBJECT IDENTIFICATION TAB ── */}
      {activeTab === "weak-subjects" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Weak Subject Alerts & Focus Areas</h3>
            <div className="space-y-4">
              {students.filter(s => s.weakSubject !== "None").map(s => (
                <div key={s.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-bold text-slate-800 block">{s.name} ({s.class})</span>
                    <span className="text-[10px] text-slate-400">Requires targeting in weakest subject: <strong className="text-rose-600">{s.weakSubject}</strong></span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => alert(`Extra worksheet dispatched for ${s.name}`)} className="px-3 py-1 text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-lg hover:bg-blue-100 cursor-pointer">Dispatch Sheet</button>
                    <button onClick={() => alert(`Parent notification sent`)} className="px-3 py-1 text-[10px] font-semibold bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 cursor-pointer">Notify Parent</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── LEARNING OUTCOMES TAB ── */}
      {activeTab === "outcomes" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">CBSE Learning Outcomes Mastery</h3>
            <div className="space-y-4">
              {[{ topic: "Linear Algebra Equations", mastery: 92, status: "Mastered" },
                { topic: "Newtonian Gravity Laws", mastery: 74, status: "Partial Mastery" },
                { topic: "Organic Chemistry Carbon Compounds", mastery: 58, status: "Requires Focus" }].map((o, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-850">{o.topic}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${o.status === "Mastered" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : o.status === "Partial Mastery" ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-rose-50 text-rose-700 border-rose-100"}`}>{o.status}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className={`h-2 rounded-full ${o.mastery >= 85 ? "bg-emerald-500" : o.mastery >= 70 ? "bg-blue-500" : "bg-rose-500"}`} style={{ width: `${o.mastery}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── PROGRESS TRENDS TAB ── */}
      {activeTab === "trends" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Grade Progress Trends (Active Year)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={[{ term: "Weekly Test 1", Average: 76 }, { term: "Weekly Test 2", Average: 78 }, { term: "Monthly Test 1", Average: 81 }, { term: "Term 1 Exam", Average: 82.2 }]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="term" tick={{ fontSize: 10 }} /><YAxis domain={[50, 100]} tick={{ fontSize: 10 }} /><Tooltip />
              <Line type="monotone" dataKey="Average" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 4 }} name="Average Score %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* ── AI INSIGHTS TAB ── */}
      {activeTab === "ai-insights" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Predictive Learning Performance</h3>
              <div className="space-y-3">
                {[{ name: "Aarav Sharma", target: "94%", trajectory: "Improving", color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-100" },
                  { name: "Kabir Verma", target: "78%", trajectory: "Stable", color: "text-blue-700", bg: "bg-blue-50", border: "border-blue-100" },
                  { name: "Rohan Das", target: "68%", trajectory: "At Risk", color: "text-rose-700", bg: "bg-rose-50", border: "border-rose-100" }].map((p, i) => (
                  <div key={i} className={`flex justify-between items-center p-3 rounded-xl border ${p.border} ${p.bg} text-xs font-semibold`}>
                    <span className="text-slate-800">{p.name}</span>
                    <div className="flex gap-4">
                      <span>Predicted: {p.target}</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${p.color}`}>{p.trajectory}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Intervention Engine</h3>
              {[{ target: "Mathematics Tutorials", status: "Active", size: "12 Students" },
                { target: "Social Science Reading Support", status: "Scheduled", size: "8 Students" }].map((int, i) => (
                <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs flex justify-between items-center font-semibold">
                  <div>
                    <span className="text-slate-850 block">{int.target}</span>
                    <span className="text-[10px] text-slate-450">{int.size}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${int.status === "Active" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-blue-50 text-blue-700 border-blue-100"}`}>{int.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── PARENT PROGRESS REPORTS TAB ── */}
      {activeTab === "parent-reports" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Parent Progress Cards & Delivery Center</h3>
            <button onClick={() => alert("All parent progress cards dispatched")} className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">Dispatch All Reports</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead><tr className="border-b border-slate-100">{["Student", "Parent Status", "Delivery Time", "Opened & Acknowledged"].map(h => <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-50">
                {students.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-semibold text-slate-800">{s.name}</td>
                    <td className="py-3 px-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(s.parentReportStatus)}`}>{s.parentReportStatus}</span></td>
                    <td className="py-3 px-3 text-slate-500">Today, 2:30 PM</td>
                    <td className="py-3 px-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(s.parentSeen)}`}>{s.parentSeen}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function ExamsPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedExam, setSelectedExam] = useState("Math-101");
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  useEffect(() => {
    const handleTabChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setActiveTab(customEvent.detail);
      }
    };
    window.addEventListener("exam-tab-change", handleTabChange);
    return () => window.removeEventListener("exam-tab-change", handleTabChange);
  }, []);

  const tabs = [
    { id: "dashboard", label: "Overview" },
    { id: "scheduling", label: "Exam Scheduling" },
    { id: "hall-tickets", label: "Hall Tickets" },
    { id: "marks-entry", label: "Marks Entry" },
    { id: "grade-calc", label: "Grade Calculation" },
    { id: "report-cards", label: "Report Cards" },
    { id: "subject-analysis", label: "Subject Analysis" },
    { id: "toppers", label: "Class Toppers" },
    { id: "pass-percentage", label: "Pass Percentage" },
    { id: "result-publishing", label: "Result Publishing" },
    { id: "ai-prediction", label: "AI Result Prediction" }
  ];

  const examsList = [
    { id: "Math-101", subject: "Mathematics Board Mock", date: "2026-08-12", time: "09:00 AM", hall: "Hall 3A", invigilator: "Mrs. Kavitha", status: "Scheduled" },
    { id: "Phys-102", subject: "General Physics Theory", date: "2026-08-14", time: "10:30 AM", hall: "Hall 1B", invigilator: "Mr. Suresh", status: "Scheduled" },
    { id: "Eng-103", subject: "Shakespeare Literature Essay", date: "2026-08-16", time: "01:00 PM", hall: "Hall 2C", invigilator: "Mrs. Deepa", status: "Pending Setup" },
  ];

  const studentMarks = [
    { id: "STU-01", student: "Aarav Sharma", class: "Grade 10-A", marks: 95, grade: "A+", cgpa: 9.8, status: "Published", predictedSuccess: "High" },
    { id: "STU-02", student: "Ananya Iyer", class: "Grade 10-A", marks: 88, grade: "A", cgpa: 9.0, status: "Published", predictedSuccess: "High" },
    { id: "STU-03", student: "Kabir Verma", class: "Grade 10-A", marks: 68, grade: "B", cgpa: 7.2, status: "Draft", predictedSuccess: "Medium" },
    { id: "STU-04", student: "Meera Nair", class: "Grade 10-A", marks: 98, grade: "A+", cgpa: 10.0, status: "Published", predictedSuccess: "High" },
    { id: "STU-05", student: "Rohan Das", class: "Grade 10-A", marks: 55, grade: "C", cgpa: 5.8, status: "Draft", predictedSuccess: "Low" },
  ];

  const examStats = [
    { label: "Total Exams", value: "24", sub: "Annual Mock term active", icon: ClipboardList, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Completed Exams", value: "18", sub: "92% evaluation finished", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Pass Percentage", value: "91.8%", sub: "+1.2% vs last term", icon: Star, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "AI Expected Pass Rate", value: "94.2%", sub: "95% confidence interval", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const getBadgeStyle = (status: string) => {
    if (status === "Published" || status === "Scheduled" || status === "High") {
      return "bg-emerald-50 text-emerald-700 border border-emerald-100";
    }
    if (status === "Draft" || status === "Pending Setup" || status === "Medium") {
      return "bg-amber-50 text-amber-700 border border-amber-100";
    }
    return "bg-rose-50 text-rose-700 border border-rose-100";
  };

  const selectedStudentData = studentMarks.find(s => s.id === selectedStudent);

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Examination & Result Intelligence Center</h1>
          <p className="text-sm text-slate-400 mt-0.5">Audit school timetables, check student performance indicators, and dispatch parent reports</p>
        </div>
        <button onClick={() => alert("Exams report exported")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shrink-0">
          Export Exams Summary
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); setSelectedStudent(null); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {examStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}><stat.icon size={18} className={stat.color} /></div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Upcoming Schedules & Hall Allocations</h3>
              <div className="space-y-3">
                {examsList.map((exam) => (
                  <div key={exam.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs hover:bg-slate-50 transition-colors">
                    <div>
                      <strong>{exam.subject}</strong> · <span className="text-slate-550">{exam.date} · {exam.time}</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">{exam.hall} · Invigilator: {exam.invigilator}</p>
                    </div>
                    <button onClick={() => alert("Hall ticket downloaded")} className="px-3 py-1 text-xs font-semibold text-blue-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                      Get Ticket
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Examination Insights</h3>
              <div className="space-y-3">
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5"><Brain size={13} className="text-rose-700" /><span className="text-[10px] font-bold text-rose-700 uppercase">Remedial Warning</span></div>
                  <p className="font-semibold text-rose-800 leading-relaxed">Mathematics expected pass percentage has decreased by 5%. 18 students flagged for remedial coaching.</p>
                </div>
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5"><Brain size={13} className="text-emerald-700" /><span className="text-[10px] font-bold text-emerald-700 uppercase">Science Performance</span></div>
                  <p className="font-semibold text-emerald-800 leading-relaxed">Syllabus completion efficiency has improved Science practical test scores by 9% compared to last term.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── EXAM SCHEDULING TAB ── */}
      {activeTab === "scheduling" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Schedule Examination Session</h3>
            <button className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">+ Add Session</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {examsList.map((e) => (
              <div key={e.id} className="p-3.5 border border-slate-150 rounded-xl bg-slate-50/30 space-y-2">
                <span className="font-bold text-slate-800 block text-xs">{e.subject}</span>
                <div className="text-[10px] text-slate-500 space-y-1">
                  <div>📅 Date: {e.date}</div>
                  <div>⏰ Time: {e.time}</div>
                  <div>🏢 Room: {e.hall}</div>
                  <div>👤 Invigilator: {e.invigilator}</div>
                </div>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border inline-block ${getBadgeStyle(e.status)}`}>{e.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── HALL TICKETS TAB ── */}
      {activeTab === "hall-tickets" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Seating & Hall Ticket Desk</h3>
            <button onClick={() => alert("All hall tickets generated")} className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">Generate Tickets</button>
          </div>
          <div className="space-y-3">
            {examsList.map((e) => (
              <div key={e.id} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{e.subject}</span>
                  <span className="text-[10px] text-slate-400">Allocated Space: {e.hall} · Date: {e.date}</span>
                </div>
                <button onClick={() => alert(`Ticket for ${e.subject} downloaded`)} className="px-3 py-1 text-[10px] font-semibold text-blue-605 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">Download tickets</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── MARKS ENTRY TAB ── */}
      {activeTab === "marks-entry" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Marks Entry Console: {selectedExam}</h3>
            <select value={selectedExam} onChange={e => setSelectedExam(e.target.value)} className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 outline-none cursor-pointer bg-white">
              {examsList.map(e => <option key={e.id} value={e.id}>{e.subject}</option>)}
            </select>
          </div>
          <div className="space-y-3">
            {studentMarks.map((s) => (
              <div key={s.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border border-slate-100 rounded-xl bg-slate-50/50 text-xs gap-2">
                <span className="font-bold text-slate-800 w-36">{s.student} ({s.class})</span>
                <div className="flex items-center gap-3">
                  <span className="text-slate-450">Marks Obtain (out of 100)</span>
                  <input type="number" defaultValue={s.marks} className="w-16 p-1 border border-slate-200 rounded text-center outline-none bg-white font-bold text-slate-700" />
                  <button onClick={() => alert("Marks saved")} className="px-3 py-1 bg-blue-600 text-white rounded text-[10px] font-bold cursor-pointer hover:bg-blue-700">Save</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── GRADE CALCULATION TAB ── */}
      {activeTab === "grade-calc" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Automated Grade calculation logs</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead><tr className="border-b border-slate-100">{["Student", "Raw Marks", "Computed Grade", "Computed CGPA", "Evaluation Status"].map(h => <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-50">
                {studentMarks.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-semibold text-slate-800">{s.student}</td>
                    <td className="py-3 px-3 text-slate-600">{s.marks}%</td>
                    <td className="py-3 px-3 font-bold text-blue-600">{s.grade}</td>
                    <td className="py-3 px-3 text-slate-650">{s.cgpa}</td>
                    <td className="py-3 px-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(s.status)}`}>{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── REPORT CARDS TAB ── */}
      {activeTab === "report-cards" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Digital Report Card Cards</h3>
            <select value={selectedStudent || ""} onChange={e => setSelectedStudent(e.target.value || null)} className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 outline-none cursor-pointer text-slate-600 bg-white">
              <option value="">Select a student...</option>
              {studentMarks.map(s => <option key={s.id} value={s.id}>{s.student}</option>)}
            </select>
          </div>
          {selectedStudentData ? (
            <div className="p-5 border border-slate-200 rounded-xl space-y-4 bg-slate-50/30">
              <div className="flex flex-col sm:flex-row justify-between gap-3 pb-3 border-b border-slate-200">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{selectedStudentData.student}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{selectedStudentData.class} · Term 1 Mock Exam Report</p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-slate-400">CGPA</span>
                  <div className="text-xl font-black text-blue-650">{selectedStudentData.cgpa} / 10.0</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="bg-white border border-slate-150 rounded-xl p-3 text-center">
                  <span className="text-[10px] text-slate-400 font-semibold block">Grade Scale</span>
                  <strong className="text-base text-slate-850 font-extrabold mt-1 block">{selectedStudentData.grade}</strong>
                </div>
                <div className="bg-white border border-slate-150 rounded-xl p-3 text-center">
                  <span className="text-[10px] text-slate-400 font-semibold block">Score Percentage</span>
                  <strong className="text-base text-slate-850 font-extrabold mt-1 block">{selectedStudentData.marks}%</strong>
                </div>
                <div className="bg-white border border-slate-150 rounded-xl p-3 text-center">
                  <span className="text-[10px] text-slate-400 font-semibold block">Result Status</span>
                  <strong className="text-base text-emerald-600 font-extrabold mt-1 block">PASS</strong>
                </div>
              </div>
              <button onClick={() => alert("Report card PDF generated")} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer">Download PDF Report</button>
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic text-center py-8">Select a student from the dropdown list above to render their detailed digital report card.</p>
          )}
        </div>
      )}

      {/* ── SUBJECT ANALYSIS TAB ── */}
      {activeTab === "subject-analysis" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Subject Performance Analysis</h3>
            <div className="space-y-4">
              {[{ subject: "Math Board Mock", average: 81, high: 98 },
                { subject: "General Physics Theory", average: 74, high: 94 }].map((s, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-850">{s.subject}</span>
                    <span className="text-blue-650">Avg: {s.average}% · High: {s.high}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden flex">
                    <div className="bg-blue-600 h-2" style={{ width: `${s.average}%` }} />
                    <div className="bg-emerald-400 h-2" style={{ width: `${s.high - s.average}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── CLASS TOPPERS TAB ── */}
      {activeTab === "toppers" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Class Toppers List</h3>
          <div className="space-y-3">
            {studentMarks.filter(s => s.marks >= 90).map((s, idx) => (
              <div key={s.id} className="p-3 border border-slate-150 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center font-bold text-[10px]">🏆</span>
                  <div>
                    <span className="font-bold text-slate-800 block">{s.student}</span>
                    <span className="text-[10px] text-slate-450">{s.class} · CGPA: {s.cgpa}</span>
                  </div>
                </div>
                <span className="font-black text-blue-650 text-sm">{s.marks}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── PASS PERCENTAGE TAB ── */}
      {activeTab === "pass-percentage" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">School Pass Rate Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={[{ name: "Math Mock", Pass: 92 }, { name: "Physics Theory", Pass: 94 }, { name: "English Essay", Pass: 100 }]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="name" tick={{ fontSize: 10 }} /><YAxis domain={[50, 100]} tick={{ fontSize: 10 }} /><Tooltip />
              <Bar dataKey="Pass" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Pass Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* ── RESULT PUBLISHING TAB ── */}
      {activeTab === "result-publishing" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Result Publishing Center</h3>
            <button onClick={() => alert("All draft marks published to parent portal")} className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">Publish All Drafts</button>
          </div>
          <div className="space-y-3">
            {studentMarks.map((s) => (
              <div key={s.id} className="p-3.5 border border-slate-150 rounded-xl bg-slate-50/30 flex justify-between items-center text-xs">
                <div>
                  <span className="font-semibold text-slate-800 block">{s.student}</span>
                  <span className="text-[10px] text-slate-450">{s.class} · Score: {s.marks}%</span>
                </div>
                <div className="flex gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(s.status)}`}>{s.status}</span>
                  {s.status === "Draft" && (
                    <button onClick={() => alert(`Published for ${s.student}`)} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px] font-bold border border-blue-100 cursor-pointer">Publish</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── AI RESULT PREDICTION TAB ── */}
      {activeTab === "ai-prediction" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Expected Board Scores Prediction</h3>
              <div className="space-y-3">
                {studentMarks.map((s, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 rounded-xl border border-slate-100 bg-slate-50/50 text-xs font-semibold">
                    <span className="text-slate-800">{s.student}</span>
                    <div className="flex gap-4">
                      <span>Predicted Score: {s.marks + 2}%</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${getBadgeStyle(s.predictedSuccess)}`}>{s.predictedSuccess} Probability</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Result Optimization Suggestions</h3>
              <div className="p-3.5 bg-blue-50 border border-blue-100 rounded-xl text-xs space-y-2 text-blue-800">
                <span className="font-bold block uppercase text-[9px]">Mathematics Remedial Track</span>
                <p className="font-semibold leading-relaxed">Rohan Das is predicted at risk of failing the final term. Assigning 4 extra mock tutorials is expected to improve score by 12%.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AttendancePage() {
  const [activeTab, setActiveTab] = useState("overview");

  // Settings states
  const [workingDays, setWorkingDays] = useState("220");
  const [gracePeriod, setGracePeriod] = useState("10");
  const [schoolStartTime, setSchoolStartTime] = useState("08:00 AM");

  useEffect(() => {
    const handleTabChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) setActiveTab(customEvent.detail);
    };
    window.addEventListener("attendance-tab-change", handleTabChange);
    return () => window.removeEventListener("attendance-tab-change", handleTabChange);
  }, []);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "daily", label: "Daily Attendance" },
    { id: "period", label: "Period-wise" },
    { id: "teacher", label: "Teacher Attendance" },
    { id: "methods", label: "RFID / Biometric" },
    { id: "leave", label: "Leave Management" },
    { id: "analytics", label: "Attendance Analytics" },
    { id: "alerts", label: "Alerts & Notifications" },
    { id: "reports", label: "Reports" },
    { id: "ai", label: "AI Prediction" },
    { id: "settings", label: "Settings" }
  ];

  const attStats = [
    { label: "Present Today", value: "2,696", sub: "94.7% attendance rate", icon: UserCheck, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
    { label: "Absent Today", value: "151", sub: "18 medical leaves approved", icon: AlertCircle, color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100" },
    { label: "Late Arrivals", value: "42", sub: `Grace time: ${gracePeriod} mins`, icon: Clock, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
    { label: "AI Attendance Risks", value: "12", sub: "Continuous absence anomalies", icon: Brain, color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100" }
  ];

  const dailyStudents = [
    { name: "Priya Sharma", class: "10-A", roll: "1001", status: "Present", time: "07:58 AM", method: "Biometric" },
    { name: "Rahul Varma", class: "10-A", roll: "1002", status: "Absent", time: "—", method: "—" },
    { name: "Aditya Kumar", class: "9-B", roll: "1003", status: "Late", time: "08:14 AM", method: "RFID" },
    { name: "Sneha Patel", class: "9-B", roll: "1004", status: "Present", time: "07:52 AM", method: "Face ID" },
    { name: "Vikram Singh", class: "8-A", roll: "1005", status: "Present", time: "08:01 AM", method: "QR Code" },
    { name: "Ananya Iyer", class: "8-A", roll: "1006", status: "Leave", time: "—", method: "—" },
    { name: "Rohan Mehta", class: "10-B", roll: "1007", status: "Present", time: "07:55 AM", method: "Biometric" },
    { name: "Kavya Nair", class: "10-B", roll: "1008", status: "Absent", time: "—", method: "—" }
  ];

  const periodData = [
    { period: "Period 1 (8:00–8:45)", subject: "Mathematics", teacher: "Mrs. Kavitha", grade: "10-A", present: 38, absent: 2, percentage: "95%" },
    { period: "Period 2 (8:45–9:30)", subject: "Science", teacher: "Mr. Suresh", grade: "10-A", present: 36, absent: 4, percentage: "90%" },
    { period: "Period 3 (9:30–10:15)", subject: "English", teacher: "Mrs. Deepa", grade: "9-B", present: 40, absent: 0, percentage: "100%" },
    { period: "Period 4 (10:30–11:15)", subject: "History", teacher: "Mr. Arun", grade: "9-B", present: 35, absent: 5, percentage: "87.5%" },
    { period: "Period 5 (11:15–12:00)", subject: "Hindi", teacher: "Mrs. Priya", grade: "8-A", present: 37, absent: 3, percentage: "92.5%" },
    { period: "Period 6 (12:45–1:30)", subject: "Computer Science", teacher: "Mr. Raj", grade: "8-A", present: 39, absent: 1, percentage: "97.5%" }
  ];

  const teacherAtt = [
    { name: "Mrs. Kavitha", subject: "Mathematics", status: "Present", time: "07:45 AM", method: "Biometric", classes: 6 },
    { name: "Mr. Suresh", subject: "Science", status: "Present", time: "07:52 AM", method: "RFID", classes: 5 },
    { name: "Mrs. Deepa", subject: "English", status: "Late", time: "08:12 AM", method: "Face ID", classes: 7 },
    { name: "Mr. Arun", subject: "History", status: "Absent", time: "—", method: "—", classes: 5 },
    { name: "Mrs. Priya", subject: "Hindi", status: "Present", time: "07:48 AM", method: "Biometric", classes: 6 },
    { name: "Mr. Raj", subject: "Computer Science", status: "Present", time: "07:50 AM", method: "QR Code", classes: 4 }
  ];

  const leaveRequests = [
    { name: "Zara Sheikh", class: "10-A", type: "Medical Leave", days: 3, status: "Approved", submitted: "Today", reason: "Fever / Doctor Visit" },
    { name: "Arjun Mehta", class: "9-B", type: "Family Event", days: 1, status: "Pending", submitted: "Yesterday", reason: "Wedding ceremony" },
    { name: "Priya Sharma", class: "8-A", type: "Sports Event", days: 2, status: "Approved", submitted: "2 days ago", reason: "District level competition" },
    { name: "Ravi Kumar", class: "10-B", type: "Medical Leave", days: 5, status: "Rejected", submitted: "3 days ago", reason: "No medical certificate" },
    { name: "Sneha Iyer", class: "9-A", type: "Family Emergency", days: 2, status: "Pending", submitted: "Today", reason: "Bereavement" }
  ];

  const lateArrivals = [
    { name: "Aditya Kumar", class: "9-B", time: "08:14 AM", delay: "14 mins", occurrences: 5, status: "Notified" },
    { name: "Kavya Nair", class: "10-B", time: "08:05 AM", delay: "5 mins", occurrences: 3, status: "Notified" },
    { name: "Rohan Mehta", class: "10-B", time: "08:22 AM", delay: "22 mins", occurrences: 8, status: "Warning Issued" },
    { name: "Rahul Verma", class: "8-A", time: "08:15 AM", delay: "15 mins", occurrences: 2, status: "First Notice" }
  ];

  const notifications = [
    { type: "alert", color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100", icon: AlertCircle, msg: "Rahul Varma absent for 5 consecutive days — Parent notified via SMS", time: "08:30 AM" },
    { type: "warn", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100", icon: Clock, msg: "12 students late today in Grade 10-B — Class teacher alerted", time: "08:45 AM" },
    { type: "info", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100", icon: Bell, msg: "Grade 9-B attendance dropped below 85% threshold — AI flag raised", time: "09:00 AM" },
    { type: "success", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", icon: CircleCheck, msg: "Leave approved for Zara Sheikh (3 days medical) — Parent acknowledged", time: "09:15 AM" }
  ];

  const aiPredictions = [
    { name: "Rahul Varma", class: "10-A", current: "62%", predicted: "54%", risk: "Critical", action: "Immediate Counseling", trend: "down" },
    { name: "Aditya Kumar", class: "9-B", current: "68%", predicted: "63%", risk: "High", action: "Parent Meeting", trend: "down" },
    { name: "Kavya Nair", class: "10-B", current: "74%", predicted: "71%", risk: "Medium", action: "Monitor Weekly", trend: "down" },
    { name: "Arjun Das", class: "8-A", current: "79%", predicted: "76%", risk: "Low", action: "Send Reminder", trend: "down" }
  ];

  const getStatusBadge = (status: string) => {
    const map: Record<string, string> = {
      Present: "bg-emerald-50 text-emerald-700 border border-emerald-100",
      Absent: "bg-rose-50 text-rose-700 border border-rose-100",
      Late: "bg-amber-50 text-amber-700 border border-amber-100",
      Leave: "bg-blue-50 text-blue-700 border border-blue-100",
      Approved: "bg-emerald-50 text-emerald-700 border border-emerald-100",
      Pending: "bg-amber-50 text-amber-700 border border-amber-100",
      Rejected: "bg-rose-50 text-rose-700 border border-rose-100",
      Critical: "bg-rose-50 text-rose-700 border border-rose-100",
      High: "bg-orange-50 text-orange-700 border border-orange-100",
      Medium: "bg-amber-50 text-amber-700 border border-amber-100",
      Low: "bg-blue-50 text-blue-700 border border-blue-100",
      Notified: "bg-blue-50 text-blue-700 border border-blue-100",
      "Warning Issued": "bg-rose-50 text-rose-700 border border-rose-100",
      "First Notice": "bg-amber-50 text-amber-700 border border-amber-100",
      Online: "bg-emerald-50 text-emerald-700 border border-emerald-100",
      Offline: "bg-rose-50 text-rose-700 border border-rose-100"
    };
    return `inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${map[status] ?? "bg-slate-100 text-slate-600"}`;
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Attendance Monitoring & Biometric Gateway Hub</h1>
          <p className="text-sm text-slate-400 mt-0.5">Real-time attendance tracking with AI-powered insights, notifications, and multi-modal verification</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => alert("WhatsApp and SMS Alerts dispatched to parents of absent students")} className="px-3.5 py-2 text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg transition-colors cursor-pointer">
            Send Alerts
          </button>
          <button onClick={() => alert("Biometric ledger and register exported")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer">
            Export Register
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats Deck */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {attStats.map((stat) => (
          <div key={stat.label} className={`bg-white rounded-xl p-4 border ${stat.border} flex items-center gap-3`}>
            <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div>
              <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
              <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab: Overview */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Monthly Student & Teacher Trends</h3>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis domain={[80, 100]} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Area type="monotone" dataKey="students" stroke="#3B82F6" fill="#EFF6FF" strokeWidth={2} name="Students %" />
                <Area type="monotone" dataKey="teachers" stroke="#10B981" fill="#ECFDF5" strokeWidth={2} name="Teachers %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Engine Insights</h3>
            {notifications.slice(0, 3).map((ins, i) => (
              <div key={i} className={`p-3 ${ins.bg} border ${ins.border} rounded-xl space-y-1`}>
                <span className="text-[9px] font-bold uppercase text-slate-500 font-mono">Real-time alert</span>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">{ins.msg}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Daily Attendance */}
      {activeTab === "daily" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h3 className="font-bold text-slate-800">Class Attendance Register</h3>
            <div className="flex gap-2">
              <select className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 outline-none cursor-pointer">
                <option>Grade 10-A</option>
                <option>Grade 10-B</option>
                <option>Grade 9-A</option>
                <option>Grade 9-B</option>
              </select>
              <button onClick={() => alert("Marked all selected present")} className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer">Mark Present</button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Student Name</th>
                  <th className="px-3 py-2.5 font-semibold">Class</th>
                  <th className="px-3 py-2.5 font-semibold">Roll No.</th>
                  <th className="px-3 py-2.5 font-semibold">Registration Status</th>
                  <th className="px-3 py-2.5 font-semibold">Time Logged</th>
                  <th className="px-3 py-2.5 font-semibold">Verification Method</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {dailyStudents.map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{s.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{s.class}</td>
                    <td className="px-3 py-2.5 text-slate-500">{s.roll}</td>
                    <td className="px-3 py-2.5"><span className={getStatusBadge(s.status)}>{s.status}</span></td>
                    <td className="px-3 py-2.5 text-slate-600">{s.time}</td>
                    <td className="px-3 py-2.5 text-slate-500 font-semibold">{s.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Period-wise */}
      {activeTab === "period" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Period 1 to 8 Attendance Registry</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Period Slots</th>
                  <th className="px-3 py-2.5 font-semibold">Subject</th>
                  <th className="px-3 py-2.5 font-semibold">Teacher Lead</th>
                  <th className="px-3 py-2.5 font-semibold">Grade</th>
                  <th className="px-3 py-2.5 font-semibold">Present Count</th>
                  <th className="px-3 py-2.5 font-semibold">Absent Count</th>
                  <th className="px-3 py-2.5 font-semibold">Completion %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {periodData.map((p, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-semibold text-slate-800">{p.period}</td>
                    <td className="px-3 py-2.5 text-slate-600">{p.subject}</td>
                    <td className="px-3 py-2.5 text-slate-500">{p.teacher}</td>
                    <td className="px-3 py-2.5 text-slate-500 font-bold">{p.grade}</td>
                    <td className="px-3 py-2.5 text-emerald-700 font-semibold">{p.present}</td>
                    <td className="px-3 py-2.5 text-rose-700 font-semibold">{p.absent}</td>
                    <td className="px-3 py-2.5 text-blue-600 font-bold">{p.percentage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Teacher Attendance */}
      {activeTab === "teacher" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Faculty Check-In / Check-Out Log</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Teacher Name</th>
                  <th className="px-3 py-2.5 font-semibold">Subject allocation</th>
                  <th className="px-3 py-2.5 font-semibold">Biometric Status</th>
                  <th className="px-3 py-2.5 font-semibold">Time In</th>
                  <th className="px-3 py-2.5 font-semibold">Access Gate</th>
                  <th className="px-3 py-2.5 font-semibold">Work Hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {teacherAtt.map((t, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-semibold text-slate-800">{t.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{t.subject}</td>
                    <td className="px-3 py-2.5"><span className={getStatusBadge(t.status)}>{t.status}</span></td>
                    <td className="px-3 py-2.5 text-slate-600">{t.time}</td>
                    <td className="px-3 py-2.5 text-slate-500">{t.method}</td>
                    <td className="px-3 py-2.5 text-slate-600 font-bold">{t.classes} Hrs</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: RFID / Biometric */}
      {activeTab === "methods" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { device: "RFID Gate 1", status: "Online", ip: "192.168.1.10", count: "1,204 scans" },
              { device: "Palm scanner A", status: "Online", ip: "192.168.1.11", count: "832 scans" },
              { device: "Face Camera 2", status: "Online", ip: "192.168.1.12", count: "118 scans" },
              { device: "QR Library Scanner", status: "Offline", ip: "192.168.1.13", count: "45 min delay" }
            ].map((d, idx) => (
              <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <strong className="text-slate-800">{d.device}</strong>
                  <span className={getStatusBadge(d.status)}>{d.status}</span>
                </div>
                <div className="text-slate-400">IP address: {d.ip}</div>
                <div className="text-slate-700 font-bold">Today: {d.count}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Leave Management */}
      {activeTab === "leave" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Student & Teacher Leave Manifest</h3>
            <button onClick={() => alert("Apply leave form opened")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ New Request</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Requester Name</th>
                  <th className="px-3 py-2.5 font-semibold">Class / Dept</th>
                  <th className="px-3 py-2.5 font-semibold">Leave Type</th>
                  <th className="px-3 py-2.5 font-semibold">Days Count</th>
                  <th className="px-3 py-2.5 font-semibold">Reason Details</th>
                  <th className="px-3 py-2.5 font-semibold">Workflow Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leaveRequests.map((l, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{l.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{l.class}</td>
                    <td className="px-3 py-2.5 text-slate-650">{l.type}</td>
                    <td className="px-3 py-2.5 font-bold text-slate-600">{l.days} days</td>
                    <td className="px-3 py-2.5 text-slate-600">{l.reason}</td>
                    <td className="px-3 py-2.5"><span className={getStatusBadge(l.status)}>{l.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Attendance Analytics */}
      {activeTab === "analytics" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Grade Comparison (Avg Attendance %)</h3>
            <div className="space-y-4 text-xs font-semibold">
              {[
                { name: "Grade 10", percentage: 95 },
                { name: "Grade 9", percentage: 89 },
                { name: "Grade 8", percentage: 93 },
                { name: "Grade 7", percentage: 92 }
              ].map((g, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-800">{g.name}</span>
                    <span className="text-blue-600 font-bold">{g.percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-1.5 rounded-full" style={{ width: `${g.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Low Attendance defauters</h3>
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl">
                <span className="font-bold text-red-700">Grade 9-B: 87% average</span>
                <p className="text-slate-700 font-medium mt-1">Class shows a 4% drop on Fridays due to weekend extensions. Counseling parents suggested.</p>
              </div>
              <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
                <span className="font-bold text-amber-700">12 students with risk triggers</span>
                <p className="text-slate-700 font-medium mt-1">Daily late arrivals count exceeded limits in Grade 10-B. Grace period limits warning active.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Alerts & Notifications */}
      {activeTab === "alerts" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Broadcast Logs & Parental Notifications</h3>
          <div className="space-y-3">
            {notifications.map((n, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border ${n.border} ${n.bg} flex items-start gap-3.5 text-xs`}>
                <n.icon size={16} className={`${n.color} shrink-0 mt-0.5`} />
                <div>
                  <strong>{n.type.toUpperCase()}: Broadcast sent</strong>
                  <p className="text-slate-700 mt-1 font-semibold">{n.msg}</p>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">{n.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Reports */}
      {activeTab === "reports" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Monthly & Annual Registers Download</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Daily Defaulters Register", desc: "All classes · Today · PDF", action: "Download PDF" },
              { title: "Monthly Student attendance Sheet", desc: "Grade-wise · June 2026 · Excel", action: "Download Excel" },
              { title: "Teacher Attendance Logs", desc: "Biometric database sync · PDF", action: "Download PDF" }
            ].map((r, idx) => (
              <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong className="text-slate-800">{r.title}</strong>
                  <p className="text-[10px] text-slate-400 mt-0.5">{r.desc}</p>
                </div>
                <button onClick={() => alert(`${r.title} download started`)} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold cursor-pointer">{r.action}</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: AI Prediction */}
      {activeTab === "ai" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">AI Chronic Absentee & Dropout Risk Predictions</h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-50 text-violet-700 border border-violet-100">AI Model Active</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Student Name</th>
                  <th className="px-3 py-2.5 font-semibold">Class</th>
                  <th className="px-3 py-2.5 font-semibold">Current Attendance</th>
                  <th className="px-3 py-2.5 font-semibold">AI Predicted (Next Month)</th>
                  <th className="px-3 py-2.5 font-semibold">Risk Indicator</th>
                  <th className="px-3 py-2.5 font-semibold">Recommended Counseling Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {aiPredictions.map((p, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{p.name}</td>
                    <td className="px-3 py-2.5 text-slate-550">{p.class}</td>
                    <td className="px-3 py-2.5 text-slate-800 font-bold">{p.current}</td>
                    <td className="px-3 py-2.5 text-rose-600 font-bold">
                      <span className="flex items-center gap-1">↓ {p.predicted}</span>
                    </td>
                    <td className="px-3 py-2.5"><span className={getStatusBadge(p.risk)}>{p.risk}</span></td>
                    <td className="px-3 py-2.5 text-slate-600 font-medium">{p.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Settings */}
      {activeTab === "settings" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-6">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">School Attendance configurations</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-500 font-semibold">Grace Period Duration (Minutes)</label>
              <input
                type="number"
                value={gracePeriod}
                onChange={(e) => setGracePeriod(e.target.value)}
                className="w-full border border-slate-200 rounded-lg p-2 text-slate-700 outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-slate-500 font-semibold">Annual Scheduled Working Days</label>
              <input
                type="number"
                value={workingDays}
                onChange={(e) => setWorkingDays(e.target.value)}
                className="w-full border border-slate-200 rounded-lg p-2 text-slate-700 outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-slate-500 font-semibold">School Start Time</label>
              <input
                type="text"
                value={schoolStartTime}
                onChange={(e) => setSchoolStartTime(e.target.value)}
                className="w-full border border-slate-200 rounded-lg p-2 text-slate-700 outline-none focus:border-blue-500"
              />
            </div>
          </div>
          <button onClick={() => alert("Attendance Rules and Settings committed successfully")} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold text-xs cursor-pointer">
            Save Configurations
          </button>
        </div>
      )}
    </div>
  );
}

function HRPage() {
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, employee, payroll, recruitment

  useEffect(() => {
    const handleTabChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setActiveTab(customEvent.detail);
      }
    };
    window.addEventListener("hr-tab-change", handleTabChange);
    return () => window.removeEventListener("hr-tab-change", handleTabChange);
  }, []);

  const hrStats = [
    { label: "Total Staff", value: "186", sub: "124 Teachers Â· 62 Administrative", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "On Duty Today", value: "174", sub: "93.5% attendance rate", icon: UserCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Contract Renewal", value: "3", sub: "Expiring this month", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "AI Staffing Health", value: "92/100", sub: "Workload distribution balance", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Human Resources & Workforce Intelligence Hub</h1>
        </div>
        <button onClick={() => alert("Staff register exported")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shrink-0">
          Export Staff Directory
        </button>
      </div>

      {/* RENDER TAB: Dashboard */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {hrStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg`}>
                  <stat.icon size={18} className={stat.color} />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Recruitment Pipeline</h3>
              <div className="space-y-3">
                {[
                  { title: "Senior Mathematics Teacher", applicants: 18, status: "3 Interviews Scheduled" },
                  { title: "Chemistry Laboratory Assistant", applicants: 9, status: "Screening Resumes" }
                ].map((job, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <strong>{job.title}</strong> Â· <span className="text-slate-500">{job.applicants} candidates</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">Hiring Status: {job.status}</p>
                    </div>
                    <button onClick={() => alert("Opening application reviews portal")} className="px-2.5 py-1 text-xs font-semibold text-blue-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                      Review
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI HR Insights</h3>
              <div className="space-y-3">
                <div className="p-3 bg-red-50/50 border border-red-100 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase bg-red-100 text-red-700 px-2 py-0.5 rounded">Workload Warning</span>
                  <p className="text-xs font-medium text-slate-700 leading-relaxed">Science Department displays high teaching hours alongside rising leave requests. Recommend hiring one support teacher.</p>
                </div>
                <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase bg-amber-100 text-amber-700 px-2 py-0.5 rounded">Expiring Contracts</span>
                  <p className="text-xs font-medium text-slate-700 leading-relaxed">3 non-teaching contract agreements expire within 30 days. Action recommended.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RENDER TAB: Employee Profile */}
      {activeTab === "employee" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Staff Profiles & Employee Directory</h3>
          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-2.5 flex justify-between">
              <span><strong>Mrs. Kavitha</strong> Â· Senior Math Lecturer (ID: EMP-104)</span>
              <span className="text-slate-500 font-mono">Date of Joining: Jun 2018</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span><strong>Mr. Suresh</strong> Â· Physics Department Lead (ID: EMP-109)</span>
              <span className="text-slate-500 font-mono">Date of Joining: May 2017</span>
            </div>
          </div>
        </div>
      )}

      {/* RENDER TAB: Payroll */}
      {activeTab === "payroll" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Monthly Payroll Logs & Payslips</h3>
          <div className="p-4 border border-slate-200 rounded-xl space-y-3">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider text-blue-600">Disbursement Status</h4>
            <div className="text-xs text-slate-655 flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Current month staff salaries successfully generated and locked for bank transfers.</span>
            </div>
          </div>
        </div>
      )}

      {/* RENDER TAB: Recruitment */}
      {activeTab === "recruitment" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Job Openings</h3>
          <div className="text-xs space-y-2.5">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <strong>Senior Math Teacher</strong> (Full Time) Â· Board: CBSE Â· Minimum experience: 5 years
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TransportPage() {
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, map, status, trips

  useEffect(() => {
    const handleTabChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setActiveTab(customEvent.detail);
      }
    };
    window.addEventListener("transport-tab-change", handleTabChange);
    return () => window.removeEventListener("transport-tab-change", handleTabChange);
  }, []);

  const transportStats = [
    { label: "Total Vehicles", value: "18", sub: "14 buses Â· 4 support vans", icon: Bus, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active Routes", value: "12", sub: "All morning trips completed", icon: Compass, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Students Transported", value: "986", sub: "34% of total student body", icon: Users, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "AI Fleet Health", value: "95/100", sub: "Maintenance compliance", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Transport & Fleet Management Command Center</h1>
        </div>
        <button onClick={() => alert("Fleet manifest exported")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shrink-0">
          Export Transport Log
        </button>
      </div>

      {/* RENDER TAB: Dashboard */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {transportStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg`}>
                  <stat.icon size={18} className={stat.color} />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Trips Status (Live ETA)</h3>
              <div className="space-y-3">
                {[
                  { route: "Route R-05 (Miyapur)", vehicle: "Bus #12", driver: "Mr. Ramu", status: "Delayed by 12m", eta: "8:24 AM" },
                  { route: "Route R-08 (Gachibowli)", vehicle: "Bus #04", driver: "Mr. Prasad", status: "On Track", eta: "8:10 AM" }
                ].map((trip, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <strong>{trip.route}</strong> Â· <span className="text-slate-500">{trip.vehicle} ({trip.driver})</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">Status: <span className={trip.status.includes("Delayed") ? "text-rose-500 font-bold" : "text-emerald-500 font-bold"}>{trip.status}</span></p>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-slate-400 font-bold uppercase">ETA</div>
                      <div className="font-bold text-slate-800">{trip.eta}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Transport Insights</h3>
              <div className="space-y-3">
                <div className="p-3 bg-red-50/50 border border-red-100 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase bg-red-100 text-red-700 px-2 py-0.5 rounded">Delay Alert</span>
                  <p className="text-xs font-medium text-slate-700 leading-relaxed">Route R-05 experienced an average morning delay of 12 mins. Adjust departure sequence by 10 mins.</p>
                </div>
                <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Maintenance</span>
                  <p className="text-xs font-medium text-slate-700 leading-relaxed">Bus #12 fitness certificate and regular service due in 5 days.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RENDER TAB: Map */}
    </div>
  );
}

function InfrastructurePage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    const handleTabChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setActiveTab(customEvent.detail);
      }
    };
    window.addEventListener("infra-tab-change", handleTabChange);
    return () => window.removeEventListener("infra-tab-change", handleTabChange);
  }, []);

  const tabs = [
    { id: "dashboard", label: "Overview" },
    { id: "buildings", label: "Buildings" },
    { id: "classrooms", label: "Classrooms" },
    { id: "assets", label: "Assets" },
    { id: "maintenance", label: "Maintenance Requests" },
    { id: "preventive", label: "Preventive Maintenance" },
    { id: "utilities", label: "Utility Monitoring" },
    { id: "safety", label: "Safety Inspections" },
    { id: "asset-health", label: "Asset Health" },
    { id: "reports", label: "Infrastructure Reports" },
    { id: "ai-predictive", label: "AI Predictive Maintenance" }
  ];

  const maintenanceRequests = [
    { id: "MNT-901", issue: "Classroom 204 Fan Not Rotating", loc: "Block B, Floor 2", priority: "Medium", status: "Assigned to Tech Team", date: "2026-07-06" },
    { id: "MNT-902", issue: "Water Leakage Toilet Area", loc: "Block A, Ground Floor", priority: "High", status: "Work In Progress", date: "2026-07-07" },
    { id: "MNT-903", issue: "Smart Board Projector Alignment", loc: "Block C, Room 102", priority: "Low", status: "New", date: "2026-07-07" }
  ];

  const assetsList = [
    { id: "AST-01", name: "Interactive Smart Board 75\"", category: "IT Assets", location: "Classroom 101", health: 94, warranty: "2028-12-05", status: "Operational" },
    { id: "AST-02", name: "Laboratory Microscope Model X", category: "Science Labs", location: "Biology Lab", health: 82, warranty: "2027-06-15", status: "Requires Calibration" },
    { id: "AST-03", name: "High-Capacity Power Generator", category: "Utilities", location: "Power Grid Block", health: 58, warranty: "2026-11-20", status: "Risk Predicted" }
  ];

  const infraStats = [
    { label: "Total Buildings", value: "4 Blocks", sub: "Block A, B, C & Admin Block", icon: Building2, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Smart Classrooms", value: "32 Rooms", sub: "Equipped with interactive boards", icon: Star, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Active Repairs", value: "8 Issues", sub: "4 electrical · 2 plumbing · 2 IT", icon: AlertCircle, color: "text-rose-600", bg: "bg-rose-50" },
    { label: "Predictive Health Score", value: "92/100", sub: "Overall campus safety factor", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const getBadgeStyle = (status: string) => {
    if (status === "Operational" || status === "Verified" || status === "On Track" || status === "Passed") {
      return "bg-emerald-50 text-emerald-700 border border-emerald-100";
    }
    if (status === "New" || status === "Requires Calibration" || status === "Work In Progress" || status === "Assigned to Tech Team") {
      return "bg-amber-50 text-amber-700 border border-amber-100";
    }
    return "bg-rose-50 text-rose-700 border border-rose-100";
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Campus Digital Twin & Infrastructure Monitor</h1>
          <p className="text-sm text-slate-400 mt-0.5">Asset health indexes, maintenance requests, smart utilities monitoring, and AI-powered predictive breakdowns</p>
        </div>
        <button onClick={() => alert("Manifest PDF downloaded")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shrink-0">
          Export Campus Manifest
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {infraStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}><stat.icon size={18} className={stat.color} /></div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800">Active Maintenance Tickets</h3>
                <button onClick={() => setActiveTab("maintenance")} className="text-xs font-bold text-blue-600 hover:underline">View All Tickets</button>
              </div>
              <div className="space-y-3">
                {maintenanceRequests.map((t) => (
                  <div key={t.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs hover:bg-slate-50 transition-colors">
                    <div>
                      <strong>{t.issue}</strong> · <span className="text-slate-550">{t.loc}</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">Priority: <span className={t.priority === "High" ? "text-rose-500 font-bold" : "text-amber-500 font-bold"}>{t.priority}</span> · Status: {t.status}</p>
                    </div>
                    <button onClick={() => alert("Marked resolved")} className="px-2.5 py-1 text-xs font-semibold text-emerald-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                      Resolve
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Infrastructure Insights</h3>
              <div className="space-y-3">
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5"><Brain size={13} className="text-rose-700" /><span className="text-[10px] font-bold text-rose-700 uppercase">Electrical Alert</span></div>
                  <p className="font-semibold text-rose-800 leading-relaxed">Block B has recorded four electrical complaints recently. Schedule comprehensive preventive inspection.</p>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5"><Brain size={13} className="text-amber-700" /><span className="text-[10px] font-bold text-amber-700 uppercase">Warranty Expiry</span></div>
                  <p className="font-semibold text-amber-805 leading-relaxed">12 classroom smart projectors are nearing their warranty expiry date within 30 days.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── BUILDINGS TAB ── */}
      {activeTab === "buildings" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">School Building Conditions</h3>
          <div className="space-y-3">
            {[{ name: "Block A (Main Academic Block)", count: "24 Classrooms", year: "Built 2002", condition: "Excellent" },
              { name: "Block B (Secondary Block)", count: "18 Classrooms", year: "Built 2010", condition: "Fair" },
              { name: "Block C (Administrative Block)", count: "12 Offices", year: "Built 2015", condition: "Excellent" }].map((b, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{b.name}</span>
                  <span className="text-[10px] text-slate-400">{b.count} · {b.year}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${b.condition === "Excellent" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-amber-50 text-amber-700 border-amber-100"}`}>{b.condition}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CLASSROOMS TAB ── */}
      {activeTab === "classrooms" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Classrooms Infrastructure Registry</h3>
          <div className="space-y-3">
            {[{ room: "Classroom 101", block: "Block A", boards: "Smart Board Active", seats: "40 Seats", status: "Operational" },
              { room: "Classroom 204", block: "Block B", boards: "Fan Malfunction", seats: "38 Seats", status: "Requires Repair" }].map((c, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{c.room} ({c.block})</span>
                  <span className="text-[10px] text-slate-400">{c.seats} · {c.boards}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(c.status)}`}>{c.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── ASSETS TAB ── */}
      {activeTab === "assets" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">School Assets Registry</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100">
                  {["Asset Code", "Name", "Category", "Location", "Warranty Expiry"].map(h => (
                    <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {assetsList.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-slate-450">{a.id}</td>
                    <td className="py-3 px-3 font-semibold text-slate-800">{a.name}</td>
                    <td className="py-3 px-3 text-slate-600">{a.category}</td>
                    <td className="py-3 px-3 text-slate-500">{a.location}</td>
                    <td className="py-3 px-3 text-slate-650">{a.warranty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── MAINTENANCE REQUESTS TAB ── */}
      {activeTab === "maintenance" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Raise Infrastructure Repair Ticket</h3>
            <button className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">+ Create Ticket</button>
          </div>
          <div className="space-y-3">
            {maintenanceRequests.map(t => (
              <div key={t.id} className="p-3 border border-slate-150 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-850 block">{t.issue}</span>
                  <span className="text-[10px] text-slate-400">Date Raised: {t.date} · Location: {t.loc}</span>
                </div>
                <div className="flex gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(t.status)}`}>{t.status}</span>
                  <button onClick={() => alert("Assigned to maintenance technician")} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px] font-bold border border-blue-100 cursor-pointer">Reassign</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── PREVENTIVE MAINTENANCE TAB ── */}
      {activeTab === "preventive" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Preventive Maintenance Schedules</h3>
          <div className="space-y-3 text-xs font-medium">
            {[{ title: "Generator Fuel Calibration & Inspections", date: "Due in 3 Days" },
              { title: "Fire Safety Equipment Extinguisher Servicing", date: "Completed" }].map((p, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/30 flex justify-between items-center">
                <span className="text-slate-800">{p.title}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${p.date === "Completed" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-blue-50 text-blue-700 border-blue-100"}`}>{p.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── UTILITY MONITORING TAB ── */}
      {activeTab === "utilities" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Smart Utility Monitoring</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
            <div className="p-4 border border-slate-150 rounded-xl bg-slate-50/50 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase">Power Consumption Grid</span>
              <strong className="text-base text-slate-800 mt-1 block">4,284 kWh (Active Month)</strong>
            </div>
            <div className="p-4 border border-slate-150 rounded-xl bg-slate-50/50 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase">Water Supply Grid</span>
              <strong className="text-base text-slate-800 mt-1 block">12,500 Liters (Active Month)</strong>
            </div>
          </div>
        </div>
      )}

      {/* ── SAFETY INSPECTIONS TAB ── */}
      {activeTab === "safety" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Campus Safety & Inspections Log</h3>
          <div className="space-y-3">
            {[{ check: "Structural safety certificate verification", date: "June 2026", result: "Passed" },
              { check: "Laboratory chemical hazard audit", date: "July 2026", result: "Passed" }].map((s, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/30 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{s.check}</span>
                  <span className="text-[10px] text-slate-400">Date Audited: {s.date}</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-100">{s.result}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── ASSET HEALTH TAB ── */}
      {activeTab === "asset-health" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Asset Health Index</h3>
          <div className="space-y-4">
            {assetsList.map((a) => (
              <div key={a.id} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-850">{a.name} ({a.location})</span>
                  <span className="text-blue-650">{a.health}% Health Index</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className={`h-2 rounded-full ${a.health >= 85 ? "bg-emerald-500" : a.health >= 70 ? "bg-blue-500" : "bg-rose-500"}`} style={{ width: `${a.health}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── INFRASTRUCTURE REPORTS TAB ── */}
      {activeTab === "reports" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Download Infrastructure Audit Packets</h3>
          <div className="p-4 border border-slate-150 rounded-xl bg-slate-50/50 text-xs space-y-2">
            <span className="font-bold text-slate-800 block">Annual Building and Utilities Maintenance Manifest</span>
            <button onClick={() => alert("Annual reports packet downloaded")} className="px-3.5 py-1.5 bg-blue-600 text-white rounded font-bold cursor-pointer hover:bg-blue-700">Download Reports Pack</button>
          </div>
        </div>
      )}

      {/* ── AI PREDICTIVE MAINTENANCE TAB ── */}
      {activeTab === "ai-predictive" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Breakdown Predictions</h3>
            <div className="p-3.5 bg-rose-50 border border-rose-100 rounded-xl text-xs space-y-2 text-rose-800">
              <span className="font-bold block uppercase text-[9px]">High Breakdown Risk Predicted</span>
              <p className="font-semibold leading-relaxed">The high-capacity power generator health is flagged at 58% due to fuel grid anomalies. AI recommends preemptive servicing within 7 days to avoid a campus-wide backup failure.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LibraryLabPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [section, setSection] = useState<"library" | "lab">("library");

  const libTabs = [
    { id: "overview", label: "Overview" },
    { id: "book-management", label: "Book Management" },
    { id: "barcode-qr", label: "Barcode / QR Issue-Return" },
    { id: "digital-library", label: "Digital Library" },
    { id: "reading-reports", label: "Reading Reports" },
    { id: "fine-management", label: "Fine Management" },
  ];

  const labTabs = [
    { id: "overview", label: "Overview" },
    { id: "equipment-inventory", label: "Equipment Inventory" },
    { id: "practical-scheduling", label: "Practical Scheduling" },
    { id: "chemical-stock", label: "Chemical Stock" },
    { id: "calibration-tracking", label: "Calibration Tracking" },
    { id: "safety-monitoring", label: "Safety Monitoring" },
  ];

  const tabs = section === "library" ? libTabs : labTabs;

  const libStats = [
    { label: "Total Volumes", value: "14,840", sub: "8,940 unique titles", icon: Library, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Issued Today", value: "114", sub: "48 returned before 4 PM", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Overdue Books", value: "45", sub: "Fine threshold: ₹5/day", icon: AlertCircle, color: "text-rose-600", bg: "bg-rose-50" },
    { label: "AI Reading Score", value: "86/100", sub: "Growth in weekly hours", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" },
  ];

  const labStats = [
    { label: "Total Labs", value: "8 Labs", sub: "Physics, Chem, Biology, STEM", icon: FlaskConical, color: "text-teal-600", bg: "bg-teal-50" },
    { label: "Equipment Items", value: "847", sub: "82% available · 18% in use", icon: Package, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Active Practicals", value: "6 Today", sub: "Class 10 Chem board practicals", icon: UserCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "AI Safety Score", value: "96/100", sub: "Zero incident logs this term", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" },
  ];

  const books = [
    { title: "Concepts of General Physics", author: "H.C. Verma", shelf: "4B", copies: 12, issued: 5, status: "Available" },
    { title: "Introduction to Advanced Algorithms", author: "Cormen", shelf: "9A", copies: 8, issued: 8, status: "All Checked Out" },
    { title: "Chemistry Part I & II (NCERT)", author: "NCERT Board", shelf: "2C", copies: 20, issued: 3, status: "Available" },
    { title: "English Literature Anthology", author: "Various", shelf: "6D", copies: 15, issued: 9, status: "Available" },
    { title: "Mathematics Textbook Gr. 10", author: "R.D. Sharma", shelf: "3A", copies: 18, issued: 12, status: "Available" },
    { title: "Biology: Living Science", author: "Lakhmir Singh", shelf: "5B", copies: 10, issued: 10, status: "All Checked Out" },
  ];

  const barcodeTransactions = [
    { id: "TXN-8821", student: "Priya Sharma", book: "Physics Vol. I", barcode: "9788121909150", action: "Issued", date: "Jul 5, 2026", due: "Jul 19, 2026", status: "Active" },
    { id: "TXN-8820", student: "Amit Kumar", book: "Algorithms Cormen", barcode: "9780262033848", action: "Returned", date: "Jul 4, 2026", due: "Jul 18, 2026", status: "Returned" },
    { id: "TXN-8819", student: "Zara Sheikh", book: "Biology Gr.9", barcode: "9788121901741", action: "Issued", date: "Jun 22, 2026", due: "Jul 6, 2026", status: "Overdue" },
    { id: "TXN-8818", student: "Rohan Mehta", book: "English Literature", barcode: "9780198327790", action: "Issued", date: "Jul 1, 2026", due: "Jul 15, 2026", status: "Active" },
    { id: "TXN-8817", student: "Sneha Pillai", book: "Mathematics Rd Sharma", barcode: "9788121902649", action: "Returned", date: "Jul 3, 2026", due: "Jul 17, 2026", status: "Returned" },
  ];

  const digitalResources = [
    { title: "NCERT Class 10 Science", type: "PDF Textbook", size: "18.4 MB", downloads: 342, category: "Science" },
    { title: "Board Exam Previous Papers 2019-2024", type: "Question Bank", size: "45.2 MB", downloads: 890, category: "Exam Prep" },
    { title: "Mathematics Video Lectures (Ch. 1-15)", type: "Video Series", size: "2.1 GB", downloads: 204, category: "Mathematics" },
    { title: "English Grammar & Composition Guide", type: "Reference PDF", size: "8.6 MB", downloads: 178, category: "English" },
    { title: "History of Modern India (Digital)", type: "E-Book", size: "22.1 MB", downloads: 130, category: "Social Studies" },
    { title: "Laboratory Safety Manual", type: "Handbook PDF", size: "5.3 MB", downloads: 97, category: "Science" },
  ];

  const readingReports = [
    { class: "Grade 10-A", booksIssued: 88, avgDays: "8.2 days", topReader: "Priya Sharma (12 books)", goal: 90, achieved: 88 },
    { class: "Grade 9-B", booksIssued: 72, avgDays: "6.8 days", topReader: "Rohan Mehta (10 books)", goal: 80, achieved: 72 },
    { class: "Grade 8-C", booksIssued: 55, avgDays: "11.3 days", topReader: "Anisha Roy (8 books)", goal: 60, achieved: 55 },
    { class: "Grade 7-A", booksIssued: 40, avgDays: "9.1 days", topReader: "Karan Patel (7 books)", goal: 50, achieved: 40 },
  ];

  const fines = [
    { student: "Zara Sheikh", class: "Gr 9-A", book: "Biology Gr.9", overdueDays: 16, fineAmt: "₹80", status: "Unpaid" },
    { student: "Rahul Varma", class: "Gr 10-B", book: "Physics Vol. II", overdueDays: 12, fineAmt: "₹60", status: "Unpaid" },
    { student: "Meena Das", class: "Gr 8-A", book: "Story Books Set", overdueDays: 5, fineAmt: "₹25", status: "Paid" },
    { student: "Arjun Nair", class: "Gr 9-C", book: "Chemistry NCERT", overdueDays: 3, fineAmt: "₹15", status: "Paid" },
    { student: "Pooja Rani", class: "Gr 7-B", book: "Moral Stories", overdueDays: 8, fineAmt: "₹40", status: "Unpaid" },
  ];

  const equipment = [
    { name: "Monocular Microscope", lab: "Biology Lab", qty: 24, available: 20, health: 96, status: "Good" },
    { name: "Digital Oscilloscope", lab: "Physics Lab", qty: 10, available: 7, health: 74, status: "Calibration Needed" },
    { name: "Bunsen Burner Set", lab: "Chemistry Lab", qty: 30, available: 28, health: 92, status: "Good" },
    { name: "Vernier Calipers", lab: "Physics Lab", qty: 20, available: 18, health: 88, status: "Good" },
    { name: "Centrifuge Machine", lab: "Biology Lab", qty: 4, available: 3, health: 85, status: "Good" },
    { name: "pH Meter", lab: "Chemistry Lab", qty: 8, available: 6, health: 78, status: "Maintenance Due" },
    { name: "Electrolysis Apparatus", lab: "Chemistry Lab", qty: 12, available: 12, health: 95, status: "Good" },
    { name: "Spectroscope", lab: "Physics Lab", qty: 6, available: 4, health: 82, status: "Good" },
  ];

  const practicals = [
    { subject: "Chemistry", topic: "Titration Analysis (Acid-Base)", class: "Grade 10-A", lab: "Chemistry Lab", teacher: "Mrs. Kavitha", time: "9:00 AM – 10:30 AM", status: "Ongoing" },
    { subject: "Physics", topic: "Refraction Index of Glass Prism", class: "Grade 9-B", lab: "Physics Lab", teacher: "Mr. Suresh", time: "11:00 AM – 12:30 PM", status: "Scheduled" },
    { subject: "Biology", topic: "Cell Structure: Onion Cells", class: "Grade 8-A", lab: "Biology Lab", teacher: "Ms. Preethi", time: "2:00 PM – 3:00 PM", status: "Scheduled" },
    { subject: "Physics", topic: "Ohm's Law Verification", class: "Grade 10-B", lab: "Physics Lab", teacher: "Mr. Suresh", time: "3:30 PM – 4:30 PM", status: "Scheduled" },
  ];

  const chemicals = [
    { name: "Hydrochloric Acid (HCl)", lab: "Chem Lab", quantity: "2.5 L", threshold: "1 L", expiry: "Mar 2027", status: "Normal" },
    { name: "Nitric Acid (HNO₃)", lab: "Chem Lab", quantity: "300 mL", threshold: "500 mL", expiry: "Jul 22, 2026", status: "Expiring Soon" },
    { name: "Sodium Hydroxide (NaOH)", lab: "Chem Lab", quantity: "1.2 kg", threshold: "0.5 kg", expiry: "Dec 2027", status: "Normal" },
    { name: "Ethanol (C₂H₅OH)", lab: "Chem Lab", quantity: "800 mL", threshold: "1 L", expiry: "Jun 2028", status: "Low Stock" },
    { name: "Copper Sulfate (CuSO₄)", lab: "Chem Lab", quantity: "500 g", threshold: "200 g", expiry: "Jan 2028", status: "Normal" },
    { name: "Phenolphthalein Indicator", lab: "Chem Lab", quantity: "50 mL", threshold: "100 mL", expiry: "Aug 2026", status: "Low Stock" },
  ];

  const calibrations = [
    { equipment: "Digital Oscilloscope #2", lab: "Physics Lab", lastCalib: "Jan 10, 2026", nextDue: "Jul 10, 2026", status: "Overdue", tech: "Mr. Suresh" },
    { equipment: "pH Meter Set (3 units)", lab: "Chemistry Lab", lastCalib: "Apr 5, 2026", nextDue: "Oct 5, 2026", status: "On Track", tech: "Mrs. Kavitha" },
    { equipment: "Analytical Balance", lab: "Chemistry Lab", lastCalib: "Jun 1, 2026", nextDue: "Sep 1, 2026", status: "On Track", tech: "Mrs. Kavitha" },
    { equipment: "Spectroscope Unit", lab: "Physics Lab", lastCalib: "Mar 15, 2026", nextDue: "Jul 20, 2026", status: "Due Soon", tech: "Mr. Suresh" },
    { equipment: "Centrifuge Machine", lab: "Biology Lab", lastCalib: "May 20, 2026", nextDue: "Nov 20, 2026", status: "On Track", tech: "Ms. Preethi" },
  ];

  const safetyChecks = [
    { item: "Chemical Eye Wash Stations", location: "Chem Lab, Bio Lab", lastCheck: "Jul 1, 2026", status: "Functional", inspector: "Safety Officer Rao" },
    { item: "Fire Extinguishers (×12)", location: "All Labs", lastCheck: "Jun 15, 2026", status: "Active", inspector: "Safety Officer Rao" },
    { item: "First Aid Kits", location: "All Labs", lastCheck: "Jul 2, 2026", status: "Stocked", inspector: "Nurse Lalitha" },
    { item: "Chemical Storage Cabinets", location: "Chem Lab", lastCheck: "Jun 28, 2026", status: "Locked & Labelled", inspector: "Mrs. Kavitha" },
    { item: "Ventilation / Fume Hoods", location: "Chem Lab", lastCheck: "Jul 3, 2026", status: "Operational", inspector: "Maintenance Team" },
    { item: "Electrical Safety (Earthing)", location: "Physics Lab", lastCheck: "May 30, 2026", status: "Verified", inspector: "Electrician Mohan" },
    { item: "Emergency Exit Signage", location: "All Labs", lastCheck: "Jul 5, 2026", status: "Illuminated", inspector: "Safety Officer Rao" },
  ];

  const statusColor: Record<string, string> = {
    Available: "text-emerald-600 bg-emerald-50",
    "All Checked Out": "text-amber-600 bg-amber-50",
    Active: "text-blue-600 bg-blue-50",
    Returned: "text-emerald-600 bg-emerald-50",
    Overdue: "text-rose-600 bg-rose-50",
    Good: "text-emerald-600 bg-emerald-50",
    "Calibration Needed": "text-amber-600 bg-amber-50",
    "Maintenance Due": "text-orange-600 bg-orange-50",
    Normal: "text-emerald-600 bg-emerald-50",
    "Expiring Soon": "text-rose-600 bg-rose-50",
    "Low Stock": "text-amber-600 bg-amber-50",
    "On Track": "text-emerald-600 bg-emerald-50",
    "Due Soon": "text-amber-600 bg-amber-50",
    Functional: "text-emerald-600 bg-emerald-50",
    Stocked: "text-emerald-600 bg-emerald-50",
    Operational: "text-emerald-600 bg-emerald-50",
    Verified: "text-emerald-600 bg-emerald-50",
    Illuminated: "text-emerald-600 bg-emerald-50",
    "Locked & Labelled": "text-emerald-600 bg-emerald-50",
    Unpaid: "text-rose-600 bg-rose-50",
    Paid: "text-emerald-600 bg-emerald-50",
    Ongoing: "text-blue-600 bg-blue-50",
    Scheduled: "text-indigo-600 bg-indigo-50",
  };

  const currentStats = section === "library" ? libStats : labStats;
  const headerGradient = section === "library" ? "from-blue-600 to-indigo-700" : "from-teal-600 to-emerald-700";
  const headerTitle = section === "library" ? "Library & Digital Resource Center" : "Laboratory Operations & Safety Gateway";

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div className={`bg-gradient-to-r ${headerGradient} rounded-2xl p-6 text-white`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{headerTitle}</h1>
            <p className="text-white/70 text-sm mt-1">
              {section === "library" ? "Manage books, digital resources, memberships & reading analytics" : "Monitor equipment, practicals, chemicals, calibration & safety"}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={() => { setSection("library"); setActiveTab("overview"); }} className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${section === "library" ? "bg-white text-blue-700 shadow-lg" : "bg-white/20 text-white hover:bg-white/30"}`}>📚 Library</button>
            <button onClick={() => { setSection("lab"); setActiveTab("overview"); }} className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${section === "lab" ? "bg-white text-teal-700 shadow-lg" : "bg-white/20 text-white hover:bg-white/30"}`}>🧪 Laboratory</button>
            <button onClick={() => alert(section === "library" ? "Circulation report exported" : "Lab inventory exported")} className="px-4 py-2 text-xs font-bold bg-white/20 hover:bg-white/30 text-white border border-white/30 rounded-lg transition-all cursor-pointer">Export Report</button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeTab === tab.id ? (section === "library" ? "bg-blue-600 text-white shadow-md" : "bg-teal-600 text-white shadow-md") : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {currentStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3 hover:shadow-md transition-shadow">
            <div className={`${stat.bg} p-2.5 rounded-lg`}><stat.icon size={18} className={stat.color} /></div>
            <div>
              <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
              <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── LIBRARY TABS ── */}
      {section === "library" && (
        <>
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Overdue Circulation</h3>
                <div className="space-y-3">
                  {fines.filter(f => f.status === "Unpaid").slice(0, 4).map((f, idx) => (
                    <div key={idx} className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-center justify-between text-xs">
                      <div>
                        <strong>{f.student}</strong> <span className="text-slate-500">({f.class})</span> · <span className="text-slate-600">{f.book}</span>
                        <p className="text-[10px] text-slate-400 mt-0.5">Overdue: <span className="font-bold text-rose-600">{f.overdueDays} days</span> · Fine: <span className="font-bold">{f.fineAmt}</span></p>
                      </div>
                      <button onClick={() => alert(`Reminder sent to ${f.student}'s parent`)} className="px-2.5 py-1 text-xs font-semibold text-blue-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">Nudge Parent</button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                  <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Quick Stats</h3>
                  {[
                    { label: "Total Fines Pending", value: "₹1,240" },
                    { label: "Books in Circulation", value: "547" },
                    { label: "E-Books Downloaded", value: "1,843 this month" },
                    { label: "New Arrivals", value: "28 books this term" },
                  ].map((s, i) => (
                    <div key={i} className="flex justify-between text-xs border-b border-slate-50 pb-2">
                      <span className="text-slate-500">{s.label}</span>
                      <span className="font-bold text-slate-800">{s.value}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-indigo-50 rounded-xl border border-indigo-100 p-4 space-y-2">
                  <div className="text-[9px] font-bold uppercase text-indigo-600 tracking-wider">AI Recommendation</div>
                  <p className="text-xs text-slate-700 leading-relaxed">Science & Physics books account for 42% of borrowings. Recommend ordering 5 more copies of H.C. Verma Vol. I.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "book-management" && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800">Book Catalog & Inventory</h3>
                <button onClick={() => alert("New book entry form opened")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ Add Book</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead><tr className="bg-slate-50 text-slate-500 text-left">
                    <th className="px-3 py-2.5 font-semibold rounded-l-lg">Title</th>
                    <th className="px-3 py-2.5 font-semibold">Author</th>
                    <th className="px-3 py-2.5 font-semibold">Shelf</th>
                    <th className="px-3 py-2.5 font-semibold">Total</th>
                    <th className="px-3 py-2.5 font-semibold">Issued</th>
                    <th className="px-3 py-2.5 font-semibold rounded-r-lg">Status</th>
                  </tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {books.map((b, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-3 py-2.5 font-medium text-slate-800">{b.title}</td>
                        <td className="px-3 py-2.5 text-slate-500">{b.author}</td>
                        <td className="px-3 py-2.5 text-slate-600">{b.shelf}</td>
                        <td className="px-3 py-2.5 text-slate-600">{b.copies}</td>
                        <td className="px-3 py-2.5 text-slate-600">{b.issued}</td>
                        <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[b.status] ?? "text-slate-600 bg-slate-50"}`}>{b.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "barcode-qr" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[{ label: "Issued Today", value: "114", color: "text-blue-600", bg: "from-blue-50 to-indigo-50 border-blue-100" }, { label: "Returned Today", value: "48", color: "text-emerald-600", bg: "from-emerald-50 to-green-50 border-emerald-100" }, { label: "Overdue Alerts", value: "45", color: "text-rose-600", bg: "from-rose-50 to-red-50 border-rose-100" }].map((s, i) => (
                  <div key={i} className={`bg-gradient-to-br ${s.bg} border rounded-xl p-4 text-center`}>
                    <div className={`text-3xl font-black ${s.color}`}>{s.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-800">Recent Barcode / QR Transactions</h3>
                  <button onClick={() => alert("QR Scanner opened")} className="px-3 py-1.5 text-xs font-bold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 cursor-pointer">📷 Scan QR</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead><tr className="bg-slate-50 text-slate-500 text-left">
                      <th className="px-3 py-2.5 font-semibold">Txn ID</th><th className="px-3 py-2.5 font-semibold">Student</th>
                      <th className="px-3 py-2.5 font-semibold">Book</th><th className="px-3 py-2.5 font-semibold">Barcode</th>
                      <th className="px-3 py-2.5 font-semibold">Action</th><th className="px-3 py-2.5 font-semibold">Date</th>
                      <th className="px-3 py-2.5 font-semibold">Status</th>
                    </tr></thead>
                    <tbody className="divide-y divide-slate-100">
                      {barcodeTransactions.map((t, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="px-3 py-2.5 font-mono text-slate-600">{t.id}</td>
                          <td className="px-3 py-2.5 font-medium text-slate-800">{t.student}</td>
                          <td className="px-3 py-2.5 text-slate-600">{t.book}</td>
                          <td className="px-3 py-2.5 font-mono text-slate-400 text-[10px]">{t.barcode}</td>
                          <td className="px-3 py-2.5 text-slate-600">{t.action}</td>
                          <td className="px-3 py-2.5 text-slate-500">{t.date}</td>
                          <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[t.status] ?? "text-slate-600 bg-slate-50"}`}>{t.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "digital-library" && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-indigo-600 to-violet-700 rounded-xl p-5 text-white">
                <h3 className="font-bold text-lg">NCERT / CBSE Digital Repository</h3>
                <p className="text-white/70 text-sm mt-1">All secondary class notes, lecture videos, e-books and past board questions available for student download.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {digitalResources.map((r, i) => (
                  <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 flex items-start gap-3 hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm shrink-0">{r.type.includes("Video") ? "🎬" : r.type.includes("Question") ? "📝" : "📄"}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-slate-800 text-xs leading-tight">{r.title}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{r.type} · {r.size} · {r.downloads} downloads</div>
                      <span className="inline-block mt-1.5 px-2 py-0.5 text-[9px] font-bold bg-indigo-50 text-indigo-600 rounded-full">{r.category}</span>
                    </div>
                    <button onClick={() => alert(`Downloading ${r.title}`)} className="px-2.5 py-1.5 text-[10px] font-bold text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 cursor-pointer shrink-0">Access</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "reading-reports" && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Class-wise Reading Performance</h3>
                <div className="space-y-4">
                  {readingReports.map((r, i) => (
                    <div key={i} className="p-4 bg-slate-50 rounded-xl space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-800">{r.class}</span>
                        <span className="text-slate-500">{r.booksIssued} books</span>
                        <span className="text-slate-500">Avg: {r.avgDays}</span>
                        <span className="font-medium text-violet-600 truncate max-w-[140px]">Top: {r.topReader}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600" style={{ width: `${Math.min((r.achieved / r.goal) * 100, 100)}%` }} />
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>Goal: {r.goal} books</span>
                        <span>{Math.round((r.achieved / r.goal) * 100)}% achieved</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-violet-50 border border-violet-100 rounded-xl p-4">
                <div className="text-[9px] font-bold uppercase text-violet-600 tracking-wider mb-2">AI Reading Insight</div>
                <p className="text-xs text-slate-700 leading-relaxed">Grade 10-A is on track to exceed their annual reading goal. Grade 7-A shows declining engagement — recommend introducing inter-class reading challenges.</p>
              </div>
            </div>
          )}

          {activeTab === "fine-management" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[{ label: "Total Fines Pending", value: "₹1,240", color: "text-rose-600", bg: "from-rose-50 to-red-50 border-rose-100" }, { label: "Fines Collected (Jul)", value: "₹680", color: "text-emerald-600", bg: "from-emerald-50 to-green-50 border-emerald-100" }, { label: "Overdue Members", value: "18 students", color: "text-amber-600", bg: "from-amber-50 to-yellow-50 border-amber-100" }].map((s, i) => (
                  <div key={i} className={`bg-gradient-to-br ${s.bg} border rounded-xl p-4 text-center`}>
                    <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-800">Fine Register</h3>
                  <button onClick={() => alert("Fine receipts exported")} className="px-3 py-1.5 text-xs font-bold bg-rose-600 text-white rounded-lg hover:bg-rose-700 cursor-pointer">Export</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead><tr className="bg-slate-50 text-slate-500 text-left">
                      <th className="px-3 py-2.5 font-semibold">Student</th><th className="px-3 py-2.5 font-semibold">Class</th>
                      <th className="px-3 py-2.5 font-semibold">Book</th><th className="px-3 py-2.5 font-semibold">Overdue Days</th>
                      <th className="px-3 py-2.5 font-semibold">Fine</th><th className="px-3 py-2.5 font-semibold">Status</th>
                    </tr></thead>
                    <tbody className="divide-y divide-slate-100">
                      {fines.map((f, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="px-3 py-2.5 font-medium text-slate-800">{f.student}</td>
                          <td className="px-3 py-2.5 text-slate-600">{f.class}</td>
                          <td className="px-3 py-2.5 text-slate-500">{f.book}</td>
                          <td className="px-3 py-2.5 text-slate-600">{f.overdueDays} days</td>
                          <td className="px-3 py-2.5 font-bold text-slate-800">{f.fineAmt}</td>
                          <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[f.status] ?? "text-slate-600 bg-slate-50"}`}>{f.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* ── LAB TABS ── */}
      {section === "lab" && (
        <>
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Today's Practical Sessions</h3>
                <div className="space-y-3">
                  {practicals.map((p, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                      <div>
                        <strong>{p.lab}</strong> · <span className="text-slate-600">{p.topic}</span>
                        <p className="text-[10px] text-slate-400 mt-0.5">Class: {p.class} · Teacher: {p.teacher} · <span className="text-blue-600 font-bold">{p.time}</span></p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[p.status] ?? "text-slate-600 bg-slate-50"}`}>{p.status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase bg-red-100 text-red-700 px-2 py-0.5 rounded">Calibration Overdue</span>
                  <p className="text-xs font-medium text-slate-700">Physics Lab oscilloscope exceeded service threshold. Schedule calibration immediately.</p>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase bg-amber-100 text-amber-700 px-2 py-0.5 rounded">Chemical Expiry</span>
                  <p className="text-xs font-medium text-slate-700">Nitric Acid (HNO₃) expires Jul 22, 2026. Reorder and dispose old stock.</p>
                </div>
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">Safety</span>
                  <p className="text-xs font-medium text-slate-700">All fire extinguishers and eye-wash stations passed July inspection.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "equipment-inventory" && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800">Equipment Inventory & Health</h3>
                <button onClick={() => alert("Add equipment form opened")} className="px-3 py-1.5 text-xs font-bold bg-teal-600 text-white rounded-lg hover:bg-teal-700 cursor-pointer">+ Add Equipment</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead><tr className="bg-slate-50 text-slate-500 text-left">
                    <th className="px-3 py-2.5 font-semibold">Equipment</th><th className="px-3 py-2.5 font-semibold">Lab</th>
                    <th className="px-3 py-2.5 font-semibold">Total</th><th className="px-3 py-2.5 font-semibold">Available</th>
                    <th className="px-3 py-2.5 font-semibold">Health %</th><th className="px-3 py-2.5 font-semibold">Status</th>
                  </tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {equipment.map((e, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-3 py-2.5 font-medium text-slate-800">{e.name}</td>
                        <td className="px-3 py-2.5 text-slate-500">{e.lab}</td>
                        <td className="px-3 py-2.5 text-slate-600">{e.qty}</td>
                        <td className="px-3 py-2.5 text-slate-600">{e.available}</td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-slate-200 rounded-full h-1.5">
                              <div className={`h-1.5 rounded-full ${e.health >= 90 ? "bg-emerald-500" : e.health >= 80 ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${e.health}%` }} />
                            </div>
                            <span className="font-semibold">{e.health}%</span>
                          </div>
                        </td>
                        <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[e.status] ?? "text-slate-600 bg-slate-50"}`}>{e.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "practical-scheduling" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-800">Practical Session Schedule</h3>
                <button onClick={() => alert("New practical session scheduled")} className="px-3 py-1.5 text-xs font-bold bg-teal-600 text-white rounded-lg hover:bg-teal-700 cursor-pointer">+ Schedule Practical</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {practicals.map((p, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="px-2 py-0.5 bg-teal-50 text-teal-700 border border-teal-100 rounded text-[10px] font-bold uppercase">{p.subject}</span>
                        <h4 className="font-bold text-slate-800 text-sm mt-1">{p.topic}</h4>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[p.status] ?? "text-slate-600 bg-slate-50"}`}>{p.status}</span>
                    </div>
                    <div className="text-xs text-slate-500 space-y-1">
                      <div>Lab: <span className="font-medium text-slate-700">{p.lab}</span></div>
                      <div>Class: <span className="font-medium text-slate-700">{p.class}</span></div>
                      <div>Teacher: <span className="font-medium text-slate-700">{p.teacher}</span></div>
                      <div>Time: <span className="font-bold text-blue-600">{p.time}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "chemical-stock" && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800">Chemical Stock & Reagents</h3>
                <button onClick={() => alert("Reorder chemical form opened")} className="px-3 py-1.5 text-xs font-bold bg-teal-600 text-white rounded-lg hover:bg-teal-700 cursor-pointer">+ Reorder</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead><tr className="bg-slate-50 text-slate-500 text-left">
                    <th className="px-3 py-2.5 font-semibold">Chemical Name</th>
                    <th className="px-3 py-2.5 font-semibold">Lab</th>
                    <th className="px-3 py-2.5 font-semibold">In Stock</th>
                    <th className="px-3 py-2.5 font-semibold">Min Threshold</th>
                    <th className="px-3 py-2.5 font-semibold">Expiry Date</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                  </tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {chemicals.map((c, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-3 py-2.5 font-medium text-slate-800">{c.name}</td>
                        <td className="px-3 py-2.5 text-slate-500">{c.lab}</td>
                        <td className="px-3 py-2.5 text-slate-600">{c.quantity}</td>
                        <td className="px-3 py-2.5 text-slate-600">{c.threshold}</td>
                        <td className="px-3 py-2.5 text-slate-500">{c.expiry}</td>
                        <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[c.status] ?? "text-slate-600 bg-slate-50"}`}>{c.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "calibration-tracking" && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800">Calibration Tracking & Log</h3>
                <button onClick={() => alert("Schedule calibration log")} className="px-3 py-1.5 text-xs font-bold bg-teal-600 text-white rounded-lg hover:bg-teal-700 cursor-pointer">Schedule Calibration</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead><tr className="bg-slate-50 text-slate-500 text-left">
                    <th className="px-3 py-2.5 font-semibold">Equipment</th>
                    <th className="px-3 py-2.5 font-semibold">Lab</th>
                    <th className="px-3 py-2.5 font-semibold">Last Calibrated</th>
                    <th className="px-3 py-2.5 font-semibold">Next Due</th>
                    <th className="px-3 py-2.5 font-semibold">Technician</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                  </tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {calibrations.map((c, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-3 py-2.5 font-medium text-slate-800">{c.equipment}</td>
                        <td className="px-3 py-2.5 text-slate-500">{c.lab}</td>
                        <td className="px-3 py-2.5 text-slate-600">{c.lastCalib}</td>
                        <td className="px-3 py-2.5 text-slate-600">{c.nextDue}</td>
                        <td className="px-3 py-2.5 text-slate-600">{c.tech}</td>
                        <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[c.status] ?? "text-slate-600 bg-slate-50"}`}>{c.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "safety-monitoring" && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800">Lab Safety Checks & Audits</h3>
                <button onClick={() => alert("Safety incident form opened")} className="px-3 py-1.5 text-xs font-bold bg-rose-600 text-white rounded-lg hover:bg-rose-700 cursor-pointer">+ Log Incident</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead><tr className="bg-slate-50 text-slate-500 text-left">
                    <th className="px-3 py-2.5 font-semibold">Safety Item</th>
                    <th className="px-3 py-2.5 font-semibold">Location</th>
                    <th className="px-3 py-2.5 font-semibold">Last Checked</th>
                    <th className="px-3 py-2.5 font-semibold">Inspector</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                  </tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {safetyChecks.map((s, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-3 py-2.5 font-medium text-slate-800">{s.item}</td>
                        <td className="px-3 py-2.5 text-slate-500">{s.location}</td>
                        <td className="px-3 py-2.5 text-slate-600">{s.lastCheck}</td>
                        <td className="px-3 py-2.5 text-slate-600">{s.inspector}</td>
                        <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[s.status] ?? "text-slate-600 bg-slate-50"}`}>{s.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function LibraryPage() {
  return <LibraryLabPage />;
}

function LaboratoryPage() {
  return <LibraryLabPage />;
}

function SportsPage({ selectedRole }: { selectedRole?: string }) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "sports-mgmt", label: "Sports Management" },
    { id: "teams", label: "Teams & Participation" },
    { id: "coaches", label: "Coaches" },
    { id: "schedules", label: "Practice Schedules" },
    { id: "cultural", label: "Cultural Events" },
    { id: "competitions", label: "Competitions & Fixtures" },
    { id: "achievements", label: "Achievements & Certificates" },
    { id: "analytics", label: "Performance Analytics" }
  ];

  const sportsStats = [
    { label: "Student Athletes", value: "482 athletes", sub: "16% participation rate", icon: Trophy, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active Teams", value: "14 Teams", sub: "Intra & Inter school divisions", icon: Users, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Cultural Enrolment", value: "320 Students", sub: "Music, Dance & Drama squads", icon: Sparkles, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "AI Talent Rating", value: "92/100", sub: "High potential candidates identified", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const coaches = [
    { name: "Mr. Prasad", sport: "Cricket & Athletics", email: "prasad.p@school.edu", phone: "+91 98765 43210", license: "B-Level Certified Coach", status: "Active" },
    { name: "Mrs. Deepa", sport: "Basketball & Badminton", email: "deepa.d@school.edu", phone: "+91 98765 43211", license: "National Level Player & Coach", status: "Active" },
    { name: "Mr. Abraham", sport: "Football", email: "abraham.a@school.edu", phone: "+91 98765 43212", license: "UEFA C License", status: "Active" },
    { name: "Ms. Shruti", sport: "Cultural Lead & Classical Dance", email: "shruti.s@school.edu", phone: "+91 98765 43213", license: "Sangeet Visharad", status: "Active" },
  ];

  const teams = [
    { name: "Under-16 Cricket Team", members: 16, captain: "Rohan Mehta", record: "W-L: 8-2", status: "Training" },
    { name: "Girls Under-14 Basketball", members: 12, captain: "Pooja Rani", record: "W-L: 6-4", status: "Active" },
    { name: "Varsity Football Team", members: 18, captain: "Arjun Nair", record: "W-L: 11-1", status: "Elite Squad" },
    { name: "Debate & Mock UN Club", members: 22, captain: "Zara Sheikh", record: "Zonal Winners", status: "Preparing" },
    { name: "Classical Choir", members: 30, captain: "Anisha Roy", record: "State Champions", status: "Active" },
  ];

  const schedules = [
    { sport: "Football Boys Practice", coach: "Mr. Abraham", time: "3:30 PM – 5:00 PM", venue: "Main Field", attendance: "16/18 Present" },
    { sport: "Basketball Girls Practice", coach: "Mrs. Deepa", time: "4:00 PM – 5:30 PM", venue: "Indoor Court", attendance: "11/12 Present" },
    { sport: "Intensive Athletics Sprint", coach: "Mr. Prasad", time: "6:00 AM – 7:30 AM", venue: "Running Track", attendance: "8/10 Present" },
    { sport: "Cultural Play Rehearsals", coach: "Ms. Shruti", time: "3:30 PM – 5:00 PM", venue: "Auditorium", attendance: "14/15 Present" },
  ];

  const culturalEvents = [
    { title: "Monsoon Melodies Festival", date: "Aug 12, 2026", participants: 75, status: "Registrations Open", venue: "Auditorium" },
    { title: "Inter-School Theater Showcase", date: "Sep 05, 2026", participants: 42, status: "Auditions Completed", venue: "Open Air Theater" },
    { title: "National Independence Day Choir", date: "Aug 15, 2026", participants: 50, status: "In Rehearsals", venue: "Front Lawn" },
  ];

  const competitions = [
    { event: "State Inter-School Cricket Cup", opponent: "St. Xavier's Academy", date: "Jul 28, 2026", venue: "Zonal Stadium", status: "Upcoming" },
    { event: "District Basketball League Semi-Finals", opponent: "Greenwood Public School", date: "Jul 15, 2026", venue: "Indoor Court", status: "Next Week" },
    { event: "State level Yoga Olympiad", opponent: "Multiple Schools", date: "Aug 02, 2026", venue: "Sports Hall B", status: "Registrations Closed" },
  ];

  const achievements = [
    { recipient: "Aarav Sharma", event: "100m Zonal Athletics", award: "Gold Medal & New Meet Record (10.92s)", certificateNo: "CERT-2026-081", date: "Jun 20, 2026" },
    { recipient: "School Football Squad", event: "Under-16 Zonal League", award: "Tournament Champions Trophy", certificateNo: "CERT-2026-092", date: "Jun 28, 2026" },
    { recipient: "Zara Sheikh", event: "State Elocution Contest", award: "First Prize & Cash Award", certificateNo: "CERT-2026-074", date: "Jun 14, 2026" },
  ];

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Sports & Cultural Command Center</h1>
          <p className="text-slate-500 text-xs mt-1">Coordinate athletics training schedules, talent scouting, and national-level cultural competitions.</p>
        </div>
        <button onClick={() => alert("Sports register and achievements roster exported")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shrink-0">
          Export Roster & Achievements
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-blue-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats Deck */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {sportsStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
            <div className={`${stat.bg} p-2.5 rounded-lg`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div>
              <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
              <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab: Overview */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Upcoming Fixtures & Schedules</h3>
            <div className="space-y-3">
              {schedules.slice(0, 3).map((p, idx) => (
                <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <strong>{p.sport}</strong> · <span className="text-slate-500">{p.coach}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Venue: {p.venue} · Schedule: <span className="text-blue-600 font-bold">{p.time}</span></p>
                  </div>
                  <button onClick={() => alert("Attendance marked as verified")} className="px-2.5 py-1 text-[10px] font-bold text-blue-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                    Nudge Roster
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Talent Spotting & Equipment Insights</h3>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl space-y-1.5">
                <span className="text-[9px] font-bold uppercase bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">Talent Spotting</span>
                <p className="text-xs font-medium text-slate-700 leading-relaxed">Student Aarav Sharma ranks in top 5% for sprint speed and endurance. Recommend nominating for District trials.</p>
              </div>
              <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl space-y-1.5">
                <span className="text-[9px] font-bold uppercase bg-amber-100 text-amber-700 px-2 py-0.5 rounded">Equipment warning</span>
                <p className="text-xs font-medium text-slate-700 leading-relaxed">Basketball court equipment has reached high utilization wear limits. Replacement recommended.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Sports Management */}
      {activeTab === "sports-mgmt" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Sports Offered</h3>
          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-2.5 flex justify-between">
              <span><strong>Cricket</strong> · Primary venue: Main Oval · Equipments active: 8 sets</span>
              <span className="text-slate-500 font-bold">16% student participation</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span><strong>Basketball</strong> · Primary venue: Indoor Court · Court Health: Excellent</span>
              <span className="text-slate-500 font-bold">12% student participation</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span><strong>Football</strong> · Primary venue: Main Field · Field Health: Good</span>
              <span className="text-slate-500 font-bold">20% student participation</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span><strong>Athletics & Track</strong> · Primary venue: Zonal Track · Health: Normal</span>
              <span className="text-slate-500 font-bold">14% student participation</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Teams & Participation */}
      {activeTab === "teams" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Teams Registry</h3>
            <button onClick={() => alert("Create team dialogue opened")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ Add Team</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Team Name</th>
                  <th className="px-3 py-2.5 font-semibold">Members</th>
                  <th className="px-3 py-2.5 font-semibold">Captain</th>
                  <th className="px-3 py-2.5 font-semibold">Current Record</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {teams.map((t, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{t.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{t.members} students</td>
                    <td className="px-3 py-2.5 text-slate-600">{t.captain}</td>
                    <td className="px-3 py-2.5 text-slate-600">{t.record}</td>
                    <td className="px-3 py-2.5"><span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100">{t.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Coaches */}
      {activeTab === "coaches" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Coaching Staff Directory</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {coaches.map((c, i) => (
              <div key={i} className="p-4 border border-slate-200 rounded-xl space-y-2 bg-slate-50/50">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-slate-800 text-sm">{c.name}</h4>
                  <span className="px-2 py-0.5 text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full">{c.status}</span>
                </div>
                <div className="text-xs text-slate-500 space-y-1">
                  <div>Speciality: <strong className="text-slate-700">{c.sport}</strong></div>
                  <div>Credentials: <span>{c.license}</span></div>
                  <div>Contact: <span>{c.phone} | {c.email}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Practice Schedules */}
      {activeTab === "schedules" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Practice Schedules & Attendance Rates</h3>
            <button onClick={() => alert("Schedule meeting window")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ New Slot</button>
          </div>
          <div className="space-y-3">
            {schedules.map((s, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>{s.sport}</strong> · <span className="text-slate-500">{s.coach}</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Venue: {s.venue} · Schedule: <span className="text-blue-600 font-bold">{s.time}</span> · Attendance: {s.attendance}</p>
                </div>
                <button onClick={() => alert(`Attendance sheet locked for ${s.sport}`)} className="px-2.5 py-1 text-xs font-semibold text-emerald-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                  Verify attendance
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Cultural Events */}
      {activeTab === "cultural" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Cultural & Club Activities</h3>
            <button onClick={() => alert("Create cultural event opened")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ Create Event</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {culturalEvents.map((e, idx) => (
              <div key={idx} className="p-4 border border-slate-200 rounded-xl space-y-2 bg-gradient-to-br from-amber-50/20 to-orange-50/20">
                <span className="px-2 py-0.5 text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-100 rounded-full uppercase">{e.status}</span>
                <h4 className="font-bold text-slate-800 text-sm mt-1">{e.title}</h4>
                <div className="text-[11px] text-slate-500 space-y-1">
                  <div>Date: {e.date}</div>
                  <div>Venue: {e.venue}</div>
                  <div>Registered participants: <strong>{e.participants}</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Competitions & Fixtures */}
      {activeTab === "competitions" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Inter-School Tournament Fixtures</h3>
          <div className="space-y-3">
            {competitions.map((c, i) => (
              <div key={i} className="p-3.5 bg-slate-50 border border-slate-150 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="px-2 py-0.5 text-[9px] font-bold bg-violet-50 text-violet-700 border border-violet-100 rounded-full uppercase mr-2">{c.status}</span>
                  <strong>{c.event}</strong>
                  <p className="text-[10px] text-slate-400 mt-1">Opponent: {c.opponent} · Date: {c.date} · Venue: {c.venue}</p>
                </div>
                <button onClick={() => alert("Team selection panel opened")} className="px-3 py-1 bg-blue-600 text-white rounded text-[11px] font-bold cursor-pointer hover:bg-blue-700 shrink-0">
                  Select Squad
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Achievements & Certificates */}
      {activeTab === "achievements" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Student Awards & Honors</h3>
            <div className="divide-y divide-slate-100">
              {achievements.map((a, i) => (
                <div key={i} className="py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                  <div>
                    <strong>{a.recipient}</strong> · <span className="text-slate-500">{a.event}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Award: <span className="text-amber-600 font-bold">{a.award}</span> · Date: {a.date}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[10px] text-slate-400">{a.certificateNo}</span>
                    <button onClick={() => alert(`Certificate ${a.certificateNo} downloaded`)} className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded hover:bg-slate-100 text-[10px] font-bold text-slate-700 cursor-pointer">
                      Download PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Performance Analytics */}
      {activeTab === "analytics" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Athletics Fitness Index</h3>
            <div className="space-y-4 text-xs font-semibold">
              {[
                { name: "Aarav Sharma", score: 98, metric: "Sprint Speed (10.92s / 100m)" },
                { name: "Arjun Nair", score: 92, metric: "VO2 Max / Stamina (Good)" },
                { name: "Pooja Rani", score: 86, metric: "Agility drills (8.4s shuttle)" },
                { name: "Rohan Mehta", score: 89, metric: "Strength Index (Normal)" },
              ].map((a, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-800">{a.name} · <span className="text-slate-400 font-medium">{a.metric}</span></span>
                    <span className="text-blue-600 font-bold">{a.score}/100</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-1.5 rounded-full" style={{ width: `${a.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Sport Talent Scout Radar</h3>
            <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl space-y-2">
              <span className="text-[10px] font-bold text-indigo-700 uppercase bg-indigo-100 px-2 py-0.5 rounded">Scouting recommendations</span>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">Aarav Sharma has scored above the 95th percentile in physical fitness index across state-level schools. Recommending special athletic sponsorship and state trial registration.</p>
            </div>
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl space-y-2">
              <span className="text-[10px] font-bold text-emerald-700 uppercase bg-emerald-100 px-2 py-0.5 rounded">Annual Review outcome</span>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">School sports participation increased by 22% compared to last academic year. Zonal championship medals count: 18 Gold, 12 Silver, 8 Bronze.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
function HealthPage({ selectedRole }: { selectedRole?: string }) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "students", label: "Student Health Records" },
    { id: "staff", label: "Staff Health Records" },
    { id: "bmi", label: "BMI Registry" },
    { id: "vaccinations", label: "Vaccination Tracking" },
    { id: "checkups", label: "Medical Checkups" },
    { id: "first-aid", label: "First Aid & Clinic Logs" },
    { id: "emergency", label: "Emergency Contacts" },
    { id: "incidents", label: "Incident Reporting" },
    { id: "inspections", label: "Safety Inspections" }
  ];

  const healthStats = [
    { label: "Clinic Visits Today", value: "14 cases", sub: "12 first aid · 2 observation", icon: Heart, color: "text-rose-600", bg: "bg-rose-50" },
    { label: "Vaccination Reminders", value: "28 Students", sub: "Due for MMR & booster doses", icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Annual Screenings", value: "94% Completed", sub: "982/1045 screenings logged", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "AI Safety Index", value: "98/100", sub: "Zero major safety incidents", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const studentHealth = [
    { name: "Karan Mehta", class: "Grade 8-A", bloodGroup: "O+", allergies: "Peanuts, Cashews", chronic: "None", status: "Healthy" },
    { name: "Neha Sen", class: "Grade 6-B", bloodGroup: "A+", allergies: "Dust, Pollen", chronic: "Mild Asthma", status: "Under Observation" },
    { name: "Rahul Varma", class: "Grade 10-B", bloodGroup: "B-", allergies: "Penicillin", chronic: "Type 1 Diabetes", status: "Healthy" },
    { name: "Zara Sheikh", class: "Grade 9-A", bloodGroup: "AB+", allergies: "None", chronic: "None", status: "Healthy" },
    { name: "Aarav Sharma", class: "Grade 9-B", bloodGroup: "O-", allergies: "Lactose Intolerance", chronic: "None", status: "Healthy" },
  ];

  const staffHealth = [
    { name: "Mrs. Kavitha", dept: "Mathematics", bloodGroup: "O+", conditions: "Hypertension", emergencyContact: "Mr. Sharma (Spouse) - 9876543201" },
    { name: "Mr. Suresh", dept: "Science", bloodGroup: "B+", conditions: "None", emergencyContact: "Mrs. Suresh (Spouse) - 9876543202" },
    { name: "Mrs. Deepa", dept: "English", bloodGroup: "A-", conditions: "None", emergencyContact: "Mr. Deepa (Spouse) - 9876543203" },
    { name: "Mr. Prasad", dept: "Physical Ed.", bloodGroup: "AB+", conditions: "None", emergencyContact: "Mr. Prasad Sr. (Father) - 9876543204" },
  ];

  const bmiRecords = [
    { name: "Karan Mehta", class: "Grade 8-A", height: "162 cm", weight: "52 kg", bmi: "19.8", status: "Normal" },
    { name: "Neha Sen", class: "Grade 6-B", height: "148 cm", weight: "36 kg", bmi: "16.4", status: "Underweight" },
    { name: "Rahul Varma", class: "Grade 10-B", height: "174 cm", weight: "82 kg", bmi: "27.1", status: "Overweight" },
    { name: "Zara Sheikh", class: "Grade 9-A", height: "158 cm", weight: "49 kg", bmi: "19.6", status: "Normal" },
  ];

  const vaccinations = [
    { name: "Neha Sen", class: "Grade 6-B", vaccine: "MMR Booster", status: "Due", deadline: "Jul 20, 2026" },
    { name: "Karan Mehta", class: "Grade 8-A", vaccine: "Tdap", status: "Completed", deadline: "Jun 15, 2026" },
    { name: "Aarav Sharma", class: "Grade 9-B", vaccine: "HPV Dose 2", status: "Due", deadline: "Jul 25, 2026" },
    { name: "Priya Sharma", class: "Grade 10-A", vaccine: "Meningococcal", status: "Completed", deadline: "May 10, 2026" },
  ];

  const checkups = [
    { title: "Annual Dental Screening", target: "All Grades", date: "Jul 22 - Jul 25, 2026", status: "Scheduled", inCharge: "Dr. Roy (Dentist)" },
    { title: "Vision & Hearing screening", target: "Grades 1-5", date: "Jun 10 - Jun 12, 2026", status: "Completed", inCharge: "Dr. Sen (Pediatrician)" },
    { title: "General Physical Assessment", target: "Grades 6-12", date: "Jul 05 - Jul 08, 2026", status: "Ongoing", inCharge: "Dr. Varma & Staff" },
  ];

  const clinicLogs = [
    { student: "Karan Mehta", class: "Grade 8-A", complaint: "Mild Fever & Headache", treatment: "Paracetamol 250mg & Rest", checkIn: "10:15 AM", status: "Resting in Sickbay" },
    { student: "Neha Sen", class: "Grade 6-B", complaint: "Minor sprain during assembly", treatment: "Cold compress & bandage", checkIn: "08:45 AM", status: "Discharged to Class" },
    { student: "Arjun Nair", class: "Grade 9-C", complaint: "Nosebleed during PE class", treatment: "Pinch & lean forward, Ice pack", checkIn: "11:30 AM", status: "Discharged to Class" },
  ];

  const emergencyContacts = [
    { student: "Karan Mehta", parentName: "Rajesh Mehta", relationship: "Father", primaryPhone: "+91 98765 43100", secondaryPhone: "+91 98765 43101" },
    { student: "Neha Sen", parentName: "Abhijit Sen", relationship: "Father", primaryPhone: "+91 98765 43102", secondaryPhone: "+91 98765 43103" },
    { student: "Rahul Varma", parentName: "Sunita Varma", relationship: "Mother", primaryPhone: "+91 98765 43104", secondaryPhone: "+91 98765 43105" },
    { student: "Zara Sheikh", parentName: "Faisal Sheikh", relationship: "Father", primaryPhone: "+91 98765 43106", secondaryPhone: "+91 98765 43107" },
  ];

  const incidentReports = [
    { id: "INC-2026-04", victim: "Rohan Mehta", loc: "Playground", desc: "Slipped on wet grass during football practice, grazed knee", severity: "Minor", actionTaken: "Wound cleaned, antiseptic applied", date: "Jul 02, 2026" },
    { id: "INC-2026-03", victim: "Anisha Roy", loc: "Chemistry Lab", desc: "Minor chemical spill on hand (dilute HCl)", severity: "Moderate", actionTaken: "Flushed with water for 15 mins, applied burn gel", date: "Jun 28, 2026" },
  ];

  const safetyInspections = [
    { facility: "School Cafeteria & Kitchen", lastInspect: "Jul 01, 2026", score: "96/100", inspector: "Health Inspector Rao", status: "Excellent" },
    { facility: "Chemistry & Physics Labs", lastInspect: "Jun 28, 2026", score: "92/100", inspector: "Safety Officer Patil", status: "Good" },
    { facility: "Primary Wing Play Area", lastInspect: "Jul 03, 2026", score: "88/100", inspector: "Safety Officer Patil", status: "Action Required" },
  ];

  const statusColor = {
    Healthy: "text-emerald-600 bg-emerald-50",
    "Under Observation": "text-amber-600 bg-amber-50",
    Normal: "text-emerald-600 bg-emerald-50",
    Underweight: "text-rose-600 bg-rose-50",
    Overweight: "text-amber-600 bg-amber-50",
    Completed: "text-emerald-600 bg-emerald-50",
    Due: "text-rose-600 bg-rose-50",
    Scheduled: "text-blue-600 bg-blue-50",
    Ongoing: "text-indigo-600 bg-indigo-50",
    "Discharged to Class": "text-emerald-600 bg-emerald-50",
    "Resting in Sickbay": "text-blue-600 bg-blue-50",
    Minor: "text-emerald-600 bg-emerald-50",
    Moderate: "text-amber-600 bg-amber-50",
    Excellent: "text-emerald-600 bg-emerald-50",
    Good: "text-emerald-600 bg-emerald-50",
    "Action Required": "text-rose-600 bg-rose-50 border-rose-100",
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Health & Campus Safety Command</h1>
          <p className="text-slate-500 text-xs mt-1">Monitor campus clinical visits, health passports, vaccination schedules, and structural safety audits.</p>
        </div>
        <button onClick={() => alert("Clinic logs and safety manifests exported")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shrink-0">
          Export Health & Safety Records
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-rose-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:border-rose-300 hover:text-rose-600"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats Deck */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {healthStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
            <div className={`${stat.bg} p-2.5 rounded-lg`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div>
              <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
              <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab: Overview */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Clinic Logs (Today)</h3>
            <div className="space-y-3">
              {clinicLogs.map((p, idx) => (
                <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <strong>{p.student}</strong> <span className="text-slate-400">({p.class})</span> · <span className="text-slate-600 font-medium">{p.complaint}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Rx: {p.treatment} · Check-in: <span className="text-slate-600 font-bold">{p.checkIn}</span></p>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[p.status]}`}>{p.status}</span>
                    <button onClick={() => alert(`Parent of ${p.student} notified.`)} className="px-2.5 py-1 text-[10px] font-bold text-blue-600 bg-white border border-slate-200 rounded hover:bg-slate-50 cursor-pointer">Notify Parent</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Clinical & Safety Alerts</h3>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl space-y-1.5">
                <span className="text-[9px] font-bold uppercase bg-red-100 text-red-700 px-2 py-0.5 rounded">Seasonal Flu Alert</span>
                <p className="text-xs font-medium text-slate-700 leading-relaxed">Grade 6 has shown a 14% increase in seasonal flu absences. Enhanced classroom hygiene checks recommended.</p>
              </div>
              <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl space-y-1.5">
                <span className="text-[9px] font-bold uppercase bg-amber-100 text-amber-700 px-2 py-0.5 rounded">BMI Alert</span>
                <p className="text-xs font-medium text-slate-700 leading-relaxed">18 student profiles indicate minor deviations in BMI trends. Schedule nutritional counseling logs.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Student Health Records */}
      {activeTab === "students" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Student Health Passports</h3>
            <button onClick={() => alert("Create student health form opened")} className="px-3 py-1.5 text-xs font-bold bg-rose-600 text-white rounded-lg hover:bg-rose-700 cursor-pointer">+ Add Record</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Student Name</th>
                  <th className="px-3 py-2.5 font-semibold">Class</th>
                  <th className="px-3 py-2.5 font-semibold">Blood Group</th>
                  <th className="px-3 py-2.5 font-semibold">Known Allergies</th>
                  <th className="px-3 py-2.5 font-semibold">Chronic Conditions</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {studentHealth.map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{s.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{s.class}</td>
                    <td className="px-3 py-2.5 text-slate-600">{s.bloodGroup}</td>
                    <td className="px-3 py-2.5 text-rose-600 font-medium">{s.allergies}</td>
                    <td className="px-3 py-2.5 text-slate-600">{s.chronic}</td>
                    <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[s.status]}`}>{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Staff Health Records */}
      {activeTab === "staff" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Staff Health Roster</h3>
            <button onClick={() => alert("Create staff health form opened")} className="px-3 py-1.5 text-xs font-bold bg-rose-600 text-white rounded-lg hover:bg-rose-700 cursor-pointer">+ Add Staff</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Staff Name</th>
                  <th className="px-3 py-2.5 font-semibold">Department</th>
                  <th className="px-3 py-2.5 font-semibold">Blood Group</th>
                  <th className="px-3 py-2.5 font-semibold">Conditions</th>
                  <th className="px-3 py-2.5 font-semibold">Emergency Contacts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {staffHealth.map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{s.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{s.dept}</td>
                    <td className="px-3 py-2.5 text-slate-600">{s.bloodGroup}</td>
                    <td className="px-3 py-2.5 text-rose-600 font-medium">{s.conditions}</td>
                    <td className="px-3 py-2.5 text-slate-600">{s.emergencyContact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: BMI Registry */}
      {activeTab === "bmi" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">BMI & Growth Tracking</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Student Name</th>
                  <th className="px-3 py-2.5 font-semibold">Class</th>
                  <th className="px-3 py-2.5 font-semibold">Height</th>
                  <th className="px-3 py-2.5 font-semibold">Weight</th>
                  <th className="px-3 py-2.5 font-semibold">Calculated BMI</th>
                  <th className="px-3 py-2.5 font-semibold">BMI Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bmiRecords.map((r, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{r.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{r.class}</td>
                    <td className="px-3 py-2.5 text-slate-600">{r.height}</td>
                    <td className="px-3 py-2.5 text-slate-600">{r.weight}</td>
                    <td className="px-3 py-2.5 font-bold text-slate-800">{r.bmi}</td>
                    <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[r.status]}`}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Vaccination Tracking */}
      {activeTab === "vaccinations" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Student Immunization Tracker</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Student Name</th>
                  <th className="px-3 py-2.5 font-semibold">Class</th>
                  <th className="px-3 py-2.5 font-semibold">Vaccine Dose</th>
                  <th className="px-3 py-2.5 font-semibold">Immunization Date/Deadline</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                  <th className="px-3 py-2.5 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {vaccinations.map((v, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{v.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{v.class}</td>
                    <td className="px-3 py-2.5 text-slate-600">{v.vaccine}</td>
                    <td className="px-3 py-2.5 text-slate-600">{v.deadline}</td>
                    <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[v.status]}`}>{v.status}</span></td>
                    <td className="px-3 py-2.5">
                      {v.status === "Due" && (
                        <button onClick={() => alert(`MMR vaccine deadline reminder dispatched to parent`)} className="px-2 py-0.5 text-[9px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded cursor-pointer">Nudge Parent</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Medical Checkups */}
      {activeTab === "checkups" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Screening Campaigns & Schedules</h3>
          <div className="space-y-3">
            {checkups.map((c, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>{c.title}</strong> · <span className="text-slate-500">{c.target}</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Campaign Window: {c.date} · Doctor: {c.inCharge}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[c.status]}`}>{c.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: First Aid & Clinic Logs */}
      {activeTab === "first-aid" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Clinic Dispensation Manifest</h3>
            <button onClick={() => alert("New clinic log opened")} className="px-3 py-1.5 text-xs font-bold bg-rose-600 text-white rounded-lg hover:bg-rose-700 cursor-pointer">+ New Visit</button>
          </div>
          <div className="space-y-3">
            {clinicLogs.map((log, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>{log.student}</strong> <span className="text-slate-500">({log.class})</span>
                  <p className="text-slate-600 font-medium mt-0.5">Complaint: {log.complaint} · treatment: {log.treatment}</p>
                  <span className="text-[10px] text-slate-400">Timestamp: {log.checkIn}</span>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[log.status]}`}>{log.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Emergency Contacts */}
      {activeTab === "emergency" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Family & Emergency Contacts</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Student</th>
                  <th className="px-3 py-2.5 font-semibold">Primary Parent/Guardian</th>
                  <th className="px-3 py-2.5 font-semibold">Relationship</th>
                  <th className="px-3 py-2.5 font-semibold">Primary Contact</th>
                  <th className="px-3 py-2.5 font-semibold">Alternative Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {emergencyContacts.map((c, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{c.student}</td>
                    <td className="px-3 py-2.5 text-slate-600">{c.parentName}</td>
                    <td className="px-3 py-2.5 text-slate-500">{c.relationship}</td>
                    <td className="px-3 py-2.5 font-mono text-slate-700">{c.primaryPhone}</td>
                    <td className="px-3 py-2.5 font-mono text-slate-400">{c.secondaryPhone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Incident Reporting */}
      {activeTab === "incidents" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Campus Injury & Accident Register</h3>
            <button onClick={() => alert("Log incident form opened")} className="px-3 py-1.5 text-xs font-bold bg-rose-600 text-white rounded-lg hover:bg-rose-700 cursor-pointer">+ Log Incident</button>
          </div>
          <div className="space-y-3">
            {incidentReports.map((i, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <strong>ID: {i.id} · victim: {i.victim}</strong>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[i.severity]}`}>{i.severity} Severity</span>
                </div>
                <div className="text-slate-600 leading-relaxed">
                  <div>Event Details: {i.desc}</div>
                  <div>Location: <strong>{i.loc}</strong> · Date: {i.date}</div>
                  <div>Action Taken: <span className="font-medium text-slate-800">{i.actionTaken}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Safety Inspections */}
      {activeTab === "inspections" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">School Facilities Audits</h3>
            <button onClick={() => alert("Schedule facility inspection")} className="px-3 py-1.5 text-xs font-bold bg-rose-600 text-white rounded-lg hover:bg-rose-700 cursor-pointer">+ Schedule Audit</button>
          </div>
          <div className="space-y-3">
            {safetyInspections.map((s, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>{s.facility}</strong>
                  <p className="text-[10px] text-slate-400 mt-0.5">Audited: {s.lastInspect} · Inspector: {s.inspector}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-800">Score: {s.score}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[s.status]}`}>{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
function GovSchemesPage({ selectedRole }: { selectedRole?: string }) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "schemes", label: "Scheme Master" },
    { id: "eligible", label: "Eligible Students" },
    { id: "beneficiary", label: "Beneficiary Tracking" },
    { id: "scholarship", label: "Scholarship DBT Tracker" },
    { id: "uniform", label: "Uniform Distribution" },
    { id: "midday", label: "Mid-Day Meal (PM POSHAN)" },
    { id: "textbooks", label: "Textbook Distribution" },
    { id: "compliance", label: "Compliance & Audits" },
    { id: "utilization", label: "Utilization Reports" }
  ];

  const schemeStats = [
    { label: "Active Beneficiaries", value: "684 students", sub: "65.4% total enrolment", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Funds Disbursed", value: "₹4.82 Lakhs", sub: "DBT transfers this term", icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Compliance Rate", value: "100%", sub: "Zero pending audit queries", icon: Shield, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "AI Forecasted Grant", value: "₹5.50 Lakhs", sub: "Next quarter grant estimation", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const schemeMaster = [
    { name: "Pre-Matric Scholarship (SC/ST/OBC)", ministry: "Ministry of Social Justice", grantAmt: "₹1,200/annum", target: "Grades 1-10", status: "Active" },
    { name: "PM POSHAN (Mid-Day Meal)", ministry: "Ministry of Education", grantAmt: "Covers daily nutritional meal", target: "Grades 1-8", status: "Active" },
    { name: "Free Uniform Distribution", ministry: "State Education Dept", grantAmt: "2 pairs of uniforms/student", target: "Grades 1-8", status: "Active" },
    { name: "Free Textbook Distribution Scheme", ministry: "CBSE & State Board", grantAmt: "Complete bookset", target: "Grades 1-10", status: "Active" },
    { name: "National Means-cum-Merit Scholarship", ministry: "Central Govt", grantAmt: "₹12,000/annum", target: "Grade 9 & 10 (Selected)", status: "Active" }
  ];

  const eligibleStudents = [
    { name: "Karan Mehta", class: "Grade 8-A", criteriaMatched: "PM POSHAN, Textbooks, Uniform", verified: "Yes", status: "Eligible" },
    { name: "Neha Sen", class: "Grade 6-B", criteriaMatched: "PM POSHAN, Pre-Matric, Textbooks", verified: "Yes", status: "Eligible" },
    { name: "Zara Sheikh", class: "Grade 9-A", criteriaMatched: "National Means-cum-Merit, Textbooks", verified: "Yes", status: "Eligible" },
    { name: "Rahul Varma", class: "Grade 10-B", criteriaMatched: "Pre-Matric Scholarship", verified: "No", status: "Verification Pending" },
  ];

  const beneficiaryTracking = [
    { name: "Karan Mehta", class: "Grade 8-A", scheme: "PM POSHAN Meal", benefitReceived: "Served Daily", dateLogged: "Jul 07, 2026", status: "Delivered" },
    { name: "Neha Sen", class: "Grade 6-B", scheme: "Free Uniforms (Size 28)", benefitReceived: "2 Pairs", dateLogged: "Jul 02, 2026", status: "Delivered" },
    { name: "Aarav Sharma", class: "Grade 9-B", scheme: "Free Textbooks (Gr 9 NCERT)", benefitReceived: "1 Bookset", dateLogged: "Jun 28, 2026", status: "Delivered" },
    { name: "Rahul Varma", class: "Grade 10-B", scheme: "Pre-Matric Scholarship Fund", benefitReceived: "₹1,200 (Bank DBT)", dateLogged: "Pending Verification", status: "Processing" },
  ];

  const scholarshipDbt = [
    { student: "Neha Sen", scheme: "Pre-Matric OBC Scholarship", amount: "₹1,200", bankName: "SBI - A/C ****8219", transactionId: "TXN-DBT-92811", status: "Success", date: "Jun 24, 2026" },
    { student: "Zara Sheikh", scheme: "Means-cum-Merit Scholarship", amount: "₹12,000", bankName: "PNB - A/C ****3304", transactionId: "TXN-DBT-88219", status: "Success", date: "Jun 20, 2026" },
    { student: "Rohan Mehta", scheme: "Pre-Matric SC Scholarship", amount: "₹1,200", bankName: "HDFC - A/C ****5512", transactionId: "Pending", status: "Processing", date: "In Progress" },
  ];

  const uniformDistribution = [
    { grade: "Grade 1-3", boysReq: 42, girlsReq: 38, distributed: 80, balance: 0, status: "Completed" },
    { grade: "Grade 4-5", boysReq: 48, girlsReq: 52, distributed: 96, balance: 4, status: "Pending Stock" },
    { grade: "Grade 6-8", boysReq: 62, girlsReq: 58, distributed: 120, balance: 0, status: "Completed" },
  ];

  const middayMeal = [
    { date: "Jul 07, 2026", primaryServed: "214 students", upperPrimaryServed: "182 students", menu: "Dal Khichdi & Boiled Egg", grainConsumption: "45 kg Rice / 12 kg Dal", auditStatus: "Verified" },
    { date: "Jul 06, 2026", primaryServed: "218 students", upperPrimaryServed: "185 students", menu: "Veg Pulao & Soy chunks", grainConsumption: "46 kg Rice / 14 kg Soy", auditStatus: "Verified" },
    { date: "Jul 05, 2026", primaryServed: "210 students", upperPrimaryServed: "180 students", menu: "Rice & Sambar, Green Salad", grainConsumption: "44 kg Rice / 15 kg Pulse", auditStatus: "Verified" },
  ];

  const textbookDistribution = [
    { subject: "Mathematics Grade 10", required: 88, inStock: 90, distributed: 88, pending: 0, status: "Completed" },
    { subject: "Science Grade 9", required: 72, inStock: 70, distributed: 70, pending: 2, status: "Low Stock" },
    { subject: "Social Studies Grade 8", required: 94, inStock: 100, distributed: 94, pending: 0, status: "Completed" },
    { subject: "English Literature Grade 7", required: 85, inStock: 85, distributed: 80, pending: 5, status: "Pending Distribution" },
  ];

  const complianceAudits = [
    { checkpoint: "UDISE+ Student Profile Synchronization", frequency: "Annual", lastCheck: "Jul 01, 2026", auditor: "SMC Auditor Sen", status: "Compliant" },
    { checkpoint: "DBT Beneficiary Aadhaar Seeding check", frequency: "Quarterly", lastCheck: "Jun 15, 2026", auditor: "State DBT Cell", status: "Compliant (98% Seeded)" },
    { checkpoint: "PM POSHAN Nutrition & Safety Audit", frequency: "Monthly", lastCheck: "Jun 28, 2026", auditor: "Food Safety Inspector Rao", status: "PM POSHAN compliant" },
    { checkpoint: "Uniform and Textbook procurement manifests", frequency: "Biannual", lastCheck: "Jul 03, 2026", auditor: "SMC Auditor Sen", status: "Compliant" },
  ];

  const statusColor: Record<string, string> = {
    Active: "text-emerald-600 bg-emerald-50",
    Eligible: "text-emerald-600 bg-emerald-50",
    "Verification Pending": "text-rose-600 bg-rose-50 border-rose-100",
    Delivered: "text-emerald-600 bg-emerald-50",
    Processing: "text-amber-600 bg-amber-50",
    Success: "text-emerald-600 bg-emerald-50",
    Completed: "text-emerald-600 bg-emerald-50",
    "Pending Stock": "text-rose-600 bg-rose-50 border-rose-100",
    "Pending Distribution": "text-amber-600 bg-amber-50",
    "Low Stock": "text-amber-600 bg-amber-50",
    Verified: "text-emerald-600 bg-emerald-50",
    Compliant: "text-emerald-600 bg-emerald-50",
    "Compliant (98% Seeded)": "text-emerald-600 bg-emerald-50",
    "PM POSHAN compliant": "text-emerald-600 bg-emerald-50",
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Government Scheme & DBT Portal</h1>
          <p className="text-slate-500 text-xs mt-1">Manage state & central government scholarships, daily PM POSHAN statistics, and textbook/uniform benefits distribution.</p>
        </div>
        <div className="flex gap-2">
          {hasPermission(selectedRole, "gov_schemes", "export") && (
            <button onClick={() => alert("Government Portal UDISE+ Excel template downloaded")} className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg cursor-pointer">
              UDISE+ Export
            </button>
          )}
          {hasPermission(selectedRole, "gov_schemes", "export") && (
            <button onClick={() => alert("Annual scheme utilization manifest generated")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shrink-0">
              Export Scheme utilization Report
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-blue-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats Deck */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {schemeStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
            <div className={`${stat.bg} p-2.5 rounded-lg`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div>
              <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
              <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab: Overview */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Recent Beneficiary Disbursements</h3>
            <div className="space-y-3">
              {beneficiaryTracking.slice(0, 3).map((b, idx) => (
                <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <strong>{b.name}</strong> <span className="text-slate-455">({b.class})</span> · <span className="text-slate-600 font-medium">{b.scheme}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Benefit: {b.benefitReceived} · Logged: {b.dateLogged}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[b.status]}`}>{b.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Scheme Utilization Analytics</h3>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl space-y-1.5">
                <span className="text-[9px] font-bold uppercase bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">Grant Utilization Alert</span>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold">Scholarship fund DBT utilization is at 94.2%. Recommending immediate verification of 2 pending student accounts to secure remaining central grant.</p>
              </div>
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl space-y-1.5">
                <span className="text-[9px] font-bold uppercase bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">Mid-Day Meal Efficiency</span>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold">Daily food grain variance is low (0.4%). Rice stocks are sufficient for the next 28 academic calendar days.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Scheme Master */}
      {activeTab === "schemes" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Available Government Schemes</h3>
            {hasPermission(selectedRole, "gov_schemes", "create") && <button onClick={() => alert("Add scheme form opened")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ New Scheme</button>}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Scheme Name</th>
                  <th className="px-3 py-2.5 font-semibold">Ministry / Department</th>
                  <th className="px-3 py-2.5 font-semibold">Grant Value</th>
                  <th className="px-3 py-2.5 font-semibold">Target Group</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {schemeMaster.map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{s.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{s.ministry}</td>
                    <td className="px-3 py-2.5 text-slate-650 font-semibold">{s.grantAmt}</td>
                    <td className="px-3 py-2.5 text-slate-650">{s.target}</td>
                    <td className="px-3 py-2.5"><span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Eligible Students */}
      {activeTab === "eligible" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Eligibility Mapping & Verification</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Student Name</th>
                  <th className="px-3 py-2.5 font-semibold">Class</th>
                  <th className="px-3 py-2.5 font-semibold">Matched Schemes</th>
                  <th className="px-3 py-2.5 font-semibold">Aadhaar Verified</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {eligibleStudents.map((e, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{e.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{e.class}</td>
                    <td className="px-3 py-2.5 text-slate-650">{e.criteriaMatched}</td>
                    <td className="px-3 py-2.5 font-semibold text-slate-650">{e.verified}</td>
                    <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[e.status]}`}>{e.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Beneficiary Tracking */}
      {activeTab === "beneficiary" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Beneficiary Disbursement Log</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Student Name</th>
                  <th className="px-3 py-2.5 font-semibold">Class</th>
                  <th className="px-3 py-2.5 font-semibold">Scheme</th>
                  <th className="px-3 py-2.5 font-semibold">Benefit Details</th>
                  <th className="px-3 py-2.5 font-semibold">Date Logged</th>
                  <th className="px-3 py-2.5 font-semibold">Disbursement Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {beneficiaryTracking.map((b, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{b.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{b.class}</td>
                    <td className="px-3 py-2.5 text-slate-650">{b.scheme}</td>
                    <td className="px-3 py-2.5 text-slate-650">{b.benefitReceived}</td>
                    <td className="px-3 py-2.5 text-slate-500">{b.dateLogged}</td>
                    <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[b.status]}`}>{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Scholarship DBT Tracker */}
      {activeTab === "scholarship" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Direct Benefit Transfer (DBT) Registry</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Student</th>
                  <th className="px-3 py-2.5 font-semibold">Scholarship Scheme</th>
                  <th className="px-3 py-2.5 font-semibold">Amount</th>
                  <th className="px-3 py-2.5 font-semibold">Bank Account</th>
                  <th className="px-3 py-2.5 font-semibold">Transaction ID</th>
                  <th className="px-3 py-2.5 font-semibold">Disbursed Date</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scholarshipDbt.map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{s.student}</td>
                    <td className="px-3 py-2.5 text-slate-500">{s.scheme}</td>
                    <td className="px-3 py-2.5 font-bold text-slate-850">{s.amount}</td>
                    <td className="px-3 py-2.5 text-slate-600">{s.bankName}</td>
                    <td className="px-3 py-2.5 font-mono text-slate-500">{s.transactionId}</td>
                    <td className="px-3 py-2.5 text-slate-500">{s.date}</td>
                    <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[s.status]}`}>{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Uniform Distribution */}
      {activeTab === "uniform" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">School Uniform Distribution Stats</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Grade Group</th>
                  <th className="px-3 py-2.5 font-semibold">Boys Requirement</th>
                  <th className="px-3 py-2.5 font-semibold">Girls Requirement</th>
                  <th className="px-3 py-2.5 font-semibold">Distributed Sets</th>
                  <th className="px-3 py-2.5 font-semibold">Stock Balance Delay</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {uniformDistribution.map((u, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{u.grade}</td>
                    <td className="px-3 py-2.5 text-slate-600">{u.boysReq} pairs</td>
                    <td className="px-3 py-2.5 text-slate-600">{u.girlsReq} pairs</td>
                    <td className="px-3 py-2.5 text-slate-600 font-bold">{u.distributed}</td>
                    <td className="px-3 py-2.5 text-rose-600 font-semibold">{u.balance}</td>
                    <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[u.status]}`}>{u.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Mid-Day Meal (PM POSHAN) */}
      {activeTab === "midday" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">PM POSHAN Daily Cooking Logs</h3>
            <button onClick={() => alert("Log mid-day meal entries")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ Log Daily Meal</button>
          </div>
          <div className="space-y-3">
            {middayMeal.map((m, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs">
                <div className="flex justify-between items-center">
                  <strong>Date: {m.date}</strong>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">{m.auditStatus}</span>
                </div>
                <div className="text-slate-600 grid grid-cols-1 md:grid-cols-3 gap-2">
                  <div>Primary served: <strong>{m.primaryServed}</strong></div>
                  <div>Upper primary: <strong>{m.upperPrimaryServed}</strong></div>
                  <div>Menu served: <strong>{m.menu}</strong></div>
                </div>
                <div className="text-[10px] text-slate-400">Inventory Grain Consumption: {m.grainConsumption}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Textbook Distribution */}
      {activeTab === "textbooks" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">NCERT Textbook Distribution Register</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Book Set / Subject</th>
                  <th className="px-3 py-2.5 font-semibold">Required Count</th>
                  <th className="px-3 py-2.5 font-semibold">In Stock</th>
                  <th className="px-3 py-2.5 font-semibold">Distributed</th>
                  <th className="px-3 py-2.5 font-semibold">Pending Delivery</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {textbookDistribution.map((t, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{t.subject}</td>
                    <td className="px-3 py-2.5 text-slate-600">{t.required}</td>
                    <td className="px-3 py-2.5 text-slate-600">{t.inStock}</td>
                    <td className="px-3 py-2.5 text-slate-600 font-bold">{t.distributed}</td>
                    <td className="px-3 py-2.5 text-rose-600 font-semibold">{t.pending}</td>
                    <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[t.status]}`}>{t.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Compliance & Audits */}
      {activeTab === "compliance" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Compliance & Guidelines Adherence checklist</h3>
          <div className="space-y-3">
            {complianceAudits.map((c, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>{c.checkpoint}</strong> · <span className="text-slate-500">{c.frequency} audit</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Last Checked: {c.lastCheck} · Auditor: {c.auditor}</p>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">{c.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Utilization Reports */}
      {activeTab === "utilization" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Scheme Utilization breakdown (Annual)</h3>
            <div className="space-y-4 text-xs font-semibold">
              {[
                { name: "Pre-Matric Scholarship SC/ST", utilized: 96, budget: "₹3,40,000 utilized" },
                { name: "PM POSHAN Food Grains", utilized: 88, budget: "₹1,80,000 utilized" },
                { name: "Free Textbook distribution", utilized: 100, budget: "₹92,000 utilized" },
                { name: "Free Uniform Scheme", utilized: 92, budget: "₹1,20,000 utilized" },
              ].map((s, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-800">{s.name} · <span className="text-slate-400 font-medium">{s.budget}</span></span>
                    <span className="text-blue-600 font-bold">${s.utilized}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-1.5 rounded-full" style={{ width: `${s.utilized}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">DBT Fund Disbursals Status</h3>
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl space-y-2 mt-3">
                <span className="text-[10px] font-bold text-indigo-700 uppercase bg-indigo-100 px-2 py-0.5 rounded">AI Fund Advice</span>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold font-medium">State scholarship grant DBT is 98% completed. 2 students (Rahul Varma, Rohan Mehta) have pending bank Aadhaar seeding error logs. Recommend SMS warning parent.</p>
              </div>
            </div>
            <button onClick={() => alert("Consolidated government utilization certificate generated")} className="w-full py-2.5 bg-blue-600 text-white rounded-xl font-bold text-xs hover:bg-blue-700 cursor-pointer text-center">
              Generate Utilization Certificate (UC)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CSRPage({ selectedRole }: { selectedRole?: string }) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "registry", label: "Project Registration" },
    { id: "sponsors", label: "Sponsor Directory" },
    { id: "budgets", label: "Budget Tracking" },
    { id: "activities", label: "Project Activities" },
    { id: "infra", label: "Infrastructure Donations" },
    { id: "equipment", label: "Equipment Donations" },
    { id: "progress", label: "Progress & Photos" },
    { id: "reports", label: "CSR Reports & Impact" }
  ];

  const csrStats = [
    { label: "Active CSR Projects", value: "6 Projects", sub: "Currently under execution", icon: Briefcase, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Total CSR Funding", value: "₹24.5 Lakhs", sub: "Committed this fiscal year", icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Donated Equipment", value: "142 items", sub: "Desks, smartboards, purifiers", icon: Package, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Impact Score", value: "96/100", sub: "AI student improvement index", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const projects = [
    { name: "Vikas Smart Labs Phase I", sponsor: "TechMahindra Foundation", budget: "₹8,50,000", timeline: "Jan - Aug 2026", status: "In Progress" },
    { name: "Clean Drinking Water Initiative", sponsor: "Tata Trust", budget: "₹3,20,000", timeline: "Mar - Jul 2026", status: "Completed" },
    { name: "Primary Class refurbishment", sponsor: "ICICI Foundation", budget: "₹5,00,000", timeline: "May - Oct 2026", status: "In Progress" },
    { name: "High-Capacity STEM Lab Kit", sponsor: "Infosys CSR Cell", budget: "₹4,80,000", timeline: "Jun - Nov 2026", status: "Approved" },
    { name: "Green Campus Solar Grid", sponsor: "ReNew Power Ltd", budget: "₹3,00,000", timeline: "Jul - Dec 2026", status: "Approved" }
  ];

  const sponsors = [
    { company: "TechMahindra Foundation", contact: "Mr. Rajeev Sen", email: "rajeev@techm.org", taxId: "AAACT8819Q", status: "Platinum Partner" },
    { company: "Tata Trust", contact: "Ms. Shalini Roy", email: "s.roy@tatatrusts.org", taxId: "AABCT5512L", status: "Key Contributor" },
    { company: "ICICI Foundation", contact: "Mr. Amit Shah", email: "amit.shah@icici.org", taxId: "AACCT9901M", status: "Active Sponsor" },
    { company: "Infosys CSR Cell", contact: "Mrs. Preethi Varma", email: "preethi_v@infosys.com", taxId: "AADCT1045F", status: "Approved Sponsor" }
  ];

  const budgets = [
    { project: "Vikas Smart Labs Phase I", allocated: "₹8,50,000", received: "₹6,00,000", spent: "₹4,80,000", balance: "₹1,20,000" },
    { project: "Clean Drinking Water Initiative", allocated: "₹3,20,000", received: "₹3,20,000", spent: "₹3,15,000", balance: "₹5,000" },
    { project: "Primary Class refurbishment", allocated: "₹5,00,000", received: "₹2,50,000", spent: "₹1,80,000", balance: "₹70,000" },
    { project: "High-Capacity STEM Lab Kit", allocated: "₹4,80,000", received: "₹1,20,000", spent: "₹0", balance: "₹1,20,000" }
  ];

  const activities = [
    { task: "Smart board mounts calibration", project: "Vikas Smart Labs", date: "Jul 05, 2026", lead: "Site Engineer Roy", status: "Completed" },
    { task: "Classroom 5B wall painting & plastering", project: "Primary Class Refurbishment", date: "Jul 10, 2026", lead: "Superintendent Prasad", status: "Scheduled" },
    { task: "RO Water Purifier filters assembly", project: "Clean Water Initiative", date: "Jul 02, 2026", lead: "Tata Trust Engineer", status: "Completed" },
    { task: "Wiring & ethernet installation", project: "Vikas Smart Labs", date: "Jul 08, 2026", lead: "Electrician Mohan", status: "Ongoing" }
  ];

  const infraDonations = [
    { facility: "Interactive STEM Activity Room", project: "Vikas Smart Labs", cost: "₹4,50,000", contractor: "Hindustan Builders", status: "Ready for Handover" },
    { facility: "12 Dual-Tap Smart drinking counters", project: "Clean Water Initiative", cost: "₹2,10,000", contractor: "Aquafit Systems", status: "Operational" },
    { facility: "Primary Wing restroom upgrades", project: "Primary Class Refurbishment", cost: "₹3,00,000", contractor: "Hindustan Builders", status: "In Progress" }
  ];

  const equipDonations = [
    { item: "Monocular Microscopes (x12)", donor: "Infosys STEM Fund", date: "Jul 02, 2026", value: "₹1,80,000", loc: "Biology Lab" },
    { item: "Interactive Projectors & Smartboards", donor: "TechMahindra Foundation", date: "Jun 28, 2026", value: "₹4,00,000", loc: "Smart Classrooms 6-10" },
    { item: "RO Water Treatment Plant", donor: "Tata Trust", date: "Jun 15, 2026", value: "₹1,10,000", loc: "Central Playground Yard" },
    { item: "Science Practical Lab Glassware kit", donor: "ICICI Foundation", date: "Jul 04, 2026", value: "₹50,000", loc: "Chemistry Lab" }
  ];

  const photos = [
    { title: "Smartboard Calibration", project: "Vikas Smart Labs", status: "After refurbish", date: "Jul 05, 2026", caption: "Interactive display mounted successfully in Classroom 8-A." },
    { title: "RO Treatment Hub Setup", project: "Clean Water Initiative", status: "Completed work", date: "Jun 26, 2026", caption: "High-capacity filtration systems operational near school assembly block." },
    { title: "Wall Murals & Refurbishment", project: "Primary Class Refurbishment", status: "Work in progress", date: "Jul 03, 2026", caption: "Fresh coats of child-friendly colors applied in Kindergarten classrooms." }
  ];

  const impactAssessments = [
    { project: "Clean Drinking Water Hub", metricMatched: "Reduction in gastro-intestinal health leaves", impact: "24% decrease in water-borne sickness leaves", targetGroup: "All Students", date: "Jul 2026" },
    { project: "Vikas Smart Labs Phase I", metricMatched: "Smartboard digital content utilization", impact: "36% increase in interactive lecture hours", targetGroup: "Grades 6-10", date: "Jul 2026" },
    { project: "Primary Class Refurbishment", metricMatched: "Student attendance and visual interest", impact: "12% increase in early-grades attendance rate", targetGroup: "Primary Grades", date: "Jul 2026" }
  ];

  const statusColor: Record<string, string> = {
    "In Progress": "text-blue-600 bg-blue-50",
    Completed: "text-emerald-600 bg-emerald-50",
    Approved: "text-indigo-600 bg-indigo-50",
    "Platinum Partner": "text-violet-600 bg-violet-50",
    "Key Contributor": "text-blue-600 bg-blue-50",
    "Active Sponsor": "text-emerald-600 bg-emerald-50",
    "Approved Sponsor": "text-slate-600 bg-slate-50",
    Ongoing: "text-indigo-600 bg-indigo-50",
    Scheduled: "text-amber-600 bg-amber-50",
    "Ready for Handover": "text-amber-600 bg-amber-50",
    Operational: "text-emerald-600 bg-emerald-50",
    "Work in progress": "text-amber-600 bg-amber-50",
    "After refurbish": "text-emerald-600 bg-emerald-50",
    "Completed work": "text-emerald-600 bg-emerald-50",
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Corporate Social Responsibility (CSR) Command</h1>
          <p className="text-slate-500 text-xs mt-1">Register corporate sponsors, track project budgets, monitor infrastructure handovers, and generate social impact reports.</p>
        </div>
        <div className="flex gap-2">
          {hasPermission(selectedRole, "csr", "export") && (
            <button onClick={() => alert("Consolidated CSR Audit Packet downloaded")} className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg cursor-pointer">
              Audit Packet
            </button>
          )}
          {hasPermission(selectedRole, "csr", "export") && (
            <button onClick={() => alert("Annual CSR Social Impact Assessment report generated")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shrink-0">
              Generate Impact Report
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-blue-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats Deck */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {csrStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
            <div className={`${stat.bg} p-2.5 rounded-lg`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div>
              <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
              <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab: Overview */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Corporate Donations & Projects</h3>
            <div className="space-y-3">
              {projects.slice(0, 3).map((p, idx) => (
                <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <strong>{p.name}</strong> <span className="text-slate-400">· {p.sponsor}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Budget Allocation: <span className="font-bold text-slate-800">{p.budget}</span> · Timeline: {p.timeline}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[p.status]}`}>{p.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Progress Forecasts</h3>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl space-y-1.5">
                <span className="text-[9px] font-bold uppercase bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">Timeline Prediction</span>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold">Primary Class refurbishment is on track for 98% milestone completion by August 30. No resource delays forecasted.</p>
              </div>
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl space-y-1.5">
                <span className="text-[9px] font-bold uppercase bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">Handover efficiency</span>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold">Vikas Smart Labs Phase I smartboards setup is finished. School safety committee handover scheduled next week.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Project Registration */}
      {activeTab === "registry" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">CSR Projects Registry</h3>
            {hasPermission(selectedRole, "csr", "create") && <button onClick={() => alert("Register project form opened")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ Register Project</button>}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Project Name</th>
                  <th className="px-3 py-2.5 font-semibold">Sponsor</th>
                  <th className="px-3 py-2.5 font-semibold">Total Budget</th>
                  <th className="px-3 py-2.5 font-semibold">Timeline</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {projects.map((p, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{p.name}</td>
                    <td className="px-3 py-2.5 text-slate-500">{p.sponsor}</td>
                    <td className="px-3 py-2.5 text-slate-600 font-semibold">{p.budget}</td>
                    <td className="px-3 py-2.5 text-slate-650">{p.timeline}</td>
                    <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[p.status]}`}>{p.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Sponsor Directory */}
      {activeTab === "sponsors" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Sponsor Directory & Partnerships</h3>
            <button onClick={() => alert("Add sponsor form opened")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ Add Sponsor</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Sponsoring Corporate</th>
                  <th className="px-3 py-2.5 font-semibold">Contact Person</th>
                  <th className="px-3 py-2.5 font-semibold">Email</th>
                  <th className="px-3 py-2.5 font-semibold">Tax ID / PAN</th>
                  <th className="px-3 py-2.5 font-semibold">Partner Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sponsors.map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{s.company}</td>
                    <td className="px-3 py-2.5 text-slate-500">{s.contact}</td>
                    <td className="px-3 py-2.5 text-slate-600">{s.email}</td>
                    <td className="px-3 py-2.5 font-mono text-slate-600">{s.taxId}</td>
                    <td className="px-3 py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[s.status]}`}>{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Budget Tracking */}
      {activeTab === "budgets" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Project Budget Utilization</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Project Name</th>
                  <th className="px-3 py-2.5 font-semibold">Allocated Budget</th>
                  <th className="px-3 py-2.5 font-semibold">Funds Received</th>
                  <th className="px-3 py-2.5 font-semibold">Spent to Date</th>
                  <th className="px-3 py-2.5 font-semibold">Remaining Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {budgets.map((b, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{b.project}</td>
                    <td className="px-3 py-2.5 text-slate-600">{b.allocated}</td>
                    <td className="px-3 py-2.5 text-emerald-700 font-bold">{b.received}</td>
                    <td className="px-3 py-2.5 text-rose-700 font-bold">{b.spent}</td>
                    <td className="px-3 py-2.5 font-semibold text-slate-800">{b.balance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Project Activities */}
      {activeTab === "activities" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">CSR Activity Tracker</h3>
            <button onClick={() => alert("Create activity form opened")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ New Activity</button>
          </div>
          <div className="space-y-3">
            {activities.map((a, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>{a.task}</strong>
                  <p className="text-[10px] text-slate-400 mt-0.5">Project: {a.project} · Lead: {a.lead} · Date: {a.date}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[a.status]}`}>{a.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Infrastructure Donations */}
      {activeTab === "infra" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Infrastructure Donated Manifest</h3>
          <div className="space-y-3">
            {infraDonations.map((i, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>{i.facility}</strong>
                  <p className="text-[10px] text-slate-400 mt-0.5">Program: {i.project} · contractor: {i.contractor}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-800">{i.cost}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor[i.status]}`}>{i.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Equipment Donations */}
      {activeTab === "equipment" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Equipment Donation Registry</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Equipment / Asset</th>
                  <th className="px-3 py-2.5 font-semibold">Donor Agency</th>
                  <th className="px-3 py-2.5 font-semibold">Received Date</th>
                  <th className="px-3 py-2.5 font-semibold">Asset Value</th>
                  <th className="px-3 py-2.5 font-semibold">Location Installed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {equipDonations.map((e, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{e.item}</td>
                    <td className="px-3 py-2.5 text-slate-500">{e.donor}</td>
                    <td className="px-3 py-2.5 text-slate-600">{e.date}</td>
                    <td className="px-3 py-2.5 text-emerald-700 font-bold">{e.value}</td>
                    <td className="px-3 py-2.5 text-slate-650">{e.loc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Progress & Photos */}
      {activeTab === "progress" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Photo Documentation & Logs</h3>
            <button onClick={() => alert("Upload photo documentation opened")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">+ Upload Photo</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {photos.map((p, idx) => (
              <div key={idx} className="p-4 border border-slate-200 rounded-xl space-y-2.5 bg-slate-50/50">
                <span className={`px-2 py-0.5 text-[9px] font-bold ${statusColor[p.status]} border rounded-full uppercase`}>{p.status}</span>
                <h4 className="font-bold text-slate-800 text-sm mt-1">{p.title}</h4>
                <p className="text-xs text-slate-550 leading-relaxed">{p.caption}</p>
                <div className="text-[10px] text-slate-400">Date: {p.date} · Project: {p.project}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: CSR Reports & Impact */}
      {activeTab === "reports" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Project Social Impact Assessment</h3>
            <div className="divide-y divide-slate-100">
              {impactAssessments.map((i, idx) => (
                <div key={idx} className="py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                  <div>
                    <strong>{i.project}</strong> · <span className="text-slate-500">{i.metricMatched}</span>
                    <p className="text-[11px] text-emerald-650 font-bold mt-0.5">{i.impact}</p>
                  </div>
                  <span className="text-slate-400 font-medium shrink-0">Evaluated: {i.date} ({i.targetGroup})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AnnualReportsPage({ selectedRole }: { selectedRole?: string }) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "academics", label: "Academic & Exam Results" },
    { id: "teachers", label: "Teacher & Class Analytics" },
    { id: "attendance", label: "Attendance & Enrollment" },
    { id: "cocurricular", label: "Co-Curricular (Sports & Culture)" },
    { id: "finance", label: "Finance & Infrastructure" },
    { id: "schemes", label: "Government Schemes" },
    { id: "ai-exec", label: "AI Executive Report" }
  ];

  const reportStats = [
    { label: "Overall Pass Rate", value: "96.4%", sub: "+1.2% from last academic year", icon: GraduationCap, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Annual Attendance", value: "94.2%", sub: "98% teacher attendance index", icon: UserCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Total CSR/CSR Capital", value: "₹34.2 Lakhs", sub: "Infrastructure & equipment donations", icon: DollarSign, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "AI School Rating", value: "A+ (94/100)", sub: "Ranked top 5% in district", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const boardExams = [
    { grade: "Grade 10 (CBSE)", candidates: 120, passed: 118, topScore: "98.4%", average: "82.1%", status: "Published" },
    { grade: "Grade 12 (Science)", candidates: 85, passed: 84, topScore: "97.6%", average: "84.5%", status: "Published" },
    { grade: "Grade 12 (Commerce)", candidates: 94, passed: 94, topScore: "96.8%", average: "81.2%", status: "Published" }
  ];

  const teacherAnalytics = [
    { name: "Mrs. Kavitha (Math)", avgScore: "94/100", classes: "Gr 8, 9, 10", researchPapers: 2, syllabusProgress: "100%" },
    { name: "Mr. Suresh (Science)", avgScore: "91/100", classes: "Gr 9, 10", researchPapers: 1, syllabusProgress: "100%" },
    { name: "Mrs. Deepa (English)", avgScore: "96/100", classes: "Gr 7, 8, 9", researchPapers: 0, syllabusProgress: "100%" },
    { name: "Mr. Prasad (Physical Ed.)", avgScore: "95/100", classes: "All Grades", researchPapers: 3, syllabusProgress: "100%" }
  ];

  const coCurricular = [
    { category: "Sports Achievements", metric: "State & District tournaments", count: "18 Gold, 12 Silver, 8 Bronze", remarks: "Cricket squad state champions" },
    { category: "Cultural Activities", metric: "State Choir & Theater shows", count: "3 First Prizes (Elocution/Choir)", remarks: "Monsoon Melodies: 75 participants" },
    { category: "Yoga Olympiad", metric: "District Yoga Showcase", count: "Gold Medal (Under-14 Category)", remarks: "Zara Sheikh state nominee" }
  ];

  const financeInfra = [
    { category: "Fee Collection", budgeted: "₹28.4 Lakhs", actual: "₹24.1 Lakhs", status: "84.9% Realized" },
    { category: "Capital Expenditure", budgeted: "₹8.7 Lakhs", actual: "₹8.2 Lakhs", status: "RO Filter & Solar Setup complete" },
    { category: "CSR Inflows", budgeted: "₹18.0 Lakhs", actual: "₹24.5 Lakhs", status: "Over-achieved target by 36%" }
  ];

  const schemeUtilization = [
    { scheme: "Pre-Matric Scholarship", allocation: "₹3,40,000", utilized: "96%", status: "Compliant" },
    { scheme: "PM POSHAN Meals", allocation: "68,400 meals cooked", utilized: "100%", status: "Nutritional Audited" },
    { scheme: "Free Textbook Distribution", allocation: "982 booksets", utilized: "100%", status: "Completed" },
    { scheme: "Free Uniform Distribution", allocation: "1,200 pairs", utilized: "92%", status: "Pending Stock replacement" }
  ];

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Annual School Performance Registry</h1>
          <p className="text-slate-500 text-xs mt-1">Generate CBSE-compliant annual reports, track audit reviews, and view AI-predicted administrative recommendations.</p>
        </div>
        {hasPermission(selectedRole, "reports", "export") && (
        <button onClick={() => alert("Comprehensive Annual School Performance PDF Booklet generated")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer shrink-0">
          Generate Annual Report PDF
        </button>
      )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-blue-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats Deck */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
            <div className={`${stat.bg} p-2.5 rounded-lg`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div>
              <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
              <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab: Overview */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">CBSE & State Board Annual Results</h3>
            <div className="space-y-3">
              {boardExams.map((exam, idx) => (
                <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <strong>{exam.grade}</strong> · Average: <span className="text-blue-600 font-bold">{exam.average}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Candidates: {exam.candidates} · Passed: {exam.passed} · Class Topper Score: {exam.topScore}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">{exam.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Annual School Executive Summary</h3>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl space-y-1.5">
                <span className="text-[9px] font-bold uppercase bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">CBSE Compliance</span>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold">School has successfully achieved 100% compliance with UDISE+ and student portal synchronization guidelines. Zero warning advisories.</p>
              </div>
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl space-y-1.5">
                <span className="text-[9px] font-bold uppercase bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">Academic growth</span>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold">Overall pass percentage grew by 1.2% YoY. AI modeling suggests targeting vision and dental screening reminders next term to further reduce health-related leaves.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Academic & Exam Results */}
      {activeTab === "academics" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Board Examinations Metrics</h3>
            <button onClick={() => alert("Board exam CSV export initialized")} className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">Export Board Stats</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Grade</th>
                  <th className="px-3 py-2.5 font-semibold">Total Candidates</th>
                  <th className="px-3 py-2.5 font-semibold">Passed Candidates</th>
                  <th className="px-3 py-2.5 font-semibold">Top Score</th>
                  <th className="px-3 py-2.5 font-semibold">Class Average</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {boardExams.map((e, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{e.grade}</td>
                    <td className="px-3 py-2.5 text-slate-600">{e.candidates} students</td>
                    <td className="px-3 py-2.5 text-slate-600">{e.passed} students</td>
                    <td className="px-3 py-2.5 text-emerald-700 font-bold">{e.topScore}</td>
                    <td className="px-3 py-2.5 font-bold text-blue-600">{e.average}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Teacher & Class Analytics */}
      {activeTab === "teachers" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Teacher Performance Audit</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Teacher (Subject)</th>
                  <th className="px-3 py-2.5 font-semibold">Feedback Score</th>
                  <th className="px-3 py-2.5 font-semibold">Classes Handled</th>
                  <th className="px-3 py-2.5 font-semibold">Research Publications</th>
                  <th className="px-3 py-2.5 font-semibold">Syllabus Completion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {teacherAnalytics.map((t, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{t.name}</td>
                    <td className="px-3 py-2.5 font-bold text-slate-700">{t.avgScore}</td>
                    <td className="px-3 py-2.5 text-slate-500">{t.classes}</td>
                    <td className="px-3 py-2.5 text-slate-600 font-semibold">{t.researchPapers} papers</td>
                    <td className="px-3 py-2.5 text-emerald-600 font-bold">{t.syllabusProgress}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Attendance & Enrollment */}
      {activeTab === "attendance" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Attendance Ratios (Annual Averages)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-slate-200 rounded-xl space-y-1 bg-slate-50/50">
              <span className="text-[10px] text-slate-400 uppercase">Student Attendance</span>
              <strong className="text-xl text-slate-800 block">94.2% (Target: 95%)</strong>
            </div>
            <div className="p-4 border border-slate-200 rounded-xl space-y-1 bg-slate-50/50">
              <span className="text-[10px] text-slate-400 uppercase">Teacher Attendance</span>
              <strong className="text-xl text-slate-800 block">98.1% (Target: 98%)</strong>
            </div>
            <div className="p-4 border border-slate-200 rounded-xl space-y-1 bg-slate-50/50">
              <span className="text-[10px] text-slate-400 uppercase">Highest Class Attendance</span>
              <strong className="text-xl text-emerald-600 block">97.8% (Grade 10-A)</strong>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Co-Curricular (Sports & Culture) */}
      {activeTab === "cocurricular" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Co-Curricular (Sports & Culture) Highlights</h3>
          <div className="space-y-3">
            {coCurricular.map((c, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong>{c.category}</strong> · <span className="text-slate-500">{c.metric}</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Performance Roster: {c.count}</p>
                </div>
                <span className="text-slate-600 font-bold italic">{c.remarks}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Finance & Infrastructure */}
      {activeTab === "finance" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Capital & Operational Financial Ratios</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Fiscal Area</th>
                  <th className="px-3 py-2.5 font-semibold">Budgeted Forecast</th>
                  <th className="px-3 py-2.5 font-semibold">Actual Capital Flow</th>
                  <th className="px-3 py-2.5 font-semibold">Audit Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {financeInfra.map((f, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{f.category}</td>
                    <td className="px-3 py-2.5 text-slate-600">{f.budgeted}</td>
                    <td className="px-3 py-2.5 text-slate-700 font-bold">{f.actual}</td>
                    <td className="px-3 py-2.5 text-blue-600 font-semibold">{f.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Government Schemes */}
      {activeTab === "schemes" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Government Scheme Utilization Dashboard</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-left">
                  <th className="px-3 py-2.5 font-semibold">Scheme</th>
                  <th className="px-3 py-2.5 font-semibold">Allocation</th>
                  <th className="px-3 py-2.5 font-semibold">Utilization Ratio</th>
                  <th className="px-3 py-2.5 font-semibold">Audit Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {schemeUtilization.map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-medium text-slate-800">{s.scheme}</td>
                    <td className="px-3 py-2.5 text-slate-500">{s.allocation}</td>
                    <td className="px-3 py-2.5 font-bold text-slate-700">{s.utilized}</td>
                    <td className="px-3 py-2.5"><span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: AI Executive Report */}
      {activeTab === "ai-exec" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI School Development Plan (SDP) Advice</h3>
            <div className="space-y-4 text-xs font-semibold">
              {[
                { name: "CBSE Syllabus Completion Index", utilized: 100, budget: "Target achieved" },
                { name: "Student Health Passports Seeding", utilized: 94, budget: "Vision testing campaigns pending" },
                { name: "CSR Infrastructure realization", utilized: 98, budget: "Restroom refurbishments in progress" },
                { name: "DBT Aadhaar Seeding compliance", utilized: 96, budget: "2 student PAN records pending" },
              ].map((s, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-800">{s.name} · <span className="text-slate-400 font-medium">{s.budget}</span></span>
                    <span className="text-blue-600 font-bold">${s.utilized}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-1.5 rounded-full" style={{ width: `${s.utilized}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI School Strategy Recommendations</h3>
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl space-y-2 mt-3">
                <span className="text-[10px] font-bold text-indigo-700 uppercase bg-indigo-100 px-2 py-0.5 rounded">AI Executive recommendation</span>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold font-medium">To achieve the Grade A+ rating in next year's state evaluation, prioritize classroom digitizations using Infosys STEM/Tata Trust donation cycles, and mandate primary playground audits by August 15.</p>
              </div>
            </div>
            <button onClick={() => alert("Consolidated UDISE+ compliance package exported successfully")} className="w-full py-2.5 bg-blue-600 text-white rounded-xl font-bold text-xs hover:bg-blue-700 cursor-pointer text-center">
              Generate & Submit UDISE+ Compliance Pack
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FinancePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: "Poppins, sans-serif" }}>Finance</h1>
          <p className="text-sm text-[#64748B] mt-0.5">Fee collection, payroll, and expense tracking</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-sm bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Download size={14} /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Fees Billed", value: "â‚¹28.4L", sub: "this academic year", icon: DollarSign, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Collected", value: "â‚¹24.1L", sub: "84.9% collection rate", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Pending", value: "â‚¹4.3L", sub: "247 students", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Monthly Expenses", value: "â‚¹8.7L", sub: "Jul 2026", icon: Activity, color: "text-violet-600", bg: "bg-violet-50" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-4 border border-[#E2E8F0]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-[#64748B]">{s.label}</p>
                <p className="text-2xl font-bold text-[#0F172A] mt-1" style={{ fontFamily: "Poppins, sans-serif" }}>{s.value}</p>
                <p className="text-xs text-[#64748B] mt-0.5">{s.sub}</p>
              </div>
              <div className={`${s.bg} p-2 rounded-lg`}><s.icon size={18} className={s.color} /></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <h3 className="font-semibold text-[#0F172A] mb-4">Monthly Fee Collection</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={feeCollection} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `â‚¹${(v / 100000).toFixed(0)}L`} />
              <Tooltip formatter={(v: number) => `â‚¹${(v / 100000).toFixed(2)}L`} contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
              <Bar dataKey="collected" fill="#2563EB" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" fill="#DBEAFE" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <h3 className="font-semibold text-[#0F172A] mb-4">Pending Payments</h3>
          <div className="space-y-3">
            {[
              { grade: "Grade 10", pending: 18, amount: "â‚¹54,000", color: "bg-red-400" },
              { grade: "Grade 9", pending: 24, amount: "â‚¹72,000", color: "bg-amber-400" },
              { grade: "Grade 8", pending: 31, amount: "â‚¹93,000", color: "bg-orange-400" },
              { grade: "Grade 7", pending: 41, amount: "â‚¹1.2L", color: "bg-yellow-400" },
              { grade: "Grade 6", pending: 38, amount: "â‚¹1.1L", color: "bg-blue-400" },
              { grade: "Grade 1-5", pending: 95, amount: "â‚¹2.0L", color: "bg-violet-400" },
            ].map((row) => (
              <div key={row.grade} className="flex items-center gap-3">
                <span className="text-sm text-[#374151] w-20">{row.grade}</span>
                <div className="flex-1 bg-[#F1F5F9] rounded-full h-2">
                  <div className={`${row.color} h-2 rounded-full`} style={{ width: `${(row.pending / 95) * 100}%` }} />
                </div>
                <span className="text-xs font-mono text-[#64748B] w-8 text-right">{row.pending}</span>
                <span className="text-xs font-medium text-[#374151] w-14 text-right">{row.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AIAnalyticsPage() {
  const [selectedYear, setSelectedYear] = useState("2025-2026");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedSection, setSelectedSection] = useState("All");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [chatQuery, setChatQuery] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ sender: "user" | "ai"; text: string; time: string }>>([
    { sender: "ai", text: "Hello Principal Sharma. I am your AI Decision Support Assistant. How can I help you optimize school operations today?", time: "10:30 AM" }
  ]);
  const [explainingStudent, setExplainingStudent] = useState<string | null>(null);
  const [interventions, setInterventions] = useState([
    { id: 1, name: "Kiran Reddy", grade: "7-B", risk: "High", action: "Academic Counselling", assignedTo: "Counsellor Varma", status: "In Progress" },
    { id: 2, name: "Aditya Kumar", grade: "10-A", risk: "High", action: "Maths Remedial", assignedTo: "Mrs. Kavitha", status: "Scheduled" },
    { id: 3, name: "Rohan Das", grade: "8-C", risk: "Medium", action: "Parent meeting", assignedTo: "Mr. Suresh", status: "Completed" }
  ]);

  const schoolHealthIndicators = [
    { label: "Academic Performance", value: 92, color: "bg-blue-600" },
    { label: "Attendance Status", value: 93, color: "bg-emerald-500" },
    { label: "Teacher Performance", value: 89, color: "bg-amber-500" },
    { label: "Infrastructure Quality", value: 95, color: "bg-indigo-500" },
    { label: "Student Wellbeing", value: 90, color: "bg-violet-500" },
    { label: "Scheme Compliance", value: 97, color: "bg-teal-500" }
  ];

  const smartAlerts = [
    { type: "critical", msg: "Grade 10-A Mathematics expected pass rate dropped below threshold (currently 74%).", time: "10m ago" },
    { type: "warning", msg: "8 students flagged at critical dropout risk due to absenteeism > 25%.", time: "1h ago" },
    { type: "info", msg: "Water treatment filter replacement scheduled tomorrow via AI Predictive maintenance.", time: "3h ago" },
    { type: "success", msg: "Mid-day meal scheme reporting successfully validated by State Department standards.", time: "5h ago" }
  ];

  const accuracyData = [
    { metric: "Attendance Forecast", score: 97, change: "â–² 0.8% accuracy growth" },
    { metric: "Pass Rate Prediction", score: 94, change: "â–² 1.2% accuracy growth" },
    { metric: "Dropout Risk Flagging", score: 92, change: "â–¼ 0.3% error margin" },
    { metric: "Behaviour Prediction", score: 90, change: "â–² 2.1% accuracy growth" }
  ];

  const recommendations = [
    { id: 1, priority: "Critical", recommendation: "Conduct emergency counseling for 8 students flagged at critical dropout risk.", action: "Assign Counsellor", status: "Pending" },
    { id: 2, priority: "High", recommendation: "Deploy Extra Grade 10 Mathematics coaching modules for low performers.", action: "Schedule Coaching", status: "Scheduled" },
    { id: 3, priority: "Medium", recommendation: "Notify parents of 14 students with attendance below 75% for custom reviews.", action: "Notify Parents", status: "Pending" },
    { id: 4, priority: "Low", recommendation: "Review and update digital board lesson plan usage trends.", action: "Review Usage", status: "Reviewed" }
  ];

  const studentsDetails = [
    { 
      name: "Kiran Reddy", 
      grade: "7-B", 
      riskScore: 88, 
      attendance: "58%", 
      academicAvg: "38%", 
      feeStatus: "Defaulter", 
      behaviourScore: "Needs Review", 
      healthAlert: "None", 
      parentMeeting: "Not Attended", 
      action: "Assign Counsellor", 
      counsellor: "Counsellor Varma",
      reasons: ["Attendance below 60%", "Mathematics marks below 40%", "Missed 12 homework submissions", "Parent meeting not attended"]
    },
    { 
      name: "Aditya Kumar", 
      grade: "10-A", 
      riskScore: 82, 
      attendance: "68%", 
      academicAvg: "42%", 
      feeStatus: "Paid", 
      behaviourScore: "Good", 
      healthAlert: "Asthma risk", 
      parentMeeting: "Attended", 
      action: "Maths Remedial", 
      counsellor: "Mrs. Kavitha",
      reasons: ["Mathematics scores declining by 15%", "Average homework submissions below 50%"]
    },
    { 
      name: "Rohan Das", 
      grade: "8-C", 
      riskScore: 76, 
      attendance: "72%", 
      academicAvg: "51%", 
      feeStatus: "Pending", 
      behaviourScore: "Excellent", 
      healthAlert: "None", 
      parentMeeting: "Not Scheduled", 
      action: "Parent Meeting", 
      counsellor: "Mr. Suresh",
      reasons: ["Missed fee deadline twice", "Attendance dipping past threshold"]
    },
    { 
      name: "Fatima Sheikh", 
      grade: "9-B", 
      riskScore: 71, 
      attendance: "74%", 
      academicAvg: "49%", 
      feeStatus: "Paid", 
      behaviourScore: "Needs Review", 
      healthAlert: "None", 
      parentMeeting: "Attended", 
      action: "Counselling Session", 
      counsellor: "Counsellor Varma",
      reasons: ["Class participation drop", "Low engagement score in digital content"]
    }
  ];

  const riskDistribution = [
    { name: "Critical Risk", value: 8, color: "#EF4444" },
    { name: "High Risk", value: 12, color: "#F97316" },
    { name: "Medium Risk", value: 14, color: "#F59E0B" },
    { name: "Recovered", value: 18, color: "#10B981" },
    { name: "Resolved Cases", value: 7, color: "#3B82F6" }
  ];

  const handleAskAI = (q: string) => {
    if (!q.trim()) return;
    const userMsg = { sender: "user" as const, text: q, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    let replyText = "Based on current operational models, no direct query mapping was found. Reviewing parameters...";
    
    if (q.toLowerCase().includes("fail") || q.toLowerCase().includes("risk")) {
      replyText = "AI Models identify 4 students at immediate risk of low board performance: Kiran Reddy (88%), Aditya Kumar (82%), Rohan Das (76%), and Fatima Sheikh (71%). Counseling tasks are recommended.";
    } else if (q.toLowerCase().includes("attendance")) {
      replyText = "Current attendance parameters: Average Student Attendance stands at 93.2%. Kiran Reddy is the lowest at 58% attendance.";
    } else if (q.toLowerCase().includes("teacher")) {
      replyText = "Mrs. Kavitha (Mathematics) shows the highest teaching workload parameters this month. Additional assistance suggested.";
    } else if (q.toLowerCase().includes("fee")) {
      replyText = "Kiran Reddy (Grade 7-B) and Rohan Das (Grade 8-C) currently have pending fee defaults with poor academic standing.";
    }

    const aiMsg = { sender: "ai" as const, text: replyText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setChatHistory(prev => [...prev, userMsg, aiMsg]);
    setChatQuery("");
  };

  const updateInterventionStatus = (id: number, nextStatus: string) => {
    setInterventions(prev => prev.map(item => item.id === id ? { ...item, status: nextStatus } : item));
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Page Title & Filter Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI Decision Support Center</h1>
          <p className="text-xs text-slate-500 mt-0.5">Comprehensive forecasting model backed by Azure OpenAI</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50/70 border border-blue-100 rounded-full px-3 py-1.5 shrink-0">
          <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          <span className="text-[11px] font-semibold text-blue-800">Azure OpenAI GPT-4o Active</span>
        </div>
      </div>

      {/* Control Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        <div>
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Academic Year</label>
          <select className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white text-slate-800 outline-none" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
            <option value="2025-2026">2025-2026</option>
            <option value="2024-2025">2024-2025</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Term</label>
          <select className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white text-slate-800 outline-none">
            <option>Term 1</option>
            <option>Term 2</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Class</label>
          <select className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white text-slate-800 outline-none" value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
            <option value="All">All Grades</option>
            <option value="7">Grade 7</option>
            <option value="8">Grade 8</option>
            <option value="9">Grade 9</option>
            <option value="10">Grade 10</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Section</label>
          <select className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white text-slate-800 outline-none" value={selectedSection} onChange={(e) => setSelectedSection(e.target.value)}>
            <option value="All">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Subject</label>
          <select className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white text-slate-800 outline-none" value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
            <option value="All">All Subjects</option>
            <option value="Mathematics">Maths</option>
            <option value="Science">Science</option>
            <option value="English">English</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Teacher</label>
          <select className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white text-slate-800 outline-none">
            <option>All Teachers</option>
            <option>Mrs. Kavitha</option>
            <option>Mr. Suresh</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Gender</label>
          <select className="w-full text-xs border border-slate-200 rounded-lg p-2 bg-white text-slate-800 outline-none">
            <option>All Students</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Model Info</label>
          <div className="text-[11px] font-semibold text-slate-700 bg-slate-100 p-2 rounded-lg text-center truncate">
            GPT-4o (2h ago)
          </div>
        </div>
      </div>

      {/* Top Section: Today's AI Summary Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white rounded-xl p-5 border border-indigo-950 shadow-md">
        <div className="flex items-center gap-2 mb-3">
          <Brain size={18} className="text-blue-300" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-blue-100">Today's Operational Summary (AI-Generated)</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-2">
          <div className="bg-white/10 p-3 rounded-lg border border-white/10 backdrop-blur-sm">
            <span className="text-[10px] text-blue-200 uppercase font-semibold">Attendance Growth</span>
            <div className="text-base font-bold mt-1">â–² 2.4% vs Yesterday</div>
            <p className="text-[10px] text-blue-100 mt-1">Student presence reached 94.7% today.</p>
          </div>
          <div className="bg-white/10 p-3 rounded-lg border border-white/10 backdrop-blur-sm">
            <span className="text-[10px] text-blue-200 uppercase font-semibold">Academic Interventions</span>
            <div className="text-base font-bold mt-1">8 Students Flagged</div>
            <p className="text-[10px] text-blue-100 mt-1">Maths & attendance require attention.</p>
          </div>
          <div className="bg-white/10 p-3 rounded-lg border border-white/10 backdrop-blur-sm">
            <span className="text-[10px] text-blue-200 uppercase font-semibold">Grade 10 Maths</span>
            <div className="text-base font-bold mt-1">â–¼ 6% Declining Trend</div>
            <p className="text-[10px] text-blue-100 mt-1">Class averages have dropped over 3 weeks.</p>
          </div>
          <div className="bg-white/10 p-3 rounded-lg border border-white/10 backdrop-blur-sm">
            <span className="text-[10px] text-blue-200 uppercase font-semibold">Science Department</span>
            <div className="text-base font-bold mt-1">â–² 4.2% Above Target</div>
            <p className="text-[10px] text-blue-100 mt-1">Classroom engagement metrics are optimal.</p>
          </div>
          <div className="bg-white/10 p-3 rounded-lg border border-white/10 backdrop-blur-sm">
            <span className="text-[10px] text-blue-200 uppercase font-semibold">Infrastructure Alerts</span>
            <div className="text-base font-bold mt-1">0 Critical Issues</div>
            <p className="text-[10px] text-blue-100 mt-1">Facilities are running under green flags.</p>
          </div>
        </div>
      </div>

      {/* Row 1: Health Score and KPI Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* School Health Score */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800">AI School Health Score</h3>
              <span className="text-xs font-semibold px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100">National Percentile: 94th</span>
            </div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-4xl font-extrabold text-blue-600">91</span>
              <span className="text-lg font-bold text-slate-400">/100</span>
              <span className="text-xs text-emerald-600 font-semibold ml-2">â–² 2.5% vs last term</span>
            </div>
            <div className="space-y-2">
              {schoolHealthIndicators.map((ind) => (
                <div key={ind.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600 font-medium">{ind.label}</span>
                    <span className="text-slate-900 font-bold">{ind.value}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className={`${ind.color} h-1.5 rounded-full`} style={{ width: `${ind.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>District Rank: <strong className="text-slate-700">12</strong></span>
            <span>State Rank: <strong className="text-slate-700">87</strong></span>
            <span>Rating: <strong className="text-blue-600">A+</strong></span>
          </div>
        </div>

        {/* KPI Grid Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs text-slate-400 font-medium">Dropout Risk Students</span>
                <div className="text-3xl font-extrabold text-slate-900 mt-1">34</div>
                <div className="text-xs text-emerald-600 font-medium mt-1">â–¼ 8% from last month</div>
              </div>
              <div className="p-2.5 bg-red-50 text-red-500 rounded-xl">
                <AlertCircle size={18} />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-xs font-bold text-red-600">8</div>
                <div className="text-[10px] text-slate-400">Critical</div>
              </div>
              <div>
                <div className="text-xs font-bold text-orange-500">12</div>
                <div className="text-[10px] text-slate-400">High</div>
              </div>
              <div>
                <div className="text-xs font-bold text-amber-500">14</div>
                <div className="text-[10px] text-slate-400">Medium</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs text-slate-400 font-medium">Predicted Board Pass %</span>
                <div className="text-3xl font-extrabold text-slate-900 mt-1">91.4%</div>
                <div className="text-xs text-blue-600 font-medium mt-1">Confidence: 96%</div>
              </div>
              <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                <TrendingUp size={18} />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-center">
              <div>
                <div className="text-xs font-bold text-slate-700">Class 10 A</div>
                <div className="text-[10px] text-slate-400">94.2% predicted</div>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-700">Class 10 B</div>
                <div className="text-[10px] text-slate-400">88.6% predicted</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs text-slate-400 font-medium">Attendance Forecast (Aug)</span>
                <div className="text-3xl font-extrabold text-slate-900 mt-1">93.2%</div>
                <div className="text-xs text-emerald-600 font-medium mt-1">â–² 2.1% improvement</div>
              </div>
              <div className="p-2.5 bg-blue-50 text-blue-500 rounded-xl">
                <Activity size={18} />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Historical Avg: 91.1%</span>
              <span className="font-semibold text-emerald-600">On Target</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs text-slate-400 font-medium">Recovered/Resolved Students</span>
                <div className="text-3xl font-extrabold text-slate-900 mt-1">25</div>
                <div className="text-xs text-blue-600 font-medium mt-1">18 Recovered Â· 7 Resolved</div>
              </div>
              <div className="p-2.5 bg-indigo-50 text-indigo-500 rounded-xl">
                <UserCheck size={18} />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Total Intervention Success: 92%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800">Predictive Student Trends</h3>
              <p className="text-xs text-slate-400">Class Board Pass Prediction vs Student Attendance Forecasts</p>
            </div>
            <div className="flex gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full bg-[#2563EB]" />Grade 10 Board</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full bg-[#10B981]" />Grade 8 Board</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={performanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="subject" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
              <Line type="monotone" dataKey="grade10" stroke="#2563EB" strokeWidth={2.5} dot={{ fill: "#2563EB", r: 4 }} />
              <Line type="monotone" dataKey="grade8" stroke="#10B981" strokeWidth={2} strokeDasharray="3 3" dot={{ fill: "#10B981", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Dropout Risk Distribution Pie Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800">Risk Level Distribution</h3>
            <p className="text-xs text-slate-400 mb-3">AI operational classification of 59 cases</p>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={riskDistribution} cx="50%" cy="50%" innerRadius={42} outerRadius={62} paddingAngle={3} dataKey="value">
                  {riskDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => `${v} students`} contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100">
            {riskDistribution.map((r) => (
              <div key={r.name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: r.color }} />
                <span className="text-[10px] text-slate-600 font-medium truncate">{r.name} ({r.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Enhanced Student Risk Details & Explainable AI */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Risk Cards (Left/Center Column) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800">High-Risk Student Identification</h3>
              <p className="text-xs text-slate-400">Complete AI profiling and explainable parameters</p>
            </div>
            <span className="text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded-md border border-slate-200">Real-time update</span>
          </div>

          <div className="space-y-4">
            {studentsDetails.map((student) => (
              <div key={student.name} className="border border-slate-200 rounded-xl p-4 bg-slate-55/30 transition-shadow hover:shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center font-bold text-red-600 text-sm">
                      {student.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800">{student.name}</span>
                        <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-500 font-semibold">Grade {student.grade}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Assigned Support: <strong className="text-slate-700">{student.counsellor}</strong></p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs md:text-right">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Attendance</div>
                      <div className={`font-bold ${parseInt(student.attendance) < 70 ? "text-red-500" : "text-slate-800"}`}>{student.attendance}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Academic Avg</div>
                      <div className={`font-bold ${parseInt(student.academicAvg) < 50 ? "text-red-500" : "text-slate-800"}`}>{student.academicAvg}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Fee Status</div>
                      <div className={`font-semibold ${student.feeStatus === "Defaulter" ? "text-red-500" : "text-slate-600"}`}>{student.feeStatus}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Parent Meeting</div>
                      <div className="text-slate-600 font-medium">{student.parentMeeting}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">AI Risk Score</div>
                      <div className="text-sm font-extrabold text-red-600">{student.riskScore}%</div>
                    </div>
                  </div>
                </div>

                {/* Explanations & Action Triggers */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setExplainingStudent(explainingStudent === student.name ? null : student.name)}
                      className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Brain size={12} />
                      {explainingStudent === student.name ? "Hide AI Reasoning" : "Explain AI Prediction"}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => {
                        const exists = interventions.find(i => i.name === student.name);
                        if (!exists) {
                          setInterventions(prev => [...prev, {
                            id: Date.now(),
                            name: student.name,
                            grade: student.grade,
                            risk: "High",
                            action: student.action,
                            assignedTo: student.counsellor,
                            status: "In Progress"
                          }]);
                        }
                      }}
                      className="px-2.5 py-1 text-[11px] font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                    >
                      {student.action}
                    </button>
                    <button 
                      onClick={() => alert(`Parent notification text dispatched to ${student.name}'s registered mobile`)}
                      className="px-2.5 py-1 text-[11px] font-semibold bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      Notify Parent
                    </button>
                  </div>
                </div>

                {/* Dynamic Explain AI reasoning dropdown */}
                {explainingStudent === student.name && (
                  <div className="mt-3 p-3 bg-blue-50/50 border border-blue-100 rounded-lg text-xs space-y-2">
                    <div className="font-bold text-blue-900 flex items-center gap-1.5">
                      <Brain size={13} />
                      Explainable AI Decision Logic Summary
                    </div>
                    <ul className="list-disc list-inside text-slate-700 space-y-1">
                      {student.reasons.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                    <p className="text-[10px] text-blue-500 font-semibold italic mt-1">Model certainty confidence rating: 94.2%</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations Panel */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800">Actionable Recommendations</h3>
            <p className="text-xs text-slate-400 mb-4">Urgent interventions prescribed by predictive modeling</p>

            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div key={rec.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      rec.priority === "Critical" ? "bg-red-100 text-red-700" :
                      rec.priority === "High" ? "bg-orange-100 text-orange-700" :
                      rec.priority === "Medium" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-700"
                    }`}>
                      {rec.priority}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">{rec.status}</span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium leading-relaxed">{rec.recommendation}</p>
                  <button 
                    onClick={() => alert(`Operational workflow created: ${rec.action}`)}
                    className="w-full text-center py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    {rec.action}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: AI Chat Assistant (Upgraded) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 flex items-center gap-1.5">
                <Brain size={16} className="text-blue-600" />
                Advanced Natural Language Query Assistant
              </h3>
              <div className="flex gap-2">
                <button onClick={() => setChatHistory([{ sender: "ai", text: "Chat history cleared. How can I help you today?", time: "" }])} className="text-xs text-slate-400 hover:text-slate-600 font-medium">Clear History</button>
                <span className="text-xs text-slate-300">|</span>
                <button onClick={() => alert("Chat history log exported to PDF")} className="text-xs text-blue-600 hover:text-blue-800 font-semibold">Export Transcript</button>
              </div>
            </div>

            {/* Chat Body Container */}
            <div className="h-44 overflow-y-auto border border-slate-100 rounded-xl p-3 bg-slate-50/50 space-y-3 text-xs mb-3">
              {chatHistory.map((chat, idx) => (
                <div key={idx} className={`flex ${chat.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-2xl p-3 ${chat.sender === "user" ? "bg-blue-600 text-white rounded-tr-none" : "bg-white border border-slate-200 text-slate-800 rounded-tl-none"}`}>
                    <p className="leading-relaxed">{chat.text}</p>
                    <span className="text-[9px] block text-right mt-1 opacity-70">{chat.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            {/* Input Bar */}
            <div className="flex gap-2">
              <input
                className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#2563EB] text-[#374151] placeholder:text-[#94A3B8]"
                placeholder="Ask AI â€” e.g. Which students are likely to fail? Show attendance below 75%..."
                value={chatQuery}
                onChange={(e) => setChatQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAskAI(chatQuery)}
              />
              <button 
                onClick={() => handleAskAI(chatQuery)}
                className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Send
              </button>
            </div>

            {/* Suggested Chips */}
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                "Which students are likely to fail?",
                "Show attendance below 75%",
                "Compare Grade 10 with last year",
                "Show fee defaulters with poor attendance"
              ].map((q) => (
                <button 
                  key={q} 
                  onClick={() => setChatQuery(q)}
                  className="text-[10px] px-2.5 py-1 rounded-full border border-blue-100 text-blue-800 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Prediction Accuracy Panel */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800">Operational Prediction Accuracy</h3>
            <p className="text-xs text-slate-400 mb-4">Historical validations vs actual model resolutions</p>

            <div className="space-y-3.5">
              {accuracyData.map((acc) => (
                <div key={acc.metric} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600 font-medium">{acc.metric}</span>
                    <span className="text-slate-800 font-extrabold">{acc.score}% Accuracy</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${acc.score}%` }} />
                  </div>
                  <div className="text-[9px] text-slate-400 font-semibold">{acc.change}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 5: Intervention Tracker & Smart Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Intervention Tracker */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800">Student Intervention Tracker</h3>
              <p className="text-xs text-slate-400">Track and update resolution workflows triggered by AI</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                  <th className="py-2.5">Student</th>
                  <th className="py-2.5">Risk Level</th>
                  <th className="py-2.5">Assigned Action</th>
                  <th className="py-2.5">Assigned To</th>
                  <th className="py-2.5">Status</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-700">
                {interventions.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 font-semibold text-slate-800">{item.name} <span className="text-[10px] text-slate-400 font-medium">({item.grade})</span></td>
                    <td className="py-3">
                      <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        item.risk === "High" ? "bg-red-55 text-red-600" : "bg-amber-50 text-amber-600"
                      }`}>{item.risk}</span>
                    </td>
                    <td className="py-3">{item.action}</td>
                    <td className="py-3 font-medium">{item.assignedTo}</td>
                    <td className="py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        item.status === "In Progress" ? "bg-blue-50 text-blue-600 border border-blue-100" :
                        item.status === "Scheduled" ? "bg-amber-50 text-amber-600 border border-amber-100" :
                        "bg-emerald-50 text-emerald-600 border border-emerald-100"
                      }`}>{item.status}</span>
                    </td>
                    <td className="py-3 text-right">
                      {item.status !== "Completed" ? (
                        <button 
                          onClick={() => updateInterventionStatus(item.id, "Completed")}
                          className="text-[10px] font-bold text-emerald-600 hover:text-emerald-800 cursor-pointer"
                        >
                          Resolve
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-400">Archived</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dedicated Smart Alerts Panel */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800">Smart Alerts & Incident Triggers</h3>
            <p className="text-xs text-slate-400 mb-4">Direct operational notifications processed by school heuristics</p>

            <div className="space-y-3">
              {smartAlerts.map((alert, idx) => (
                <div key={idx} className={`p-3 rounded-xl border flex gap-2.5 ${
                  alert.type === "critical" ? "bg-red-50/50 border-red-100 text-red-800" :
                  alert.type === "warning" ? "bg-amber-50/50 border-amber-100 text-amber-800" :
                  alert.type === "success" ? "bg-emerald-50/50 border-emerald-100 text-emerald-800" :
                  "bg-blue-50/50 border-blue-100 text-blue-800"
                }`}>
                  <AlertCircle size={15} className="shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs leading-normal font-medium">{alert.msg}</p>
                    <span className="text-[9px] opacity-75 mt-1 block">{alert.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 6: Export and System Metadata Footnotes */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-500">
          Backend Service Version: <strong className="text-slate-800">.NET 9.0 API</strong> Â· Datastore: <strong className="text-slate-800">PostgreSQL (ciip_dev)</strong> Â· Logs: <strong className="text-slate-800">Redis Cache</strong>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={() => alert("Report successfully queued for Power BI syncing")} className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer">
            Power BI Sync
          </button>
          <button onClick={() => alert("Exporting operational database state to XLS format")} className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer">
            Export Excel
          </button>
          <button onClick={() => alert("Compiling full explainability models to PDF format")} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer">
            Export PDF Report
          </button>
        </div>
      </div>
    </div>
  );
}

// â”€â”€â”€ Dashboard (Home) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#1E40AF] to-[#2563EB] rounded-xl p-5 text-white flex items-center justify-between">
        <div>
          <p className="text-sm text-blue-200 font-medium">Good Morning, Principal Sharma</p>
          <h2 className="text-xl font-bold mt-0.5" style={{ fontFamily: "Poppins, sans-serif" }}>Wednesday, July 7, 2026</h2>
          <p className="text-sm text-blue-100 mt-1">Today: 2,696 students present Â· 3 events Â· 23 pending tasks</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white/10 rounded-xl px-4 py-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold" style={{ fontFamily: "Poppins, sans-serif" }}>94.7%</div>
            <div className="text-xs text-blue-200">Attendance</div>
          </div>
          <div className="bg-white/10 rounded-xl px-4 py-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold" style={{ fontFamily: "Poppins, sans-serif" }}>87</div>
            <div className="text-xs text-blue-200">School Score</div>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-4 gap-4">
        {kpiData.map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-xl p-4 border border-[#E2E8F0] hover:shadow-sm transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className={`${kpi.iconBg} p-2 rounded-lg`}>
                <kpi.icon size={16} className={kpi.color.replace("bg-", "text-").split(" ")[1]} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${kpi.changeType === "up" ? "text-emerald-600" : kpi.changeType === "down" ? "text-red-500" : "text-[#64748B]"}`}>
                {kpi.changeType === "up" && <ArrowUpRight size={12} />}
                {kpi.changeType === "down" && <ArrowDownRight size={12} />}
                {kpi.change}
              </div>
            </div>
            <div className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: "Poppins, sans-serif" }}>{kpi.value}</div>
            <div className="text-xs text-[#64748B] mt-0.5">{kpi.label}</div>
            <div className="text-xs text-[#94A3B8] mt-0.5">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Attendance Trend */}
        <div className="col-span-2 bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-[#0F172A]">Attendance Trend</h3>
              <p className="text-xs text-[#64748B]">Student & Teacher â€” Jan to Jul</p>
            </div>
            <div className="flex gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full bg-[#2563EB] inline-block" />Students</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full bg-[#10B981] inline-block" />Teachers</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={attendanceTrend}>
              <defs>
                <linearGradient id="gStudents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gTeachers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis domain={[85, 100]} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
              <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
              <Area type="monotone" dataKey="students" stroke="#2563EB" strokeWidth={2} fill="url(#gStudents)" dot={{ fill: "#2563EB", r: 3 }} />
              <Area type="monotone" dataKey="teachers" stroke="#10B981" strokeWidth={2} fill="url(#gTeachers)" dot={{ fill: "#10B981", r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Grade Distribution */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <h3 className="font-semibold text-[#0F172A] mb-1">Grade Distribution</h3>
          <p className="text-xs text-[#64748B] mb-3">Current semester results</p>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={gradeDistribution} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2} dataKey="value">
                {gradeDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-1.5 mt-2">
            {gradeDistribution.map((g) => (
              <div key={g.name} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: g.color }} />
                <span className="text-xs text-[#64748B]">{g.name}</span>
                <span className="text-xs font-medium text-[#374151] ml-auto">{g.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Subject Performance */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <h3 className="font-semibold text-[#0F172A] mb-1">Subject Performance</h3>
          <p className="text-xs text-[#64748B] mb-3">Average marks by grade</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={performanceTrend} barSize={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="subject" tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
              <Bar dataKey="grade8" fill="#2563EB" radius={[3, 3, 0, 0]} />
              <Bar dataKey="grade9" fill="#DBEAFE" radius={[3, 3, 0, 0]} />
              <Bar dataKey="grade10" fill="#93C5FD" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-[#0F172A]">Recent Activity</h3>
            <button className="text-xs text-[#2563EB] hover:underline">View all</button>
          </div>
          <div className="space-y-2.5">
            {recentActivities.map((a) => (
              <div key={a.id} className="flex items-start gap-2.5">
                <a.icon size={14} className={`${a.color} mt-0.5 flex-shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#374151] leading-relaxed line-clamp-2">{a.text}</p>
                </div>
                <span className="text-xs text-[#94A3B8] flex-shrink-0 font-mono">{a.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-[#0F172A]">Upcoming Events</h3>
            <button className="text-xs text-[#2563EB] hover:underline">Calendar</button>
          </div>
          <div className="space-y-2">
            {upcomingEvents.map((ev) => {
              const typeColor: Record<string, string> = {
                sports: "bg-emerald-50 text-emerald-700",
                cultural: "bg-violet-50 text-violet-700",
                academic: "bg-blue-50 text-blue-700",
                exam: "bg-amber-50 text-amber-700",
              };
              return (
                <div key={ev.date} className="flex items-center gap-3 p-2.5 rounded-lg bg-[#F8FAFC] border border-[#F1F5F9]">
                  <div className="text-center w-10 flex-shrink-0">
                    <div className="text-xs font-mono font-bold text-[#2563EB]">{ev.date.split(" ")[1]}</div>
                    <div className="text-xs text-[#94A3B8]">{ev.date.split(" ")[0]}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[#374151] truncate">{ev.event}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColor[ev.type]}`}>{ev.type}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Students & Teacher Performance */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <h3 className="font-semibold text-[#0F172A] mb-3">Top Performing Students</h3>
          <div className="space-y-2">
            {topStudents.map((s, i) => (
              <div key={s.name} className="flex items-center gap-3">
                <span className="w-6 text-xs font-bold text-[#94A3B8] font-mono text-center">{i + 1}</span>
                <div className="w-7 h-7 rounded-full bg-[#EFF6FF] flex items-center justify-center text-xs font-bold text-[#2563EB]">
                  {s.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-[#0F172A]">{s.name}</div>
                  <div className="text-xs text-[#64748B]">Grade {s.grade}</div>
                </div>
                <div className="flex items-center gap-1">
                  {s.trend === "up" ? <ArrowUpRight size={12} className="text-emerald-500" /> : <ArrowDownRight size={12} className="text-red-400" />}
                  <span className="text-sm font-bold font-mono text-[#0F172A]">{s.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <h3 className="font-semibold text-[#0F172A] mb-3">Teacher Performance</h3>
          <div className="space-y-3">
            {teacherPerformance.map((t) => (
              <div key={t.name} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#F0FDF4] flex items-center justify-center text-xs font-bold text-[#10B981]">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-[#0F172A]">{t.name}</span>
                    <span className="text-xs font-bold font-mono text-[#374151]">{t.score}/100</span>
                  </div>
                  <div className="w-full bg-[#F1F5F9] rounded-full h-1.5">
                    <div className="bg-[#2563EB] h-1.5 rounded-full transition-all" style={{ width: `${t.score}%` }} />
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">{t.subject} Â· {t.classes} classes/week</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeworkPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedAssignment, setSelectedAssignment] = useState<string | null>(null);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "create", label: "Create Homework" },
    { id: "upload", label: "Assignment Upload" },
    { id: "submissions", label: "Submission Tracking" },
    { id: "reminders", label: "Due Date Reminders" },
    { id: "feedback", label: "Teacher Feedback" },
    { id: "marks", label: "Marks Allocation" },
    { id: "late-tracking", label: "Late Submissions" },
    { id: "student-uploads", label: "Student Uploads Portal" },
    { id: "notifications", label: "Parent Notifications" },
    { id: "plagiarism", label: "AI Content Analysis" }
  ];

  const assignments = [
    { id: "HW-101", title: "Quadratic Equations Practice", subject: "Math", class: "Grade 10-A", dueDate: "2026-07-10", submissions: 32, totalStudents: 40, averageMarks: 85, late: 2 },
    { id: "HW-102", title: "Electromagnetism Lab Report", subject: "Physics", class: "Grade 10-A", dueDate: "2026-07-08", submissions: 38, totalStudents: 40, averageMarks: 89, late: 0 },
    { id: "HW-103", title: "Shakespeare Macbeth Essay", subject: "English", class: "Grade 9-B", dueDate: "2026-07-05", submissions: 35, totalStudents: 35, averageMarks: 91, late: 4 },
  ];

  const submissionsDetail = [
    { id: "SUB-01", student: "Aarav Sharma", status: "Graded", marks: 95, submittedDate: "2026-07-05", feedback: "Excellent explanation of steps.", plagScore: 4, file: "aarav_math_hw.pdf" },
    { id: "SUB-02", student: "Ananya Iyer", status: "Graded", marks: 88, submittedDate: "2026-07-05", feedback: "Good effort, check calculation in Q4.", plagScore: 12, file: "ananya_math_hw.pdf" },
    { id: "SUB-03", student: "Kabir Verma", status: "Submitted", marks: null, submittedDate: "2026-07-06", feedback: "", plagScore: 45, file: "kabir_math_hw_draft.pdf" },
    { id: "SUB-04", student: "Rohan Das", status: "Late", marks: null, submittedDate: "2026-07-07", feedback: "", plagScore: 82, file: "rohan_math_copied.pdf" },
  ];

  const hwStats = [
    { label: "Active Homeworks", value: "14", sub: "Currently open", icon: ClipboardList, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Submission Rate", value: "88.5%", sub: "+2.1% this week", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Pending Grading", value: "24", sub: "Require action", icon: Star, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "AI Copy Flag Alerts", value: "3", sub: "Needs verification", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const selectedHw = assignments.find(a => a.id === selectedAssignment) || assignments[0];

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Homework & Assignment Management Hub</h1>
          <p className="text-sm text-slate-400 mt-0.5">Distribute worksheets, audit uploads, analyze content, and manage parent grading logs</p>
        </div>
        <button onClick={() => alert("Reports downloaded")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer">
          Export Grading Reports
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {hwStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}><stat.icon size={18} className={stat.color} /></div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Class Assignments</h3>
              <div className="space-y-3">
                {assignments.map(a => (
                  <div key={a.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/30 hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => { setSelectedAssignment(a.id); setActiveTab("submissions"); }}>
                    <div>
                      <div className="text-xs font-bold text-slate-800">{a.title}</div>
                      <div className="text-[10px] text-slate-400">{a.subject} · {a.class} · Due: {a.dueDate}</div>
                    </div>
                    <div className="text-right text-xs">
                      <span className="font-bold text-blue-600 block">{a.submissions}/{a.totalStudents} Submitted</span>
                      <span className="text-[10px] text-slate-450">{a.late} late submissions</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Integrity Radar</h3>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-rose-700 uppercase">High Copy Index</span>
                  <p className="font-semibold text-rose-800">Rohan Das math submission has a 82% similarity index with online cheat sheets.</p>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-amber-700 uppercase">AI-Generated Content</span>
                  <p className="font-semibold text-amber-800">Kabir Verma English draft shows high probability of generative writing tools (45%).</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── CREATE HOMEWORK TAB ── */}
      {activeTab === "create" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Distribute New Homework Task</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-2">
              <label className="font-semibold text-slate-700">Homework Title</label>
              <input type="text" placeholder="e.g. Quadratic Equations Practice" className="w-full p-2.5 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white" />
            </div>
            <div className="space-y-2">
              <label className="font-semibold text-slate-700">Subject</label>
              <select className="w-full p-2.5 border border-slate-200 rounded-lg outline-none bg-white text-slate-700">
                <option>Mathematics</option><option>Physics</option><option>Chemistry</option><option>English</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="font-semibold text-slate-700">Assign Class Section</label>
              <select className="w-full p-2.5 border border-slate-200 rounded-lg outline-none bg-white text-slate-700">
                <option>Grade 10-A</option><option>Grade 10-B</option><option>Grade 9-A</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="font-semibold text-slate-700">Due Date</label>
              <input type="date" className="w-full p-2.5 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="font-semibold text-slate-700">Instruction Remarks</label>
              <textarea rows={3} placeholder="Add homework description or resource reference instructions here..." className="w-full p-2.5 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white" />
            </div>
          </div>
          <button onClick={() => alert("Homework homework distributed successfully")} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer">
            Create & Dispatch
          </button>
        </div>
      )}

      {/* ── ASSIGNMENT UPLOAD TAB ── */}
      {activeTab === "upload" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Faculty File Resource Upload</h3>
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center text-xs space-y-2">
            <div className="text-slate-400">PDF, Docx, or Image worksheets files up to 24MB</div>
            <button onClick={() => alert("Resource attached")} className="px-4 py-2 border border-slate-200 rounded-lg bg-white font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">Attach Worksheet File</button>
          </div>
        </div>
      )}

      {/* ── SUBMISSION TRACKING TAB ── */}
      {activeTab === "submissions" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Student Submission Register: {selectedHw.title}</h3>
            <select value={selectedAssignment || ""} onChange={e => setSelectedAssignment(e.target.value)} className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 outline-none cursor-pointer bg-white">
              {assignments.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100">
                  {["Student", "Status", "Submission Date", "Allocated Marks", "Plagiarism Index", "File"].map(h => (
                    <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {submissionsDetail.map(sub => (
                  <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-semibold text-slate-800">{sub.student}</td>
                    <td className="py-3 px-3">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${sub.status === "Graded" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : sub.status === "Late" ? "bg-rose-50 text-rose-700 border-rose-100" : "bg-blue-50 text-blue-700 border-blue-100"}`}>{sub.status}</span>
                    </td>
                    <td className="py-3 px-3 text-slate-500">{sub.submittedDate}</td>
                    <td className="py-3 px-3 font-bold text-blue-650">{sub.marks ? `${sub.marks}/100` : "—"}</td>
                    <td className="py-3 px-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${sub.plagScore < 10 ? "bg-emerald-50 text-emerald-700 border-emerald-100" : sub.plagScore < 30 ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-rose-50 text-rose-700 border-rose-100"}`}>{sub.plagScore}%</span></td>
                    <td className="py-3 px-3 text-blue-600 font-semibold hover:underline cursor-pointer">{sub.file}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── DUE DATE REMINDERS TAB ── */}
      {activeTab === "reminders" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Due Date Reminders & Alerts</h3>
            <button onClick={() => alert("Bulk nudge notifications dispatched")} className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">Dispatch Reminders</button>
          </div>
          <div className="space-y-3">
            {assignments.map(a => (
              <div key={a.id} className="p-3 border border-slate-100 rounded-xl bg-slate-50/30 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{a.title}</span>
                  <span className="text-[10px] text-slate-400">{a.class} · Due Date: {a.dueDate}</span>
                </div>
                <button onClick={() => alert(`Nudge sent for ${a.title}`)} className="px-3 py-1 text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-lg hover:bg-blue-100 cursor-pointer">Send Nudge</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── TEACHER FEEDBACK TAB ── */}
      {activeTab === "feedback" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Add Evaluation & Feedback Remarks</h3>
          <div className="space-y-4">
            {submissionsDetail.map(sub => (
              <div key={sub.id} className="p-4 border border-slate-100 rounded-xl space-y-3 bg-slate-50/30 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-800">{sub.student}</span>
                  <span className="text-slate-450">{sub.file}</span>
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-650">Evaluation Feedback</label>
                  <textarea defaultValue={sub.feedback} placeholder="Write feedback notes here..." className="w-full p-2.5 border border-slate-250 bg-white rounded-lg outline-none" />
                </div>
                <button onClick={() => alert("Feedback saved")} className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-[10px] cursor-pointer">Save Feedback</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── MARKS ALLOCATION TAB ── */}
      {activeTab === "marks" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Homework Marks Matrix</h3>
          <div className="space-y-3">
            {submissionsDetail.map(sub => (
              <div key={sub.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border border-slate-100 rounded-xl bg-slate-50/50 text-xs gap-2">
                <span className="font-bold text-slate-800 w-36">{sub.student}</span>
                <div className="flex items-center gap-3">
                  <span className="text-slate-450">Marks (out of 100)</span>
                  <input type="number" defaultValue={sub.marks || 0} className="w-16 p-1 border border-slate-200 rounded text-center outline-none bg-white" />
                  <button onClick={() => alert("Marks allocated")} className="px-3 py-1 bg-blue-650 text-white rounded text-[10px] font-bold cursor-pointer hover:bg-blue-700">Save</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── LATE SUBMISSIONS TAB ── */}
      {activeTab === "late-tracking" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Late Submissions Auditing Logs</h3>
          <div className="space-y-3">
            {submissionsDetail.filter(s => s.status === "Late").map(sub => (
              <div key={sub.id} className="p-3 border border-rose-100 bg-rose-50/30 rounded-xl flex justify-between items-center text-xs font-semibold">
                <div>
                  <span className="text-slate-850 block">{sub.student}</span>
                  <span className="text-[10px] text-rose-700">Late Submission Alert · Plagiarism: {sub.plagScore}%</span>
                </div>
                <button onClick={() => alert("Late warning sent to parents")} className="px-2.5 py-1 bg-rose-600 text-white rounded text-[10px] font-bold cursor-pointer hover:bg-rose-700">Flag Student</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── STUDENT UPLOADS PORTAL TAB ── */}
      {activeTab === "student-uploads" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Student Upload portal Simulation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 border border-slate-200 rounded-xl space-y-3 bg-slate-50/50">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider text-blue-600">Mock Student Portal File Drop</h4>
              <div className="border border-dashed border-slate-200 bg-white rounded-lg p-6 text-center">
                <span className="text-slate-400 block mb-2">Drop homework response file here</span>
                <button onClick={() => alert("Student response uploaded")} className="px-3 py-1.5 bg-blue-600 text-white rounded font-bold cursor-pointer hover:bg-blue-700">Upload Answer Sheet</button>
              </div>
            </div>
            <div className="p-4 border border-slate-200 rounded-xl space-y-2.5">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider text-blue-600">Active Task Guidelines</h4>
              <ul className="list-disc list-inside text-slate-550 space-y-1">
                <li>Assignments must be uploaded in PDF formats.</li>
                <li>Ensure scans are clear and handwriting legible.</li>
                <li>Late submissions will automatically trigger warning notifications.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ── PARENT NOTIFICATIONS TAB ── */}
      {activeTab === "notifications" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Homework parent notification feeds</h3>
            <button onClick={() => alert("Broadcast sent")} className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">Broadcast Alert</button>
          </div>
          <div className="space-y-3">
            {[{ type: "Late HW Alert", text: "Alert sent to Rohan Das's parents regarding overdue math work.", status: "Sent" },
              { type: "HW Graded", text: "Ananya Iyer's Grade 10 Math worksheet evaluated. Notify parent.", status: "Pending" }].map((n, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-850 block">{n.type}</span>
                  <p className="text-slate-500 mt-0.5">{n.text}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${n.status === "Sent" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-blue-50 text-blue-700 border-blue-100"}`}>{n.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── AI CONTENT ANALYSIS TAB ── */}
      {activeTab === "plagiarism" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Plagiarism & Semantic Content Analysis</h3>
            <div className="space-y-3">
              {submissionsDetail.map((sub, idx) => (
                <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-bold text-slate-850 block">{sub.student} · {sub.file}</span>
                    <span className="text-[10px] text-slate-400">Analysis status: <strong className={sub.plagScore > 30 ? "text-rose-600" : "text-emerald-600"}>{sub.plagScore > 30 ? "Integrity Alert Flagged" : "Clear"}</strong></span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500">Similarity Index:</span>
                    <span className={`font-black text-sm ${sub.plagScore > 40 ? "text-rose-600" : "text-emerald-600"}`}>{sub.plagScore}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ParentPortalPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [chatMessages, setChatMessages] = useState([
    { sender: "ai", text: "Hello! I am your AI School Assistant. How can I help you check your child's progress today?" }
  ]);
  const [chatInput, setChatInput] = useState("");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "login", label: "Parent Profiles" },
    { id: "attendance", label: "Attendance Alerts" },
    { id: "homework", label: "Homework Updates" },
    { id: "results", label: "Result Sharing" },
    { id: "leave", label: "Leave Requests" },
    { id: "messaging", label: "Teacher Messaging" },
    { id: "meetings", label: "PTM Scheduling" },
    { id: "circulars", label: "Circulars & Notices" },
    { id: "fees", label: "Fee Reminders" },
    { id: "chatbot", label: "AI Parent Chatbot" }
  ];

  const parentStats = [
    { label: "Active Children", value: "1", sub: "Aarav Sharma · Grade 10-A", icon: UserCheck, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Term Attendance", value: "98%", sub: "Excellent status", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Due Fees", value: "₹12,500", sub: "Due by: Aug 25, 2026", icon: AlertCircle, color: "text-rose-600", bg: "bg-rose-50" },
    { label: "Recent Grade", value: "A+ (92%)", sub: "Term 1 Mock results", icon: Star, color: "text-yellow-600", bg: "bg-yellow-50" }
  ];

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = { sender: "user", text: chatInput };
    let reply = "I am processing your query with the school databases...";
    if (chatInput.toLowerCase().includes("attendance")) {
      reply = "Aarav Sharma's attendance today is marked as Present. His cumulative attendance is 98%.";
    } else if (chatInput.toLowerCase().includes("homework")) {
      reply = "Aarav has 1 pending homework in Mathematics due on July 10: 'Quadratic Equations Practice'.";
    } else if (chatInput.toLowerCase().includes("result") || chatInput.toLowerCase().includes("marks")) {
      reply = "Aarav scored 95/100 (A+) in his recent Math Mock Board Exam.";
    } else if (chatInput.toLowerCase().includes("fee")) {
      reply = "The outstanding Term 2 academic tuition fees balance of ₹12,500 is due on August 25, 2026.";
    }
    setChatMessages(prev => [...prev, userMsg, { sender: "ai", text: reply }]);
    setChatInput("");
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Parent Communication Portal</h1>
          <p className="text-sm text-slate-400 mt-0.5">Real-time alerts, grades analysis, schedules scheduling, fee logs, and virtual assistant support</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => alert("Report card PDF downloaded")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer">
            Download Academic Report Card
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {parentStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}><stat.icon size={18} className={stat.color} /></div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Recent Notifications & Feeds</h3>
              <div className="space-y-3 text-xs">
                {[{ title: "Attendance Log Alert", desc: "Aarav Sharma was marked Present at school today at 7:58 AM.", date: "Today" },
                  { title: "New Homework Task", desc: "Mathematics: 'Quadratic Equations Practice' has been assigned. Due by July 10.", date: "Today" },
                  { title: "Result Shared Announcement", desc: "Mathematics Board Mock Exam results published. Score: 95/100 (Grade A+).", date: "Yesterday" }].map((n, idx) => (
                  <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/30 flex justify-between items-start gap-3">
                    <div>
                      <span className="font-bold text-slate-800 block">{n.title}</span>
                      <p className="text-slate-500 mt-0.5 leading-relaxed">{n.desc}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold shrink-0">{n.date}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Upcoming PTM Schedules</h3>
              <div className="p-4 border border-slate-150 rounded-xl bg-slate-50/50 text-xs space-y-2 text-slate-700">
                <span className="font-bold block text-blue-650">Term 1 Parents-Teachers Conference</span>
                <div>📅 Date: July 15, 2026</div>
                <div>⏰ Allocated slot: 10:00 AM - 10:15 AM</div>
                <div>👤 Teacher: Mrs. Kavitha (Grade Tutor)</div>
                <button onClick={() => alert("PTM slot rescheduled")} className="w-full py-1.5 bg-blue-600 text-white rounded text-[10px] font-bold hover:bg-blue-700 cursor-pointer">Reschedule Slot</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── PARENT PROFILES TAB ── */}
      {activeTab === "login" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Parent Profile Workspace</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
              <h4 className="font-bold text-slate-800 text-xs border-b border-slate-200 pb-1.5">Father Details</h4>
              <div className="flex justify-between"><span className="text-slate-400">Name</span><span className="font-semibold text-slate-750">Rajesh Sharma</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Phone</span><span className="font-semibold text-slate-750">+91 98765 43210</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Email</span><span className="font-semibold text-slate-755">rajesh@gmail.com</span></div>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
              <h4 className="font-bold text-slate-800 text-xs border-b border-slate-200 pb-1.5">Mother Details</h4>
              <div className="flex justify-between"><span className="text-slate-400">Name</span><span className="font-semibold text-slate-750">Kiran Sharma</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Phone</span><span className="font-semibold text-slate-750">+91 98765 43211</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Email</span><span className="font-semibold text-slate-755">kiran@gmail.com</span></div>
            </div>
          </div>
        </div>
      )}

      {/* ── ATTENDANCE ALERTS TAB ── */}
      {activeTab === "attendance" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Child's Attendance Registry</h3>
          <div className="space-y-3">
            {[{ date: "2026-07-07", status: "Present", checkIn: "07:58 AM" },
              { date: "2026-07-06", status: "Present", checkIn: "07:55 AM" },
              { date: "2026-07-05", status: "Present", checkIn: "07:59 AM" }].map((att, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/30 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">Date: {att.date}</span>
                  <span className="text-[10px] text-slate-400">Check-in: {att.checkIn}</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-100">{att.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── HOMEWORK UPDATES TAB ── */}
      {activeTab === "homework" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Assigned Homework Tracking</h3>
          <div className="space-y-3 text-xs">
            {[{ title: "Quadratic Equations Practice", subject: "Math", status: "Pending", due: "July 10" },
              { title: "Electromagnetism Lab Report", subject: "Physics", status: "Submitted", due: "July 08" }].map((hw, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-800 block">{hw.title}</span>
                  <span className="text-[10px] text-slate-450">{hw.subject} · Due Date: {hw.due}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${hw.status === "Submitted" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-blue-50 text-blue-700 border-blue-100"}`}>{hw.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── RESULT SHARING TAB ── */}
      {activeTab === "results" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Published Assessment Scores</h3>
          <div className="space-y-3">
            {[{ exam: "Mathematics Board Mock", score: "95/100", grade: "A+" },
              { exam: "General Physics Theory", score: "88/100", grade: "A" }].map((r, idx) => (
              <div key={idx} className="p-3 border border-slate-150 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{r.exam}</span>
                  <span className="text-[10px] text-slate-400">Grade Equivalent: {r.grade}</span>
                </div>
                <span className="font-black text-blue-650 text-sm">{r.score}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── LEAVE REQUESTS TAB ── */}
      {activeTab === "leave" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Child Leave Application Form</h3>
            <button className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">+ Create Application</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-2">
              <label className="font-semibold text-slate-700">Leave Start Date</label>
              <input type="date" className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white outline-none" />
            </div>
            <div className="space-y-2">
              <label className="font-semibold text-slate-700">Leave End Date</label>
              <input type="date" className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white outline-none" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="font-semibold text-slate-700">Reason Remarks</label>
              <textarea rows={3} placeholder="Please describe the reason for child leave of absence here..." className="w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white outline-none" />
            </div>
          </div>
          <button onClick={() => alert("Leave application registered")} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer">Submit Leave Request</button>
        </div>
      )}

      {/* ── TEACHER MESSAGING TAB ── */}
      {activeTab === "messaging" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Direct tutor messaging</h3>
          <div className="space-y-4">
            {[{ teacher: "Mrs. Kavitha", subject: "Math tutor", msg: "Aarav is doing great in trigonometry. Keep it up." },
              { teacher: "Mr. Suresh", subject: "Physics tutor", msg: "Please ask Aarav to bring his lab files to class tomorrow." }].map((m, idx) => (
              <div key={idx} className="p-4 border border-slate-100 rounded-xl bg-slate-50/30 text-xs space-y-2">
                <div className="flex justify-between items-center"><span className="font-bold text-slate-800">{m.teacher} ({m.subject})</span></div>
                <p className="text-slate-500 italic bg-white p-2.5 rounded-lg border border-slate-150 leading-relaxed">"{m.msg}"</p>
                <div className="flex gap-2">
                  <input type="text" placeholder="Type reply message..." className="flex-1 p-1.5 border border-slate-200 rounded outline-none" />
                  <button onClick={() => alert("Message sent")} className="px-3 py-1 bg-blue-600 text-white rounded font-bold text-[10px] cursor-pointer hover:bg-blue-700">Send</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── PTM SCHEDULING TAB ── */}
      {activeTab === "meetings" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Parents-Teachers Meetings Calendar</h3>
          <div className="space-y-3">
            {[{ name: "Mrs. Kavitha", status: "Confirmed", time: "10:00 AM - 10:15 AM", date: "July 15, 2026" }].map((m, idx) => (
              <div key={idx} className="p-3 border border-slate-150 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">Conference with {m.name}</span>
                  <span className="text-[10px] text-slate-400">{m.date} at {m.time}</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-100">{m.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CIRCULARS TAB ── */}
      {activeTab === "circulars" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Official School Circulars & Notices</h3>
          <div className="space-y-3">
            {[{ title: "Annual Science Exhibition Rules", date: "July 01, 2026", type: "Notice" },
              { title: "PTM Schedule Notification Term 1", date: "June 28, 2026", type: "Circular" }].map((c, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/30 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{c.title}</span>
                  <span className="text-[10px] text-slate-400">Date released: {c.date}</span>
                </div>
                <button onClick={() => alert("Notice PDF downloaded")} className="px-3 py-1 text-[10px] font-semibold text-blue-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">Download PDF</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── FEE REMINDERS TAB ── */}
      {activeTab === "fees" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Tuition Fees Reminders & Bill Invoices</h3>
          <div className="p-4 border border-rose-100 bg-rose-50/30 rounded-xl flex justify-between items-center text-xs">
            <div>
              <span className="font-bold text-slate-800 block">Tuition Fees: ₹12,500</span>
              <span className="text-[10px] text-rose-700">Deadline: August 25, 2026</span>
            </div>
            <button onClick={() => alert("Payment portal simulation triggered")} className="px-3.5 py-1.5 bg-blue-600 text-white rounded text-xs font-bold cursor-pointer hover:bg-blue-700">Pay Now</button>
          </div>
        </div>
      )}

      {/* ── AI PARENT CHATBOT TAB ── */}
      {activeTab === "chatbot" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">AI School Parent virtual chatbot</h3>
            <span className="text-[10px] font-bold bg-violet-50 text-violet-600 border border-violet-100 px-2 py-1 rounded-lg">AI Assistant Online</span>
          </div>
          <div className="h-64 border border-slate-200 rounded-xl p-3 overflow-y-auto space-y-2 text-xs bg-slate-50/30">
            {chatMessages.map((m, idx) => (
              <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`p-2.5 rounded-xl max-w-xs leading-relaxed ${m.sender === "user" ? "bg-blue-600 text-white" : "bg-white border border-slate-150 text-slate-700"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 text-xs">
            <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSendMessage()} placeholder="Ask about attendance, homework, results..." className="flex-1 p-2.5 border border-slate-200 rounded-xl outline-none bg-slate-50 focus:bg-white" />
            <button onClick={handleSendMessage} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold cursor-pointer">Ask AI</button>
          </div>
        </div>
      )}
    </div>
  );
}

function SchoolCalendarPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "academic", label: "Academic Calendar" },
    { id: "holidays", label: "Holiday Calendar" },
    { id: "exams", label: "Exam Calendar" },
    { id: "sports", label: "Sports Events" },
    { id: "cultural", label: "Cultural Events" },
    { id: "parent-meetings", label: "Parent Meetings" },
    { id: "staff-meetings", label: "Staff Meetings" },
    { id: "registration", label: "Event Registration" },
    { id: "reminders", label: "Event Reminders" },
    { id: "reports", label: "Event Reports" }
  ];

  const calendarEvents = [
    { id: "EVT-101", title: "Term 1 Mock Exam Session", category: "Exams", date: "2026-08-12", time: "09:00 AM", location: "Halls A & B", registeredCount: 180, attendees: 180 },
    { id: "EVT-102", title: "Independence Day Holiday", category: "Holidays", date: "2026-08-15", time: "All Day", location: "School Campus", registeredCount: 0, attendees: 0 },
    { id: "EVT-103", title: "Inter-School Football Finals", category: "Sports", date: "2026-08-18", time: "04:00 PM", location: "Sports Ground", registeredCount: 120, attendees: 95 },
    { id: "EVT-104", title: "Monsoon Melodies Cultural Fest", category: "Cultural", date: "2026-08-20", time: "05:00 PM", location: "Auditorium", registeredCount: 350, attendees: 310 },
    { id: "EVT-105", title: "Term 1 Grade Tutor PTM", category: "Parent Meetings", date: "2026-07-15", time: "10:00 AM", location: "Classrooms", registeredCount: 400, attendees: 382 },
    { id: "EVT-106", title: "Weekly Curriculum Align Board", category: "Staff Meetings", date: "2026-07-10", time: "02:30 PM", location: "Conference Hall", registeredCount: 45, attendees: 42 }
  ];

  const calStats = [
    { label: "Total Events (Month)", value: "18", sub: "Active calendar slots", icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Upcoming Holidays", value: "3 Days", sub: "August public holidays", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Exam Cycles Set", value: "2 terms", sub: "CBSE compliance dates", icon: ClipboardList, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Faculty PTM Cycles", value: "1 cycle", sub: "Term 1 feedback scheduled", icon: UserCheck, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const filteredEvents = activeTab === "overview" 
    ? calendarEvents 
    : calendarEvents.filter(e => e.category.toLowerCase().replace(" ", "-") === activeTab);

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">School Calendar & Event Governance Center</h1>
          <p className="text-sm text-slate-400 mt-0.5">Audit holidays, track exam schedules, coordinate parent meetings, and download event reports</p>
        </div>
        <button onClick={() => alert("Calendar PDF downloaded")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer shrink-0">
          Export Academic Calendar
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {calStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}><stat.icon size={18} className={stat.color} /></div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Monthly Calendar Feed</h3>
              <div className="space-y-3">
                {calendarEvents.map(e => (
                  <div key={e.id} className="p-3.5 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <span className="font-bold text-slate-800 block text-xs">{e.title}</span>
                      <span className="text-[10px] text-slate-450">{e.date} · {e.time} · {e.location}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border inline-block ${
                      e.category === "Holidays" ? "bg-rose-50 text-rose-700 border-rose-100" :
                      e.category === "Exams" ? "bg-blue-50 text-blue-700 border-blue-100" :
                      "bg-emerald-50 text-emerald-700 border-emerald-100"
                    }`}>{e.category}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Event Action Reminders</h3>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-blue-700 uppercase">PTM Registration Open</span>
                  <p className="font-semibold text-blue-805">Grade 10 PTM cycle starts in 3 days. Send registration alerts to parent feeds.</p>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-amber-700 uppercase">Invigilator Review Cycle</span>
                  <p className="font-semibold text-amber-805">Exam cycle Math Board Mock begins next week. Review allocated room invigilators.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── ACADEMIC / HOLIDAY / EXAM / SPORTS / CULTURAL / MEETINGS TABS ── */}
      {activeTab !== "overview" && activeTab !== "registration" && activeTab !== "reminders" && activeTab !== "reports" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 capitalize">{activeTab.replace("-", " ")} Schedule Registry</h3>
          <div className="space-y-3">
            {filteredEvents.length > 0 ? (
              filteredEvents.map(e => (
                <div key={e.id} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-slate-800 block">{e.title}</span>
                    <span className="text-[10px] text-slate-400">Date: {e.date} · Time: {e.time} · Location: {e.location}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-blue-50 text-blue-750 border-blue-100">{e.category}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic text-center py-6">No scheduled events found for this category this month.</p>
            )}
          </div>
        </div>
      )}

      {/* ── EVENT REGISTRATION TAB ── */}
      {activeTab === "registration" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Student Event Registrations</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100">
                  {["Event Title", "Category", "Scheduled Date", "Registered Count"].map(h => (
                    <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {calendarEvents.filter(e => e.registeredCount > 0).map(e => (
                  <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-semibold text-slate-800">{e.title}</td>
                    <td className="py-3 px-3 text-slate-600">{e.category}</td>
                    <td className="py-3 px-3 text-slate-500">{e.date}</td>
                    <td className="py-3 px-3 font-bold text-blue-650">{e.registeredCount} Students</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── EVENT REMINDERS TAB ── */}
      {activeTab === "reminders" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800">Event reminders</h3>
            <button onClick={() => alert("Reminders broadcasted")} className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">Broadcast Alerts</button>
          </div>
          <div className="space-y-3">
            {calendarEvents.map(e => (
              <div key={e.id} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{e.title}</span>
                  <span className="text-[10px] text-slate-450">Date: {e.date} · Location: {e.location}</span>
                </div>
                <button onClick={() => alert(`Reminder alert sent for ${e.title}`)} className="px-2.5 py-1 text-[10px] font-semibold text-blue-650 bg-white border border-slate-200 rounded hover:bg-slate-50 cursor-pointer">Nudge</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── EVENT REPORTS TAB ── */}
      {activeTab === "reports" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Event Attendance & Outcome Reports</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100">
                  {["Event Title", "Date", "Capacity Registered", "Actual Attendance Rate"].map(h => (
                    <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {calendarEvents.filter(e => e.registeredCount > 0).map(e => (
                  <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-semibold text-slate-800">{e.title}</td>
                    <td className="py-3 px-3 text-slate-500">{e.date}</td>
                    <td className="py-3 px-3 text-slate-600">{e.registeredCount} seats</td>
                    <td className="py-3 px-3 font-bold text-emerald-600">{Math.round((e.attendees / e.registeredCount) * 100)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function DocumentsPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "student-docs", label: "Student Documents" },
    { id: "staff-docs", label: "Staff Documents" },
    { id: "certificates", label: "Certificates" },
    { id: "tc-generation", label: "TC Generation" },
    { id: "bonafide", label: "Bonafide Certificates" },
    { id: "mark-sheets", label: "Mark Sheets" },
    { id: "admission-forms", label: "Admission Forms" },
    { id: "digital-sigs", label: "Digital Signatures" },
    { id: "version-control", label: "Version Control" },
    { id: "secure-storage", label: "Secure Storage Logs" }
  ];

  const docStats = [
    { label: "Secure Documents", value: "1,864", sub: "AES-256 encrypted", icon: Shield, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Signed Documents", value: "94.2%", sub: "Verify status active", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Pending Approvals", value: "12 files", sub: "Requires digital signature", icon: Star, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "System Health Score", value: "100%", sub: "Encrypted backups status", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const studentDocsList = [
    { id: "DOC-201", name: "Aarav Sharma - Aadhar Card", type: "Identification", size: "1.2 MB", date: "2026-07-01", status: "Verified" },
    { id: "DOC-202", name: "Ananya Iyer - Grade 9 Marksheet", type: "Academic", size: "2.4 MB", date: "2026-07-02", status: "Verified" },
    { id: "DOC-203", name: "Kabir Verma - Admission Form", type: "Admission", size: "3.1 MB", date: "2026-07-05", status: "Pending Verification" }
  ];

  const staffDocsList = [
    { id: "DOC-301", name: "Mrs. Kavitha - Degree Cert", type: "Qualification", size: "4.1 MB", date: "2026-06-15", status: "Verified" },
    { id: "DOC-302", name: "Mr. Suresh - Police Check", type: "Background Check", size: "1.8 MB", date: "2026-06-20", status: "Verified" }
  ];

  const getBadgeStyle = (status: string) => {
    if (status === "Verified" || status === "Completed" || status === "Signed") {
      return "bg-emerald-50 text-emerald-700 border border-emerald-100";
    }
    if (status === "Pending Verification" || status === "Pending Signature" || status === "Draft") {
      return "bg-amber-50 text-amber-700 border border-amber-100";
    }
    return "bg-rose-50 text-rose-700 border border-rose-100";
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Document Governance & Lifecycle Center</h1>
          <p className="text-sm text-slate-400 mt-0.5">AES-256 secure storage, digital signature tracking, certificates generation, and version control audit logs</p>
        </div>
        <button onClick={() => alert("All documents log exported")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer shrink-0">
          Export Document Registry
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {docStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}><stat.icon size={18} className={stat.color} /></div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Recent Digital Signatures Status</h3>
              <div className="space-y-3">
                {[{ title: "Bonafide Certificate - Aarav Sharma", status: "Signed", signer: "Principal Sharma" },
                  { title: "Teacher Contract - Mr. Suresh", status: "Pending Signature", signer: "Requires Suresh Digital Sign" },
                  { title: "Transfer Certificate - Kabir Verma", status: "Draft", signer: "Admin Staff" }].map((s, idx) => (
                  <div key={idx} className="p-3.5 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <span className="font-bold text-slate-850 block">{s.title}</span>
                      <span className="text-[10px] text-slate-400">Signatory: {s.signer}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border inline-block ${getBadgeStyle(s.status)}`}>{s.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Secure Storage Integrity</h3>
              <div className="p-4 border border-blue-150 rounded-xl bg-blue-50/50 text-xs space-y-2 text-slate-750">
                <span className="font-bold block text-blue-650">Document Encryption Settings</span>
                <div>🔒 Storage: Encrypted on Google Cloud SQL (AES-256)</div>
                <div>🔄 Daily Backup: Completed (03:00 AM)</div>
                <div>🔑 Version control: Tracking 12 legacy document revisions</div>
                <button onClick={() => alert("Integrity check complete: 100% verified.")} className="w-full py-1.5 bg-blue-600 text-white rounded text-[10px] font-bold hover:bg-blue-700 cursor-pointer">Verify Integrity</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── STUDENT DOCUMENTS TAB ── */}
      {activeTab === "student-docs" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Student Document Repository</h3>
          <div className="space-y-3">
            {studentDocsList.map(doc => (
              <div key={doc.id} className="p-3.5 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{doc.name}</span>
                  <span className="text-[10px] text-slate-400">Category: {doc.type} · Size: {doc.size}</span>
                </div>
                <div className="flex gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border inline-block ${getBadgeStyle(doc.status)}`}>{doc.status}</span>
                  <button onClick={() => alert(`Downloaded file ${doc.id}`)} className="px-2.5 py-1 text-[10px] bg-white border border-slate-200 rounded font-semibold text-slate-700 cursor-pointer">Download</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── STAFF DOCUMENTS TAB ── */}
      {activeTab === "staff-docs" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Faculty Document Repository</h3>
          <div className="space-y-3">
            {staffDocsList.map(doc => (
              <div key={doc.id} className="p-3.5 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{doc.name}</span>
                  <span className="text-[10px] text-slate-400">Category: {doc.type} · Size: {doc.size}</span>
                </div>
                <div className="flex gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border inline-block ${getBadgeStyle(doc.status)}`}>{doc.status}</span>
                  <button onClick={() => alert(`Downloaded file ${doc.id}`)} className="px-2.5 py-1 text-[10px] bg-white border border-slate-200 rounded font-semibold text-slate-700 cursor-pointer">Download</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CERTIFICATES TAB ── */}
      {activeTab === "certificates" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Generate Digital Student Certificates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 border border-slate-150 rounded-xl bg-slate-50/50 space-y-2">
              <span className="font-bold text-slate-800 block">Certificate of Merit (Academic Excellence)</span>
              <button onClick={() => alert("Certificate of Merit generated")} className="px-3 py-1.5 bg-blue-600 text-white rounded font-bold cursor-pointer hover:bg-blue-700">Generate Certificate</button>
            </div>
            <div className="p-4 border border-slate-150 rounded-xl bg-slate-50/50 space-y-2">
              <span className="font-bold text-slate-800 block">Sports Representative Certificate</span>
              <button onClick={() => alert("Sports Certificate generated")} className="px-3 py-1.5 bg-blue-600 text-white rounded font-bold cursor-pointer hover:bg-blue-700">Generate Certificate</button>
            </div>
          </div>
        </div>
      )}

      {/* ── TC GENERATION TAB ── */}
      {activeTab === "tc-generation" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Transfer Certificate (TC) Generation Desk</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-2">
              <label className="font-semibold text-slate-750">Student Admission ID</label>
              <input type="text" placeholder="e.g. STU-2026-003" className="w-full p-2.5 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white" />
            </div>
            <div className="space-y-2">
              <label className="font-semibold text-slate-750">Reason for TC request</label>
              <input type="text" placeholder="e.g. Higher studies elsewhere" className="w-full p-2.5 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white" />
            </div>
          </div>
          <button onClick={() => alert("TC Generated successfully")} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer">
            Generate Transfer Certificate
          </button>
        </div>
      )}

      {/* ── BONAFIDE TAB ── */}
      {activeTab === "bonafide" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Bonafide Certificate Portal</h3>
          <div className="space-y-3">
            {[{ student: "Aarav Sharma", status: "Signed", id: "BF-901" },
              { student: "Ananya Iyer", status: "Signed", id: "BF-902" }].map((b, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{b.student} - Bonafide Certificate</span>
                  <span className="text-[10px] text-slate-400">ID: {b.id}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-100">{b.status}</span>
                  <button onClick={() => alert(`Certificate ${b.id} PDF downloaded`)} className="px-2.5 py-1 text-[10px] bg-white border border-slate-200 rounded font-semibold text-slate-700 cursor-pointer">Download</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── MARK SHEETS TAB ── */}
      {activeTab === "mark-sheets" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Term Marksheets Dashboard</h3>
          <div className="space-y-3 text-xs">
            {[{ title: "Grade 10 Term 1 Final Marksheets", count: "40 Students", date: "2026-07-02" }].map((m, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-800 block">{m.title}</span>
                  <span className="text-[10px] text-slate-400">Batch size: {m.count} · Generated: {m.date}</span>
                </div>
                <button onClick={() => alert("Marksheets packet downloaded")} className="px-3 py-1 bg-blue-600 text-white rounded font-bold cursor-pointer hover:bg-blue-700">Get Bulk Packet</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── ADMISSION FORMS TAB ── */}
      {activeTab === "admission-forms" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Digital Admission Form Submissions</h3>
          <div className="space-y-3">
            {[{ applicant: "Kabir Verma", status: "Verified", date: "2026-07-05" }].map((f, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{f.applicant} - Admission form packet</span>
                  <span className="text-[10px] text-slate-400">Submitted: {f.date}</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-100">{f.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── DIGITAL SIGNATURES TAB ── */}
      {activeTab === "digital-sigs" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Digital Signatures & Approvals Center</h3>
          <div className="space-y-3">
            {[{ title: "Bonafide Certificate - Aarav Sharma", status: "Signed", date: "Today" },
              { title: "Teacher Contract - Mr. Suresh", status: "Pending Signature", date: "Yesterday" }].map((s, idx) => (
              <div key={idx} className="p-3.5 border border-slate-150 rounded-xl bg-slate-50/30 flex justify-between items-center text-xs">
                <div>
                  <span className="font-semibold text-slate-850 block">{s.title}</span>
                  <span className="text-[10px] text-slate-400">Trigger date: {s.date}</span>
                </div>
                <div className="flex gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(s.status)}`}>{s.status}</span>
                  {s.status === "Pending Signature" && (
                    <button onClick={() => alert("Principal digital sign applied")} className="px-2.5 py-0.5 bg-blue-600 text-white rounded text-[10px] font-bold hover:bg-blue-700 cursor-pointer">Sign Document</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── VERSION CONTROL TAB ── */}
      {activeTab === "version-control" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Document Version Audit Logs</h3>
          <div className="space-y-3">
            {[{ file: "School Rules Guidelines.pdf", version: "v2.4", updatedBy: "Principal Sharma", date: "2026-07-01" },
              { file: "Academic Syllabus CBSE Gr10.pdf", version: "v1.8", updatedBy: "Mrs. Kavitha", date: "2026-06-25" }].map((v, idx) => (
              <div key={idx} className="p-3 border border-slate-100 bg-slate-50/50 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{v.file}</span>
                  <span className="text-[10px] text-slate-400">Active Version: <strong className="text-blue-650">{v.version}</strong> · Edited by: {v.updatedBy}</span>
                </div>
                <span className="text-[10px] text-slate-450 font-semibold">{v.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── SECURE STORAGE TAB ── */}
      {activeTab === "secure-storage" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Secure Storage Encryption Keys</h3>
          <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-xs space-y-2 text-slate-700">
            <div className="font-bold text-slate-850">AES-256 System Encryption Status:</div>
            <p className="leading-relaxed">All uploaded documentation scans undergo automatic decryption on fetch request and encryption on write. Backups are synced to an offsite secure facility every 24 hours.</p>
          </div>
        </div>
      )}
    </div>
  );
}

function SDPPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "goals", label: "School Goals" },
    { id: "objectives", label: "Development Objectives" },
    { id: "action-plans", label: "Action Plans" },
    { id: "budget", label: "Budget Allocation" },
    { id: "milestones", label: "Milestone Tracking" },
    { id: "progress", label: "Progress Monitoring" },
    { id: "departments", label: "Department Responsibilities" },
    { id: "compliance", label: "Government Compliance" },
    { id: "ai-recommendations", label: "AI Progress Recommendations" },
    { id: "annual-review", label: "Annual Review" }
  ];

  const sdpStats = [
    { label: "Active Objectives", value: "8 Active", sub: "School expansion term", icon: ClipboardList, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Budget Utilization", value: "64.2%", sub: "₹42.5 Lakhs spent", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Milestones Reached", value: "12 / 16", sub: "On track for Term 1", icon: Star, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Compliance Index", value: "100%", sub: "CBSE & State rules met", icon: Shield, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const objectivesList = [
    { id: "OBJ-501", title: "Smart Classroom Digitalization", dept: "IT & Infrastructure", budget: "₹15 Lakhs", progress: 85, status: "On Track" },
    { id: "OBJ-502", title: "CBSE Pedagogical Training", dept: "Academic Board", budget: "₹4 Lakhs", progress: 92, status: "On Track" },
    { id: "OBJ-503", title: "Sports Complex Renovation", dept: "Facilities Management", budget: "₹25 Lakhs", progress: 45, status: "Delayed by 10%" }
  ];

  const getBadgeStyle = (status: string) => {
    if (status === "On Track" || status === "Completed" || status === "Met") {
      return "bg-emerald-50 text-emerald-700 border border-emerald-100";
    }
    if (status === "Delayed by 10%" || status === "Pending Review" || status === "In Progress") {
      return "bg-amber-50 text-amber-700 border border-amber-100";
    }
    return "bg-rose-50 text-rose-700 border border-rose-100";
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">School Development Plan (SDP) Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">Strategic school goals, budget allocations, milestone timelines, and government compliance indexes</p>
        </div>
        <button onClick={() => alert("SDP Report Exported")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer shrink-0">
          Export SDP Annual Report
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {sdpStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}><stat.icon size={18} className={stat.color} /></div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Development Objectives & Budgets</h3>
              <div className="space-y-4">
                {objectivesList.map((obj) => (
                  <div key={obj.id} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-800">{obj.title} <span className="text-[10px] text-slate-400 font-normal">({obj.dept})</span></span>
                      <span className="text-blue-600">{obj.budget} · {obj.progress}% Completed</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${obj.progress}%` }} />
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border inline-block ${getBadgeStyle(obj.status)}`}>{obj.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Progress Insights</h3>
              <div className="space-y-3">
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5"><Brain size={13} className="text-rose-700" /><span className="text-[10px] font-bold text-rose-700 uppercase">Construction Delay</span></div>
                  <p className="font-semibold text-rose-800 leading-relaxed">Sports Complex Renovation is 15 days behind milestone targets. Suggesting vendor allocation review.</p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5"><Brain size={13} className="text-blue-700" /><span className="text-[10px] font-bold text-blue-700 uppercase">Academics Target Reached</span></div>
                  <p className="font-semibold text-blue-800 leading-relaxed">Pedagogical training goals reached 92% compliance. Standard Term 1 milestones successfully closed.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SCHOOL GOALS TAB ── */}
      {activeTab === "goals" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Five-Year Strategic School Goals</h3>
          <div className="space-y-3">
            {[{ title: "100% Smart Boards integration in Class 8-12", target: "2027", progress: "85%" },
              { title: "Achieve NBA Academic Excellence Rating Index", target: "2028", progress: "60%" }].map((g, idx) => (
              <div key={idx} className="p-3.5 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{g.title}</span>
                  <span className="text-[10px] text-slate-400">Target Year: {g.target}</span>
                </div>
                <span className="font-bold text-blue-600">{g.progress} progress</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── DEVELOPMENT OBJECTIVES TAB ── */}
      {activeTab === "objectives" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Yearly Development Objectives</h3>
          <div className="space-y-3">
            {objectivesList.map(obj => (
              <div key={obj.id} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{obj.title}</span>
                  <span className="text-[10px] text-slate-400">Department: {obj.dept} · Budget: {obj.budget}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(obj.status)}`}>{obj.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── ACTION PLANS TAB ── */}
      {activeTab === "action-plans" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Action Plans & Executions</h3>
          <div className="space-y-3">
            {[{ title: "Procure 12 Smart Boards panels from vendor", obj: "Smart Classroom Digitalization", status: "Completed" },
              { title: "Conduct 4 digital pedagogy workshops for faculty", obj: "CBSE Pedagogical Training", status: "In Progress" }].map((a, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs font-semibold">
                <div>
                  <span className="text-slate-850 block">{a.title}</span>
                  <span className="text-[10px] text-slate-450 font-normal">Objective: {a.obj}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(a.status)}`}>{a.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── BUDGET ALLOCATION TAB ── */}
      {activeTab === "budget" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Capital Budget Allocation Ledger</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100">
                  {["Objective Code", "Target Area", "Allocated CapEx", "Utilized CapEx", "Remaining"].map(h => (
                    <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[{ code: "OBJ-501", title: "Smart Classroom digital boards", allocated: "₹15 Lakhs", utilized: "₹12 Lakhs", remaining: "₹3 Lakhs" },
                  { code: "OBJ-502", title: "Academic training workshops", allocated: "₹4 Lakhs", utilized: "₹3.8 Lakhs", remaining: "₹20,000" },
                  { code: "OBJ-503", title: "Sports Complex renovation", allocated: "₹25 Lakhs", utilized: "₹15 Lakhs", remaining: "₹10 Lakhs" }].map(b => (
                  <tr key={b.code} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-slate-450">{b.code}</td>
                    <td className="py-3 px-3 font-semibold text-slate-800">{b.title}</td>
                    <td className="py-3 px-3 text-slate-600">{b.allocated}</td>
                    <td className="py-3 px-3 text-emerald-600 font-bold">{b.utilized}</td>
                    <td className="py-3 px-3 text-blue-650 font-bold">{b.remaining}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── MILESTONE TRACKING TAB ── */}
      {activeTab === "milestones" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Milestone Progress Timelines</h3>
          <div className="space-y-4 text-xs font-semibold">
            {[{ title: "Phase 1: Smart Boards vendor deal finalized", date: "June 15, 2026", status: "Completed" },
              { title: "Phase 2: CBSE Pedagogical sessions completed", date: "July 20, 2026", status: "In Progress" },
              { title: "Phase 3: Civil construction at sports complex", date: "August 10, 2026", status: "Delayed by 10%" }].map((m, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center">
                <div>
                  <span className="text-slate-800 block">{m.title}</span>
                  <span className="text-[10px] text-slate-450 font-normal">Target Deadline: {m.date}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(m.status)}`}>{m.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── PROGRESS MONITORING TAB ── */}
      {activeTab === "progress" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">SDP Progress Milestones Status</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={[{ name: "IT Smart Rooms", Progress: 85 }, { name: "Faculty Training", Progress: 92 }, { name: "Sports Complex", Progress: 45 }]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="name" tick={{ fontSize: 10 }} /><YAxis domain={[0, 100]} tick={{ fontSize: 10 }} /><Tooltip />
              <Bar dataKey="Progress" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Progress Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* ── DEPARTMENT RESPONSIBILITIES TAB ── */}
      {activeTab === "departments" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Departmental Strategic Ownership</h3>
          <div className="space-y-3">
            {[{ dept: "IT & Infrastructure", owner: "Mr. Suresh (IT Lead)", role: "Smart Classroom integration" },
              { dept: "Academic Board", owner: "Mrs. Kavitha (Dean of Academics)", role: "CBSE compliance & teacher CPD workshops" }].map((d, idx) => (
              <div key={idx} className="p-3.5 border border-slate-100 bg-slate-50/50 rounded-xl text-xs space-y-1">
                <span className="font-bold text-slate-800 block">{d.dept}</span>
                <div className="text-[10px] text-slate-450">Owner: {d.owner} · Ownership Target: {d.role}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── GOVERNMENT COMPLIANCE TAB ── */}
      {activeTab === "compliance" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Government & CBSE Accreditation Index</h3>
          <div className="space-y-3">
            {[{ norm: "RTE (Right to Education) 25% seats filled", status: "Met" },
              { norm: "Safe School Transport CCTV cameras installation", status: "Met" },
              { norm: "Fire Safety NOC certification renewal", status: "Met" }].map((c, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-800">{c.norm}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-100">{c.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── AI RECOMMENDATIONS TAB ── */}
      {activeTab === "ai-recommendations" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Progress recommendations</h3>
            <div className="p-3.5 bg-blue-50 border border-blue-100 rounded-xl text-xs space-y-2 text-blue-800">
              <span className="font-bold block uppercase text-[9px]">Vendor reallocation recommendation</span>
              <p className="font-semibold leading-relaxed">Due to construction delays at the Sports Complex, AI recommends reallocating 15% of IT reserves to expedite contractor payments and complete renovation prior to the winter sports cycle.</p>
            </div>
          </div>
        </div>
      )}

      {/* ── ANNUAL REVIEW TAB ── */}
      {activeTab === "annual-review" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">SDP Annual Review Summary</h3>
          <div className="p-4 border border-slate-200 bg-slate-50/50 rounded-xl text-xs leading-relaxed space-y-2 text-slate-650">
            <strong className="text-slate-800 block text-xs">Principal's Evaluation Remarks (2026):</strong>
            <p>Overall compliance indexes remain stable at 100%. Budget utilization is slightly ahead of estimates but matches CBSE curriculum expansion timelines. Recommending board approval for Phase 2 implementation models.</p>
          </div>
        </div>
      )}
    </div>
  );
}

function SmartClassroomPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "allocation", label: "Classroom Allocation" },
    { id: "smart-board", label: "Smart Board Management" },
    { id: "content", label: "Digital Content" },
    { id: "schedules", label: "Classroom Schedules" },
    { id: "devices", label: "Device Monitoring" },
    { id: "attendance", label: "Classroom Attendance" },
    { id: "internet", label: "Internet Monitoring" },
    { id: "equipment", label: "Classroom Equipment" },
    { id: "analytics", label: "AI Usage Analytics" },
    { id: "reports", label: "Smart Reports" }
  ];

  const smartStats = [
    { label: "Active Classrooms", value: "32 Rooms", sub: "Fully integrated nodes", icon: Cpu, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Connected Devices", value: "148 Devices", sub: "Active smart boards & tablets", icon: CircleCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Internet Bandwidth", value: "185 Mbps", sub: "Avg speed per room block", icon: Globe, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "AI Usage Index", value: "94.2%", sub: "Digital content active", icon: Brain, color: "text-violet-600", bg: "bg-violet-50" }
  ];

  const classroomDevices = [
    { id: "DEV-601", name: "Interactive Smart Panel 75\"", room: "Classroom 101", status: "Online", bandwidth: "14 Mbps" },
    { id: "DEV-602", name: "Short Throw Smart Projector", room: "Classroom 204", status: "Offline - Lamp Warning", bandwidth: "0 Mbps" },
    { id: "DEV-603", name: "Classroom Node Router", room: "Classroom 302", status: "Online", bandwidth: "45 Mbps" }
  ];

  const getBadgeStyle = (status: string) => {
    if (status === "Online" || status === "Operational" || status === "Active") {
      return "bg-emerald-50 text-emerald-700 border border-emerald-100";
    }
    if (status === "Offline - Lamp Warning" || status === "Warning" || status === "Pending") {
      return "bg-amber-50 text-amber-700 border border-amber-100";
    }
    return "bg-rose-50 text-rose-700 border border-rose-100";
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Smart Classroom Management Console</h1>
          <p className="text-sm text-slate-400 mt-0.5">Interactive smart boards status, digital content streams, classroom allocations, and real-time network monitoring</p>
        </div>
        <button onClick={() => alert("Smart reports exported")} className="px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer shrink-0">
          Export Smart Reports
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {smartStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-lg shrink-0`}><stat.icon size={18} className={stat.color} /></div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Smart Nodes & Devices</h3>
              <div className="space-y-3 text-xs">
                {classroomDevices.map(d => (
                  <div key={d.id} className="p-3.5 border border-slate-150 rounded-xl bg-slate-50/50 flex justify-between items-center">
                    <div>
                      <span className="font-bold text-slate-800 block">{d.name} ({d.room})</span>
                      <span className="text-[10px] text-slate-405">Node Bandwidth consumption: {d.bandwidth}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(d.status)}`}>{d.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Analytics Insights</h3>
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-xs space-y-1.5 text-blue-800">
                <div className="flex items-center gap-1.5"><Brain size={13} className="text-blue-700" /><span className="text-[9px] font-bold text-blue-700 uppercase">Usage Optimization</span></div>
                <p className="font-semibold leading-relaxed">Classroom 302 smart board is active 6.5 hours/day. Recommending auto-sleep trigger after 15 mins of idle status.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── CLASSROOM ALLOCATION TAB ── */}
      {activeTab === "allocation" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Smart Room Allocations</h3>
          <div className="space-y-3">
            {[{ room: "Classroom 101", allocation: "Grade 10-A (Mathematics)", board: "Active" },
              { room: "Classroom 102", allocation: "Grade 10-B (Physics Science)", board: "Active" }].map((a, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{a.room} Allocation</span>
                  <span className="text-[10px] text-slate-400">Class assigned: {a.allocation}</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-100">{a.board}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── SMART BOARD MANAGEMENT TAB ── */}
      {activeTab === "smart-board" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Smart Board Screen Control</h3>
          <div className="space-y-3 text-xs font-semibold">
            {[{ name: "Smart Panel Gr10", status: "Online", screen: "Mirroring Active" },
              { name: "Smart Panel Gr9", status: "Offline", screen: "Standby Mode" }].map((b, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center">
                <div>
                  <span className="text-slate-850 block">{b.name}</span>
                  <span className="text-[10px] text-slate-450 font-normal">Active State: {b.screen}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(b.status)}`}>{b.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── DIGITAL CONTENT TAB ── */}
      {activeTab === "content" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">CBSE Digital Content Library</h3>
          <div className="space-y-3">
            {[{ title: "Trigonometric Formulations Interactive Slides", subject: "Mathematics" },
              { title: "Quantum Physics Atoms Theory 3D Model Pack", subject: "Physics" }].map((c, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{c.title}</span>
                  <span className="text-[10px] text-slate-400">Subject: {c.subject}</span>
                </div>
                <button onClick={() => alert("Streaming content to all classrooms smart boards")} className="px-3 py-1 bg-blue-600 text-white rounded font-bold text-[10px] cursor-pointer hover:bg-blue-700">Cast Screen</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CLASSROOM SCHEDULES TAB ── */}
      {activeTab === "schedules" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Smart Rooms Broadcast Schedules</h3>
          <div className="space-y-3 text-xs">
            {[{ room: "Classroom 101", slot: "09:00 AM - 10:00 AM", task: "Interactive Mathematics Quiz" }].map((s, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-800 block">{s.room} - {s.task}</span>
                  <span className="text-[10px] text-slate-450">Session Time: {s.slot}</span>
                </div>
                <span className="text-[10px] font-bold text-blue-600">Active Block</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── DEVICE MONITORING TAB ── */}
      {activeTab === "devices" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Device Node Monitor</h3>
          <div className="space-y-3">
            {classroomDevices.map(d => (
              <div key={d.id} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{d.name}</span>
                  <span className="text-[10px] text-slate-400">Node ID: {d.id} · Location: {d.room}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(d.status)}`}>{d.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CLASSROOM ATTENDANCE TAB ── */}
      {activeTab === "attendance" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Smart attendance trackers</h3>
          <div className="space-y-3">
            {[{ room: "Classroom 101", enrolled: 40, active: 38 },
              { room: "Classroom 102", enrolled: 35, active: 34 }].map((a, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{a.room} RFID Lock</span>
                  <span className="text-[10px] text-slate-400">Total Enrolled students: {a.enrolled}</span>
                </div>
                <span className="font-bold text-emerald-600">{a.active} Present Today</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── INTERNET MONITORING TAB ── */}
      {activeTab === "internet" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Internet Bandwidth & Firewall Monitors</h3>
          <div className="space-y-3">
            {[{ block: "Main Academic Block (Block A)", speed: "185 Mbps", status: "Firewall Active" },
              { block: "Secondary Block (Block B)", speed: "94 Mbps", status: "Firewall Active" }].map((i, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{i.block} gateway</span>
                  <span className="text-[10px] text-slate-400">Current network speed: {i.speed}</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-100">{i.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CLASSROOM EQUIPMENT TAB ── */}
      {activeTab === "equipment" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Active Smart Accessories</h3>
          <div className="space-y-3">
            {[{ item: "Digital Audio Speakers Pack", status: "Operational" },
              { item: "Teacher Wireless Clip Mic", status: "Operational" }].map((eq, idx) => (
              <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50/30 flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-800">{eq.item}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-100">{eq.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── AI USAGE ANALYTICS TAB ── */}
      {activeTab === "analytics" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">AI Smart Classroom Content Usage %</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={[{ name: "Classroom 101", Usage: 94 }, { name: "Classroom 102", Usage: 88 }, { name: "Classroom 204", Usage: 45 }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="name" tick={{ fontSize: 10 }} /><YAxis domain={[0, 100]} tick={{ fontSize: 10 }} /><Tooltip />
                <Bar dataKey="Usage" fill="#4F46E5" radius={[4, 4, 0, 0]} name="Interactive Screen usage %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── SMART REPORTS TAB ── */}
      {activeTab === "reports" && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3">Digital Classroom Utilization Reports</h3>
          <div className="p-4 border border-slate-150 rounded-xl bg-slate-50/50 text-xs space-y-2">
            <span className="font-bold text-slate-800 block">Weekly Interactive Content & Bandwidth Audits Summary</span>
            <button onClick={() => alert("Utilization reports exported")} className="px-3.5 py-1.5 bg-blue-600 text-white rounded font-bold cursor-pointer hover:bg-blue-700">Export Analytics Pack</button>
          </div>
        </div>
      )}
    </div>
  );
}

// â”€â”€â”€ Placeholder Page â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function PlaceholderPage({ title, description, icon: Icon }: { title: string; description: string; icon: React.ComponentType<{ size?: number; className?: string }> }) {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] space-y-4">
      <div className="w-16 h-16 bg-[#EFF6FF] rounded-2xl flex items-center justify-center">
        <Icon size={28} className="text-[#2563EB]" />
      </div>
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: "Poppins, sans-serif" }}>{title}</h2>
        <p className="text-sm text-[#64748B] mt-1 max-w-xs">{description}</p>
      </div>
      <button className="px-4 py-2 bg-[#2563EB] text-white text-sm rounded-lg hover:bg-[#1D4ED8] transition-colors">
        Open Module
      </button>
    </div>
  );
}

// â”€â”€â”€ Sidebar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

// â”€â”€â”€ Sidebar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function Sidebar({ active, setActive, collapsed: isCollapsed, setCollapsed: setIsCollapsed, selectedRole, onLogout }: {
  active: string;
  setActive: (id: string) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  selectedRole?: string;
  onLogout?: () => void;
}) {
  const [hovering, setHovering] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({ students: true, teachers: true, academics: true, exams: true, attendance: true, hr: true, transport: true, infrastructure: true, library: true, laboratory: true, sports: true, health: true });

  const isExpanded = !isCollapsed || hovering;

  const toggleSubmenu = (itemId: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const isActive = (itemId: string) => active === itemId;

  return (
    <aside
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className="fixed inset-y-0 left-0 z-50 lg:relative flex flex-col h-full bg-white border-r border-slate-200 select-none shrink-0"
      style={{
        width: isExpanded ? "260px" : "72px",
        transition: "width 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)",
        willChange: "width",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.03)",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Header / Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-100 min-h-[72px]">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 hover:scale-105">
          <GraduationCap size={18} color="white" />
        </div>
        <div 
          className="flex flex-col transition-all duration-200"
          style={{
            opacity: isExpanded ? 1 : 0,
            width: isExpanded ? "auto" : 0,
            overflow: "hidden",
            whiteSpace: "nowrap"
          }}
        >
          <span className="text-slate-800 font-bold text-sm tracking-tight leading-none">
            School Monitor
          </span>
          <span className="text-[10px] text-slate-400 font-medium mt-1 leading-none">
            AI-Powered System
          </span>
        </div>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-4 scrollbar-none">
        {navGroups
          .filter((group) => {
            return group.items.some(item => hasPermission(selectedRole || "Principal", item.id, "view"));
          })
          .map((group) => (
            <div key={group.label} className="space-y-1">
              <div 
                className="px-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-1.5 transition-all duration-200"
                style={{
                  opacity: isExpanded ? 1 : 0,
                  height: isExpanded ? "auto" : 0,
                  overflow: "hidden"
                }}
              >
                {group.label}
              </div>
 
            {group.items
              .filter((item: any) => {
                return hasPermission(selectedRole || "Principal", item.id, "view");
              })
              .map((item: any) => {
                const activeItem = isActive(item.id);
                const isSubExpanded = !!expandedItems[item.id];
              return (
                <div key={item.id} className="space-y-0.5">
                  <button
                    onClick={() => {
                      setActive(item.id);
                      if (item.children) {
                        toggleSubmenu(item.id);
                      } else {
                        // Collapse all submenus when navigating to a non-submenu route
                        setExpandedItems({});
                      }
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-150 text-left cursor-pointer ${
                      activeItem
                        ? "bg-blue-50/70 text-blue-600 font-semibold"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`shrink-0 transition-colors ${activeItem ? "text-blue-600" : "text-slate-400"}`}>
                        <item.icon size={18} />
                      </div>

                      <span 
                        className="text-xs tracking-wide flex-1 transition-all duration-200"
                        style={{
                          opacity: isExpanded ? 1 : 0,
                          width: isExpanded ? "auto" : 0,
                          overflow: "hidden",
                          whiteSpace: "nowrap"
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                  </button>

                  {/* Submenu rendering */}
                  {item.children && isExpanded && isSubExpanded && (
                    <div className="pl-6 ml-3.5 border-l border-slate-200 py-1 space-y-1.5 mt-1">
                      {item.children.map((sub: any, idx: number) => {
                        return (
                          <button
                            key={idx}
                            onClick={() => {
                              setActive(item.id);
                              const eventName = item.id === "students" 
                                ? "student-tab-change" 
                                : item.id === "academics" 
                                  ? "academic-tab-change" 
                                  : item.id === "exams"
                                    ? "exam-tab-change"
                                    : item.id === "attendance"
                                      ? "attendance-tab-change"
                                      : item.id === "hr"
                                        ? "hr-tab-change"
                                        : item.id === "transport"
                                          ? "transport-tab-change"
                                          : item.id === "infrastructure"
                                            ? "infra-tab-change"
                                            : item.id === "library"
                                              ? "library-tab-change"
                                              : item.id === "laboratory"
                                                ? "lab-tab-change"
                                                : item.id === "sports"
                                                  ? "sports-tab-change"
                                                  : item.id === "health"
                                                    ? "health-tab-change"
                                                    : "teacher-tab-change";
                              window.dispatchEvent(new CustomEvent(eventName, { detail: sub.subId }));
                            }}
                            className="w-full text-left px-3 py-1.5 text-xs text-slate-600 hover:text-blue-600 hover:bg-blue-50/50 rounded-lg transition-all block cursor-pointer font-medium"
                          >
                            {sub.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer User Info */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/40 min-h-[72px] flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold shrink-0">
            PS
          </div>
          <div 
            className="flex flex-col min-w-0 transition-all duration-200 ml-1"
            style={{
              opacity: isExpanded ? 1 : 0,
              width: isExpanded ? "auto" : 0,
              overflow: "hidden",
              whiteSpace: "nowrap"
            }}
          >
            <span className="text-xs font-semibold text-slate-800 truncate leading-none">
              {selectedRole === "Teacher" ? "Kavitha T." : "Principal Sharma"}
            </span>
            <span className="text-[10px] text-slate-400 truncate mt-1 leading-none">
              {selectedRole === "Teacher" ? "Faculty Teacher" : "Administrator"}
            </span>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="text-slate-400 hover:text-red-500 transition-all duration-200 p-1.5 rounded-lg hover:bg-slate-100 shrink-0 cursor-pointer"
          style={{
            opacity: isExpanded ? 1 : 0,
            width: isExpanded ? "auto" : 0,
            overflow: "hidden"
          }}
          title="Log Out"
        >
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
}

// â”€â”€â”€ Header â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function Header({ 
  activeLabel, 
  onProfileClick, 
  selectedRole 
}: { 
  activeLabel: string; 
  onProfileClick: () => void; 
  selectedRole: string; 
}) {
  const isTeacher = selectedRole === "Teacher";
  const name = isTeacher ? "Mrs. Kavitha" : "Principal Sharma";
  const roleLabel = isTeacher ? "Faculty Teacher" : "Administrator";
  const avatarUrl = isTeacher ? "/teacher_kavitha.png" : "/principal_sharma.png";

  return (
    <header className="h-[60px] bg-white border-b border-[#E2E8F0] flex items-center justify-between px-6 flex-shrink-0">
      <div>
        <h1 className="text-base font-semibold text-[#0F172A]">{activeLabel}</h1>
        <p className="text-xs text-[#94A3B8] font-mono">Sunrise Public School Â· CBSE Â· Est. 1998</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input
            placeholder="Search modules, studentsâ€¦"
            className="pl-8 pr-4 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] focus:outline-none focus:border-[#2563EB] w-56 text-[#374151] placeholder:text-[#94A3B8]"
          />
        </div>
        <button className="relative p-2 rounded-lg border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] transition-colors">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full border border-white" />
        </button>
        <button className="p-2 rounded-lg border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] transition-colors">
          <RefreshCw size={16} />
        </button>
        <div 
          onClick={onProfileClick} 
          className="flex items-center gap-2.5 pl-3 border-l border-[#E2E8F0] cursor-pointer hover:opacity-80 transition-opacity"
          title="View Profile Details"
        >
          <img 
            src={avatarUrl} 
            alt={name} 
            className="w-8 h-8 rounded-full object-cover border border-slate-150 shadow-sm shrink-0"
          />
          <div>
            <div className="text-xs font-semibold text-[#0F172A]">{name}</div>
            <div className="text-xs text-[#94A3B8]">{roleLabel}</div>
          </div>
          <ChevronDown size={14} className="text-[#94A3B8]" />
        </div>
      </div>
    </header>
  );
}

// â”€â”€â”€ Principal Profile Page â”€â”€â”€
function PrincipalProfilePage({ selectedRole }: { selectedRole: string }) {
  const [activeTab, setActiveTab] = useState("personal");

  const data = selectedRole === "Teacher" ? {
    name: "Mrs. Kavitha",
    role: "Mathematics Faculty Specialist",
    roleTag: "Teacher",
    avatarText: "KT",
    avatarUrl: "/teacher_kavitha.png",
    email: "kavitha@school.edu",
    phone: "+91 98765 43210",
    empId: "EMP-2026-042",
    teacherId: "TCH-2026-001",
    gender: "Female",
    dob: "24-Aug-1988",
    address: "456 Science Enclave, Noida",
    emergencyContact: "Mr. Rajesh T. (+91 98765 43211)",
    qualification: "M.Sc. in Mathematics, B.Ed.",
    certifications: "CBSE Math Educator, Digital Boards Pedagogy Certificate",
    experience: "8 Years",
    specialization: "Mathematics & Statistics",
    dept: "Science & Math",
    joining: "12-Jun-2018",
    empType: "Full-Time Permanent",
    documents: [
      { name: "Resume_Kavitha.pdf", status: "VERIFIED" },
      { name: "MSc_Mathematics_Degree.pdf", status: "VERIFIED" },
      { name: "BEd_Degree_Certificate.pdf", status: "VERIFIED" },
      { name: "ID_Proof_Aadhaar.pdf", status: "VERIFIED" },
      { name: "Police_Verification.pdf", status: "VERIFIED" },
      { name: "Medical_Certificate.pdf", status: "VERIFIED" }
    ]
  } : {
    name: "Principal Sharma",
    role: "Principal & Director",
    roleTag: "Administrator",
    avatarText: "PS",
    avatarUrl: "/principal_sharma.png",
    email: "principal@school.edu",
    phone: "+91 98765 43210",
    empId: "EMP-2026-001",
    teacherId: "TCH-2026-001",
    gender: "Male",
    dob: "12-May-1980",
    address: "123 Academic Enclave, Sector 62, Noida",
    emergencyContact: "Mrs. Sharma (+91 98765 43219)",
    qualification: "Ph.D. in Education Management, M.Sc.",
    certifications: "CBSE Leadership, Harvard Principal Academy",
    experience: "18+ Years",
    specialization: "Educational Leadership",
    dept: "Administration",
    joining: "15-Jun-2015",
    empType: "Full-Time Permanent",
    documents: [
      { name: "Resume_Principal.pdf", status: "VERIFIED" },
      { name: "Degree_Certificates.pdf", status: "VERIFIED" },
      { name: "ID_Proof_Aadhaar.pdf", status: "VERIFIED" },
      { name: "Police_Verification.pdf", status: "VERIFIED" },
      { name: "Medical_Certificate.pdf", status: "VERIFIED" },
      { name: "Contract_Agreement.pdf", status: "VERIFIED" }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Profile Header Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <img 
            src={data.avatarUrl} 
            alt={data.name} 
            className="w-16 h-16 rounded-full object-cover border border-slate-150 shadow-sm shrink-0"
          />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-slate-800">{data.name}</h2>
              <span className="text-[10px] bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">{data.roleTag}</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-mono">{data.role} Â· Sunrise Public School</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-xl p-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1.5 shadow-sm">
          {[
            { id: "personal", label: "Personal Information" },
            { id: "professional", label: "Professional Information" },
            { id: "documents", label: "Documents" },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2.5 text-xs font-bold text-left rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-655 hover:bg-slate-100 hover:text-slate-800"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Details Panel */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-6 shadow-sm min-h-[400px]">
          {activeTab === "personal" && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 border-b pb-2 text-sm">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Employee ID</span>
                  <strong className="text-slate-800 font-mono">{data.empId}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Teacher ID</span>
                  <strong className="text-slate-800 font-mono">{data.teacherId}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center md:col-span-2">
                  <span className="text-slate-400 font-semibold">Full Legal Name</span>
                  <strong className="text-slate-800">{data.name}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Gender</span>
                  <strong className="text-slate-800">{data.gender}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Date of Birth</span>
                  <strong className="text-slate-800">{data.dob}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center md:col-span-2">
                  <span className="text-slate-400 font-semibold">Contact Details</span>
                  <strong className="text-slate-800">{data.phone} Â· {data.email}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center md:col-span-2">
                  <span className="text-slate-400 font-semibold">Address</span>
                  <strong className="text-slate-800">{data.address}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center md:col-span-2">
                  <span className="text-slate-400 font-semibold">Emergency Contact</span>
                  <strong className="text-slate-800">{data.emergencyContact}</strong>
                </div>
              </div>
            </div>
          )}

          {activeTab === "professional" && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 border-b pb-2 text-sm">Professional Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center md:col-span-2">
                  <span className="text-slate-400 font-semibold">Qualification</span>
                  <strong className="text-slate-800">{data.qualification}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center md:col-span-2">
                  <span className="text-slate-400 font-semibold">Certifications</span>
                  <strong className="text-slate-800">{data.certifications}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Experience</span>
                  <strong className="text-slate-800">{data.experience}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Subject Specialization</span>
                  <strong className="text-slate-800">{data.specialization}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Department</span>
                  <strong className="text-slate-800">{data.dept}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Designation</span>
                  <strong className="text-slate-800">{data.role}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Joining Date</span>
                  <strong className="text-slate-800">{data.joining}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                  <span className="text-slate-400 font-semibold">Employment Type</span>
                  <strong className="text-slate-800">{data.empType}</strong>
                </div>
              </div>
            </div>
          )}

          {activeTab === "documents" && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 border-b pb-2 text-sm">Documents</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex justify-between items-center">
                  <span className="font-medium text-slate-700">ðŸ“„ Medical_Certificate.pdf</span>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">VERIFIED</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex justify-between items-center">
                  <span className="font-medium text-slate-700">ðŸ“„ Contract_Agreement.pdf</span>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">VERIFIED</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// â”€â”€â”€ Root â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedRole, setSelectedRole] = useState("Principal");
  const [email, setEmail] = useState("dr.sharma@bits.ac.in");
  const [password, setPassword] = useState("â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢");
  const [showPassword, setShowPassword] = useState(false);
  const [activeId, setActiveId] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(true);

  const roles = [
    { id: "Principal", title: "Principal", desc: "has access to all 19 modules" },
    { id: "Teacher", title: "Teacher", desc: "has access to Teacher Performance Monitoring" },
    { id: "Student", title: "Student", desc: "has access to Academics, Homework, Exams, Calendar" },
    { id: "Parent", title: "Parent", desc: "has access to Parent Communication Portal" },
    { id: "GovOfficer", title: "Government Officer", desc: "has access to Government Scheme Tracking" }
  ];

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
    if (roleId === "Principal") {
      setEmail("dr.sharma@bits.ac.in");
    } else if (roleId === "Teacher") {
      setEmail("kavitha.t@school.edu");
    } else if (roleId === "Student") {
      setEmail("priya.s@student.edu");
    } else if (roleId === "Parent") {
      setEmail("parent.sharma@gmail.com");
    } else if (roleId === "GovOfficer") {
      setEmail("compliance.officer@gov.in");
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    const getRoleMeta = (id: string) => {
      switch (id) {
        case "Principal":
          return { icon: Shield, color: "text-[#10B981]", bg: "bg-[#ECFDF5]" };
        case "Teacher":
          return { icon: GraduationCap, color: "text-[#10B981]", bg: "bg-[#ECFDF5]" };
        case "Student":
          return { icon: BookOpen, color: "text-[#10B981]", bg: "bg-[#ECFDF5]" };
        case "Parent":
          return { icon: MessageSquare, color: "text-[#10B981]", bg: "bg-[#ECFDF5]" };
        case "GovOfficer":
          return { icon: Activity, color: "text-[#10B981]", bg: "bg-[#ECFDF5]" };
        default:
          return { icon: Users, color: "text-slate-600", bg: "bg-slate-100" };
      }
    };

    return (
      <div className="flex h-screen w-screen font-sans bg-white" style={{ fontFamily: "Inter, sans-serif" }}>
        {/* Left side: Hero Panel */}
        <div className="hidden lg:flex flex-col justify-between w-[50%] p-14 bg-white relative shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
              <GraduationCap size={20} color="white" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900">School Monitor</span>
              <p className="text-[10px] text-slate-400 font-medium">Enterprise Management System</p>
            </div>
          </div>

          <div className="space-y-5 my-auto">
            <h1 className="text-5xl font-extrabold tracking-tight leading-[1.15] max-w-lg text-slate-900">
              AI-Powered <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 font-black">
                School Command Center
              </span>
            </h1>
            <p className="text-sm text-slate-500 max-w-md leading-relaxed">
              Consolidating student life-cycles, workloads, safety metrics, and performance analytics into a unified command dashboard.
            </p>



            {/* KPI Cards Grid (2x2) */}
            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="py-8 px-6 bg-slate-50 border border-slate-100 rounded-2xl text-left flex flex-col justify-center min-h-[120px]">
                <div className="text-4xl font-black text-blue-500">186</div>
                <div className="text-sm text-slate-400 font-medium mt-2">Total Teachers</div>
              </div>
              <div className="py-8 px-6 bg-slate-50 border border-slate-100 rounded-2xl text-left flex flex-col justify-center min-h-[120px]">
                <div className="text-4xl font-black text-blue-500">4,820</div>
                <div className="text-sm text-slate-400 font-medium mt-2">Enrolled Students</div>
              </div>
              <div className="py-8 px-6 bg-slate-50 border border-slate-100 rounded-2xl text-left flex flex-col justify-center min-h-[120px]">
                <div className="text-4xl font-black text-blue-500">93.5%</div>
                <div className="text-sm text-slate-400 font-medium mt-2">Avg Attendance</div>
              </div>
              <div className="py-8 px-6 bg-slate-50 border border-slate-100 rounded-2xl text-left flex flex-col justify-center min-h-[120px]">
                <div className="text-4xl font-black text-blue-500">96%</div>
                <div className="text-sm text-slate-400 font-medium mt-2">Compliance Rating</div>
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-400">
            Â© 2026 School Monitor Inc. All rights reserved.
          </div>
        </div>

        {/* Subtle vertical divider */}
        <div className="hidden lg:block w-px bg-slate-100 self-stretch" />

        {/* Right side: Login Panel */}
        <div className="flex-1 bg-white flex flex-col justify-center p-8 md:p-12 overflow-y-auto h-full">
          <div className="w-full max-w-[420px] mx-auto space-y-6">

            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back</h2>
              <p className="text-sm text-slate-500 mt-1">Sign in to your account</p>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Select Role Profile</span>
              <div className="flex flex-nowrap gap-1.5 overflow-x-auto">
                {roles.map((role) => {
                  const isSelected = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => handleRoleSelect(role.id)}
                      className={`px-3 py-1.5 text-[11px] font-semibold rounded-full border transition-all duration-200 cursor-pointer select-none whitespace-nowrap shrink-0 ${
                        isSelected
                          ? "border-blue-500 bg-blue-50 text-blue-600 shadow-sm"
                          : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                      }`}
                    >
                      {role.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="flex flex-col">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 text-xs text-slate-800 border border-slate-100 bg-white rounded-xl outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 shadow-sm transition-all w-full font-medium"
                  required
                />
              </div>

              <div className="flex flex-col relative">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
                <div className="relative w-full">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="px-4 py-3 pr-14 text-xs text-slate-800 border border-slate-100 bg-white rounded-xl outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 shadow-sm transition-all w-full font-medium font-mono"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <span className="text-[9px] font-bold select-none tracking-wider">{showPassword ? "HIDE" : "SHOW"}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" defaultChecked className="rounded text-blue-500 border-slate-300 w-3.5 h-3.5 cursor-pointer" />
                  <span className="text-xs font-semibold text-slate-500">Remember me</span>
                </label>
                <a href="#forgot" className="text-xs font-semibold text-blue-500 hover:underline">Forgot password?</a>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-md text-center"
                >
                  Sign In as {roles.find(r => r.id === selectedRole)?.title}
                </button>
              </div>

              <div className="text-center text-[10px] text-slate-400 font-medium pt-1 select-none">
                Demo credentials pre-filled. Click Sign In to explore.
              </div>
            </form>

          </div>
        </div>
      </div>
    );
  }

  const allItems = navGroups.flatMap((g) => g.items);
  const activeItem = allItems.find((i) => i.id === activeId);
  const activeLabel = activeItem?.label ?? "Dashboard";

  const pageMap: Record<string, React.ReactNode> = {
    dashboard: <DashboardPage />,
    analytics: <AIAnalyticsPage />,
    students: <StudentsPage />,
    attendance: <AttendancePage />,
    teachers: <TeachersPage selectedRole={selectedRole} />,
    academics: <AcademicsPage />,
    homework_track: <HomeworkPage />,
    exams: <ExamsPage />,
    communication: <ParentPortalPage />,
    calendar_events: <SchoolCalendarPage />,
    documents: <DocumentsPage />,
    hr: <HRPage />,
    transport: <TransportPage />,
    finance: <FinancePage />,
    mobile_app: <PlaceholderPage title="Mobile App for All Users" description="App settings, push notifications, and app updates." icon={Globe} />,
    sdp: <SDPPage />,
    infrastructure: <InfrastructurePage />,
    smart_classroom: <SmartClassroomPage />,
    facilities: <LibraryLabPage />,
    sports: <SportsPage selectedRole={selectedRole} />,
    health: <HealthPage selectedRole={selectedRole} />,
    gov_schemes: <GovSchemesPage selectedRole={selectedRole} />,
    csr: <CSRPage selectedRole={selectedRole} />,
    reports: <AnnualReportsPage selectedRole={selectedRole} />,
  };

  const defaultPage = selectedRole === "Teacher" ? <TeachersPage selectedRole={selectedRole} /> : selectedRole === "Student" ? <AcademicsPage /> : <DashboardPage />;

  const getActiveLabel = () => {
    if (activeId === "profile") return "My Profile";
    if (activeId === "dashboard") {
      if (selectedRole === "Teacher") return "Teacher Performance Monitoring";
      if (selectedRole === "Student") return "Academic Progress Tracking";
    }
    return activeLabel;
  };

  const getPageContent = () => {
    if (activeId === "profile") return <PrincipalProfilePage selectedRole={selectedRole} />;
    if (activeId === "dashboard") {
      if (selectedRole === "Teacher") return <TeachersPage selectedRole={selectedRole} />;
      if (selectedRole === "Student") return <AcademicsPage />;
    }
    return pageMap[activeId] ?? defaultPage;
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F1F5F9]" style={{ fontFamily: "Inter, sans-serif" }}>
      <Sidebar active={activeId} setActive={setActiveId} collapsed={collapsed} setCollapsed={setCollapsed} selectedRole={selectedRole} onLogout={() => setIsAuthenticated(false)} />
      <div className="flex flex-col flex-1 overflow-hidden min-w-0">
        <Header activeLabel={getActiveLabel()} onProfileClick={() => setActiveId("profile")} selectedRole={selectedRole} />
        <main className="flex-1 overflow-y-auto p-6">
          {getPageContent()}
        </main>
      </div>
    </div>
  );
}
