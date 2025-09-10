import React, { useState, useRef } from "react"
import { Dialog, Button, InputText, Checkbox, Toast } from "primereact"
import { useEffect } from "react"
import { StudentModel, UserModel } from "../../../models"
import { Enum } from "../../../components/customComponent"
import * as translater from "../translator"
import Swal from "sweetalert2"

const student_model = new StudentModel()
const user_model = new UserModel()
const UpClassModal = (props) => {
  const language = localStorage.getItem("language") || "th"
  const translate = translater.member.upClassModal[language]
  const [state, setState] = useState({
    check_ins: 0,
    student: [],
    selectUp: [],
  })
  useEffect(() => {
    const fetchData = async () => {
      let student = await student_model.getStudentUpClassBy()
      setState((prevState) => ({
        ...prevState,
        student: student.data,
        selectUp: student.data.map(() => false),
      }))
    }
    fetchData()
  }, [])

  const toast = useRef(null)
  const handleClose = () => {
    props.onClose()
  }

  // const handleSubmit = async () => {
  //   Swal.fire({
  //     title: `${translate.alert.title}`,
  //     icon: "warning",
  //     showCancelButton: true,
  //   }).then(async (result) => {
  //     if (result.isConfirmed) {
  //       const selectedStudents = state.selectUp;
  //       let updatedData = state.student
  //         .filter((_, idx) => selectedStudents[idx]) 
  //         .map((student) => {
  //           const currentClasses = Number(student.classes); 
  //           const newClasses = currentClasses + 1; 
  //           return {
  //             classes: newClasses,
  //             academic: student.academic, 
  //             user_status: newClasses === 3 || newClasses === 6 ? 3 : 1,
  //           };
  //         });
  //       let res = await student_model.updateStudentById({ students: updatedData });
  //       if (res.require) {
  //         Swal.fire({
  //           title: "Update Successful",
  //           icon: "success",
  //           showConfirmButton: false,
  //           timer: 2000,
  //         }).then(() => {
  //           props.onClose();
  //         });
  //       } else {
  //         Swal.fire({
  //           title: "Update Failed",
  //           icon: "error",
  //         });
  //       }
  //     }
  //   });
  // };
  const handleSubmit = async () => {
    Swal.fire({
      title: `${translate.alert.title}`,
      icon: "warning",
      showCancelButton: true,
    }).then(async (result) => {
      let res = await user_model.classPromotation();
      if (res.require) {
        Swal.fire({
          title: `${translate.alert.textUpclass}`,
          icon: "success",
          showConfirmButton: false,
          timer: 2000,
        }).then(() => {
          props.onClose();
        });
      } else {
        Swal.fire({
          title: `${translate.alert.titleError}`,
          icon: "error",
        });
      }
    });
  };

  const _checkedItem = (e, idx) => {
    const { checked } = e.target;
    let updatedSelections = [...state.selectUp];
    updatedSelections[idx] = checked;
    console.log(`Checkbox at index ${idx} is now ${checked}`);
    setState({ ...state, selectUp: updatedSelections });
  };

  return (
    <div>
      <Toast ref={toast} />
      <Dialog
        header={translate.header}
        visible={props.isShow}
        onHide={() => handleClose()}
        className="w-[60vw] "
        draggable={false}
        footer={() => (
          <>
            <Button severity="primary" className={"h-8"} label={translate.confirm} onClick={handleSubmit} />
            <Button type="" severity="secondary" outlined className={" h-8"} label={translate.cancel} onClick={() => handleClose()} />
          </>
        )}
        pt={{ header: { className: "text-center pb-0" }, content: { className: "" }, closeButton: { className: "hidden" } }}
      >
        <form
          onSubmit={(e) => {
            handleSubmit(e)
          }}
        >
          <table className="table-auto w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 text-left">ลำดับ</th>
                <th className="p-2 text-left">ชื่อ-สกุล</th>
                <th className="p-2 text-left">ชั้นเรียน</th>
                <th className="p-2 text-left">ปีการศึกษา</th>
                {/* <th className="p-2 text-center">เลือก</th> */}
              </tr>
            </thead>
            <tbody>
              {state.student?.map((item, idx) => (
                <tr key={idx} className="border-t">
                  <td className="p-2">{idx + 1}</td>
                  <td className="p-2 font-thin text-sm">{item.name}</td>
                  <td className="p-2 font-thin text-sm">ชั้นมัธยมศึกษาปีที่ {item.classes}</td>
                  <td className="p-2 font-thin text-sm">{item.academic}</td>
                  {/* <td className="p-2 text-center">
                    <Checkbox
                      checked={state.selectUp[idx]}
                      onChange={(e) => _checkedItem(e, idx)}
                    />
                  </td> */}
                </tr>
              ))}
            </tbody>
          </table>
        </form>
      </Dialog>
    </div>
  )
}

export default UpClassModal
