import React, { useState, useEffect } from "react";
import { Button } from "primereact";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { status_borrow } from "../../../components/customComponent/Enum";

const ExcelReport = (props) => {
  const { data } = props;
  const exportExcel = async () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sheet1");
    //row1
    worksheet.mergeCells("A1:F1");
    worksheet.getCell("A1").value = `ประวัติการยืม-คืน ${data[0].book_name}`;
    worksheet.getCell("A1").alignment = { horizontal: "center", vertical: "middle" };
    worksheet.getCell("A1").font = { bold: true };
    worksheet.getRow(1).height = 30;
    //row2
    worksheet.getRow(2).height = 20;
    //row3 header
    const headerRow = worksheet.addRow(["ลำดับ", "ชื่อ-สกุล ผู้ยืม", "สถานะ", "วันที่ยืม", "กำหนดคืน", "วันที่คืน"]);
    worksheet.getRow(headerRow.number).height = 40;
    //table
    const sortedData = [...data].sort((a, b) => new Date(a.borrow_date) - new Date(b.borrow_date));
    sortedData.forEach((item, index) => {
      worksheet.addRow([
        index + 1,
        item.student_name ? item.student_name : "ไม่ทราบ",
        status_borrow.find((row) => row.id == item.status_borrow)?.name || "",
        dateFormatShort(item.borrow_date),
        dateFormatShort(item.set_date),
        dateFormatShort(item.revert_date),
      ]);
    });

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
        if (colNumber == 2 && rowNumber >= 4) {
          cell.alignment = { horizontal: "left", vertical: "middle", wrapText: true };
        } else {
          cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
        }
      });
    });

    worksheet.columns = [
      { width: 10 }, // A
      { width: 30 }, // B
      { width: 20 }, // C
      { width: 15 }, // D
      { width: 15 }, // E
      { width: 15 }, // F
    ];

    worksheet.pageSetup.fitToPage = true; //ปรับให้พอดีหน้า

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    saveAs(blob, `ประวัติการยืม-คืน ${data[0].book_name}.xlsx`);
  };

  const dateFormatShort = (date) => {
    if (date) {
      return new Date(date).toLocaleDateString("th-TH", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    } else {
      return "";
    }
  };

  return exportExcel();
};

export default ExcelReport;
