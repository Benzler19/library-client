// routes.jsx
import React from "react"
const routes = [
  { path: "/upload", key: "อัปโหลด", name: "อัปโหลด", component: React.lazy(() => import("./views/upload")) },
  { path: "/e-learning", key: "สื่อ", name: "สื่อ", component: React.lazy(() => import("./views/e-learning")) },
  { path: "/book", key: "หนังสือ", name: "หนังสือ", component: React.lazy(() => import("./views/book")) },
  { path: "/permission", key: "สิทธิ์", name: "สิทธิ์", component: React.lazy(() => import("./views/permission")) },
  { path: "/member", key: "สมาชิก", name: "สมาชิก", component: React.lazy(() => import("./views/member")) },
  { path: "/case", key: "ชั้นหนังสือ", name: "ชั้นหนังสือ", component: React.lazy(() => import("./views/case")) },
  { path: "/permission", key: "ประเภทการใช้งาน", name: "ประเภทการใช้งาน", component: React.lazy(() => import("./views/permission")) },
  { path: "/borrow-list", key: "รายการยืม-คืน", name: "รายการยืม-คืน", component: React.lazy(() => import("./views/borrow-list")) },
  { path: "/borrow", key: "ยืม-คืน", name: "ยืม-คืน", component: React.lazy(() => import("./views/borrow")) },
  { path: "/book-case", key: "ตู้หนังสือ", name: "ตู้หนังสือ", component: React.lazy(() => import("./views/book-case")) },
  { path: "/student", key: "นักเรียน", name: "นักเรียน", component: React.lazy(() => import("./views/student")) },
  { path: "/", key: "หน้าหลัก", name: "หน้าหลัก", exact: true, component: React.lazy(() => import("./views/home")) },
  { path: "/barcode", key: "บาร์โค้ด", name: "บาร์โค้ด", exact: true, component: React.lazy(() => import("./views/barcode")) },
]
export default routes
