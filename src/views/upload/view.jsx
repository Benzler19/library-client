import React, { useState, useEffect } from "react"
import { Button, DataTable, Column } from "primereact"
import { UploadFile } from "../../components/customComponent"
import * as translater from "./translator"
import { UserModel } from "../../models"
import ExcelReader from "./component/excel-reader"
import Swal from "sweetalert2"
import { Enum, Loading } from "../../components/customComponent"

const user_model = new UserModel()

const View = () => {
  const language = localStorage.getItem("language") || "th"
  const translate = translater.upload.view[language]
  const [state, setState] = useState({
    loading: false,
    dropdown: [
      { id: 0, name: 5 },
      { id: 1, name: 10 },
      { id: 2, name: 15 },
    ],
    dropdownParam: 1,
    globalFilter: "",
    role: [], // แก้ไขให้เป็น array ที่จะเก็บข้อมูลผู้ใช้
    data: [],
    role_id: "",
    params: {
      pagination: { current: 1, pageSize: 10 },
      filters: {},
      sorters: {},
    },
    total: 1,
  })

  useEffect(() => {
    const fetchData = async (params = state.params) => {
      setState((prevState) => ({ ...prevState, loading: true }))
      const user = await user_model.getStuuserBy({})
      setState((prevState) => ({
        ...prevState,
        role: user.data, // กำหนดข้อมูลผู้ใช้ใน state
        total: user.total,
        loading: false,
      }))
    }
    fetchData()
  }, [state.role_id, state.params])

  const enumPrefix = (data) => {
    let prefix = (Enum.prefix.find((val) => data == val.id) || {}).name
    return prefix
  }

  const handleFinish = (result) => {
    const formattedData = result.data.map((item) => {
      let prefix_id
      switch (item.title_name) {
        case "เด็กชาย":
          prefix_id = 1
          break
        case "เด็กหญิง":
          prefix_id = 2
          break
        case "นาย":
          prefix_id = 3
          break
        case "นางสาว":
          prefix_id = 4
          break
        default:
          prefix_id = 0 // หรือค่า default อื่นๆ ตามที่ต้องการ
      }

      return {
        member_id: item.member_id,
        student_id: item.student_id,
        firstname: item.firstname,
        lastname: item.lastname,
        classes: item.classes,
        academic: item.academic,
        prefix_id: prefix_id, // เพิ่ม prefix_id ที่นี่
      }
    })

    setState((prevState) => ({
      ...prevState,
      data: formattedData,
    }))
  }

  const handleAddData = () => {
    if (state.data.length > 0) {
      Swal.fire({
        title: translate.Areyousure,
        text: translate.Sureadd,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: translate.confirm,
        cancelButtonText: translate.cancel,
      }).then((result) => {
        if (result.isConfirmed) {
          insertExcelData(state.data)
        }
      })
    } else {
      Swal.fire({
        icon: "warning",
        title: translate.noinfodata,
        timer: 1000,
      })
    }
  }

  const handleCancel = () => {
    setState((prevState) => ({
      ...prevState,
      data: [], // รีเซ็ตข้อมูล
    }))
    // Reset the input after canceling
    document.getElementById("file").value = ""
  }

  const insertExcelData = async (data) => {
    const checkSubmit = (item) => {
      if (!item.firstname) {
        Swal.fire({
          title: "กรุณาระบุชื่อนักเรียน",
          icon: "warning",
        })
        return false
      }
      if (!item.lastname) {
        Swal.fire({
          title: "กรุณาระบุนามสกุล",
          icon: "warning",
        })
        return false
      }
      return true
    }

    const validData = data.filter((item) => {
      const isValid = item.student_id && item.firstname && item.lastname

      if (!isValid) {
        console.log("Invalid item", item)
      }
      return isValid
    })

    if (validData.length !== data.length) {
      Swal.fire({
        title: translate.infoincomplete,
        text: translate.checksubmit,
        icon: "warning",
        confirmButtonColor: "#3085d6",
        confirmButtonText: translate.agree,
      })
      return // หยุดการทำงานถ้ามีข้อมูลที่ไม่ครบถ้วน
    }

    try {
      for (let item of validData) {
        if (!checkSubmit(item)) {
          return
        }
        const value_data = {
          student_id: item.student_id,
          firstname: item.firstname,
          lastname: item.lastname,
          classes: item.classes,
          prefix_id: item.prefix_id,
          // เพิ่มฟิลด์อื่น ๆ ตามที่ต้องการ
        }

        const response = await user_model.insertStu(value_data)
        if (!response.require) {
          throw new Error(translate.errordata)
        }
      }

      // ... (โค้ดแสดง Swal เมื่อเพิ่มข้อมูลสำเร็จ)
    } catch (error) {
      console.error(translate.errordata, error)
      Swal.fire(translate.errordata)
    }
  }
  return (
    <div>
      <div className="flex items-center">
        <img src="/image/member-b.png" className="w-14" alt="" />
        <label className="text-2xl pl-6"> {translate.title}</label>
      </div>
      <div>
        <div className="pt-4 ">
          {/* ExcelReader เพิ่มเข้ามาที่นี่ */}
          <div className="flex items-center justify-between">
            <ExcelReader onFinish={handleFinish} disable={state.loading} />
            <div className="flex gap-2">
              <a href="/files/template.xls" className="bg-green-500 px-2 rounded-lg hover:bg-green-700 py-1 text-white  text-xs" download>
                <i className="pi pi-file-excel pr-2"></i>
                Download Excel Template
              </a>
              <Button icon="pi pi-plus" label={translate.Addinfo} severity="help" onClick={handleAddData} className="text-xs h-2" />
              <Button icon="pi pi-trash" label={translate.cancel} severity="danger" onClick={handleCancel} className="text-xs h-2" />
            </div>
          </div>

          <DataTable
            className="border-[1px] border-t-0  mt-4"
            size="small"
            value={[...state.role, ...state.data]}
            responsiveLayout="stack"
            paginator
            rows={state.params.pagination.pageSize}
            loading={state.loading}
          >
            <Column header={translate.stu_id} headerStyle={{ background: "#E2E8F0", color: "black" }} field="student_id" />
            <Column
              header={translate.name}
              headerStyle={{ background: "#E2E8F0", color: "black" }}
              field={(row) => `${enumPrefix(row.prefix_id)} ${row.firstname} ${row.lastname}`}
            />
            <Column header={translate.class} headerStyle={{ background: "#E2E8F0", color: "black" }} field="classes" />
          </DataTable>
        </div>
      </div>
    </div>
  )
}

export default View
