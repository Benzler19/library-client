import React, { useState, useEffect } from "react"
import { Button } from "primereact";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { status_borrow } from "../../../components/customComponent/Enum"
import { FeeModel } from "../../../models"

const fee_model = new FeeModel()

const ExcelReport = (props) => {
  const { data } = props

  const exportExcel = async () => {
    const fees = await fee_model.getFeeBy();
    let {fee} = fees.data[0] || {}
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sheet1");
    //row1
    worksheet.mergeCells("A1:I1");
    worksheet.getCell("A1").value = `รายงานสรุปการค้างส่งหนังสือ`;
    worksheet.getCell("A1").alignment = { horizontal: "center", vertical: "middle" };
    worksheet.getCell("A1").font = { bold: true };
    worksheet.getRow(1).height = 30;
    //row2
    worksheet.getRow(2).height = 20;
    //row3 header
    const headerRow = worksheet.addRow([
      "ลำดับ",
      "รหัสผู้ยืม",
      "ชื่อผู้ยืม",
      "วันที่ยืม",
      "กำหนดคืน",
      "จำนวนยืม (เล่ม)",
      "สถานะ",
      "จำนวนวันที่เลยกำหนด",
      "ค่าปรับ",
    ]);
    worksheet.getRow(headerRow.number).height = 40;
    //table
    data.forEach((item, index) => {
      let cal_fee = item.count_day * fee
        worksheet.addRow([
            index + 1,
            item.member_table_uuid,
            item.member_name,
            dateFormatShort(item.borrow_date),
            dateFormatShort(item.set_date),
            item.quantity,
            status_borrow.find((row) => row.id == item.status_borrow)?.name || "",
            item.count_day,
            cal_fee
          ]);
    })

    worksheet.eachRow({ includeEmpty: true }, (row, rowNumber) => {
        row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
          if (rowNumber > 2) {
            cell.border = {
              top: { style: "thin" },
              left: { style: "thin" },
              bottom: { style: "thin" },
              right: { style: "thin" },
            };
          }
          if (rowNumber === 3) {
            cell.font = { bold: true };
          }
          if (colNumber == 3) {
            cell.alignment = { horizontal: "left", vertical: "middle", wrapText: true };
          } else if (colNumber == 9 && rowNumber >= 4) {
            cell.numFmt = "0.00";
            cell.alignment = { horizontal: "right", vertical: "middle", wrapText: true };
          }else {
            cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
          }
        });
      });

    worksheet.columns = [
      { width: 10 }, // A
      { width: 15 }, // B
      { width: 30 }, // C
      { width: 15 }, // D
      { width: 15 }, // E
      { width: 15 }, // F
      { width: 15 }, // G
      { width: 15 }, // H
      { width: 15 }, // I
    ];

    worksheet.pageSetup.fitToPage = true; //ปรับให้พอดีหน้า
  
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    saveAs(blob, `รายงานสรุปการค้างส่งหนังสือ.xlsx`);
  };

  const dateFormatShort = (date) => {
    return new Date(date).toLocaleDateString("th-TH", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  return (
    exportExcel()
  );
};

export default ExcelReport;
