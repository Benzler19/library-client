import React, { useState } from "react"
import { Dialog, Button } from "primereact"
import { Calendar } from "primereact/calendar"
import { CalendarThai } from "../../../components/customComponent"
import { BorrowModel } from "../../../models"
import ExcelJS from "exceljs"
import { saveAs } from "file-saver"
const borrow_model = new BorrowModel()
// const translate = translater.modal[language]
const ExportModal = ({ isShow, onClose }) => {
  const formattedDate = (date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
  }
  const [state, setState] = useState({
    fee: 0,
    start_date: formattedDate(new Date()),
    end_date: formattedDate(new Date()),
    loading: false,
  })
  CalendarThai()
  const handleClose = () => onClose()

  const formatDate = (data) => {
    let date = new Date(data).toLocaleDateString("th-TH")
    return date
  }
  const formatIsActive = (data) => {
    return data == 2 ? "คืน" : "ยังไม่คืน"
  }

  const exportExcel = async (data) => {
    const borrow = await borrow_model.getReportBorrowBy({ start_date: state.start_date, end_date: state.end_date })
    const workbook = new ExcelJS.Workbook()
    const worksheet = workbook.addWorksheet("Sheet1")
    //row1
    worksheet.mergeCells("A1:H1")
    worksheet.getCell("A1").value = `สรุปการยืม-คืนหนังสือของสมาชิก`
    worksheet.getCell("A1").alignment = { horizontal: "center", vertical: "middle" }
    worksheet.getCell("A1").font = { bold: true }
    worksheet.getRow(1).height = 30
    //row2
    worksheet.mergeCells("A2:C2")
    //row3 header
    const headerRow = worksheet.addRow([
      "ลำดับ",
      "รหัสสมาชิก",
      "ชื่อ-นามสกุล",
      "เลขทะเบียนหนังสือ",
      "ชื่อหนังสือ",
      "จำนวน",
      "วันที่ยืม",
      "สถานะการยืม",
    ])
    worksheet.getRow(headerRow.number).height = 30
    //table
    borrow.data?.forEach((borrow, index) => {
      worksheet.addRow([
        index + 1,
        borrow.member_id ?? "-",
        borrow.name ?? "-",
        borrow.registration_number ?? "-",
        borrow.book_name ?? "-",
        borrow.quantity ?? "-",
        formatDate(borrow.borrow_date) ?? "-",
        formatIsActive(borrow.status_borrow) ?? "-",
      ])
    })

    worksheet.eachRow({ includeEmpty: true }, (row, rowNumber) => {
      row.eachCell({ includeEmpty: true }, (cell) => {
        if (rowNumber > 2) {
          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          }
        }
        if (rowNumber === 3) {
          cell.font = { bold: true }
        }
        cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true }
      })
    })

    worksheet.columns = [
      { width: 15 }, // A
      { width: 40 }, // B
      { width: 25 }, // C
      { width: 25 }, // D
      { width: 25 }, // E
      { width: 25 }, // F
      { width: 40 }, // G
      { width: 25 }, // H
    ]

    const buffer = await workbook.xlsx.writeBuffer()
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })
    saveAs(blob, `สรุปการยืม-คืนหนังสือของสมาชิก.xlsx`)
    setState({ ...state, loading: false })
    handleClose()
  }
  return (
    <div>
      <Dialog header={"เลือกช่วงเวลาในการส่งออก"} className="w-[50vh]" visible={isShow} onHide={() => handleClose()} draggable={false}>
        <div className="flex flex-col gap-1">
          <Calendar
            locale="th"
            value={new Date(state.start_date)}
            onChange={(e) => setState({ ...state, start_date: formattedDate(e.target.value) })}
            maxDate={new Date(state.end_date)}
          />
          <label>ถึง</label>
          <Calendar
            locale="th"
            value={new Date(state.end_date)}
            onChange={(e) => setState({ ...state, end_date: formattedDate(e.target.value) })}
            minDate={new Date(state.start_date)}
          />
          <Button
            label="ดาวน์โหลดรายงาน"
            loading={state.loading}
            outlined
            onClick={() => {
              setState({ ...state, loading: true })
              exportExcel()
            }}
          />
        </div>
      </Dialog>
    </div>
  )
}

export default ExportModal
