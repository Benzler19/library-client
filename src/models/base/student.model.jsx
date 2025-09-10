import { BaseFetch } from "../main-model"
export default class StuddentModel extends BaseFetch {
  getStudentBy = (data) =>
    this.authFetch({
      url: "Student/getStudentBy",
      method: "POST",
      body: JSON.stringify(data),
    })
  getStudentById = (data) =>
    this.authFetch({
      url: "Student/getStudentById",
      method: "POST",
      body: JSON.stringify(data),
    })
  getStudentUpClassBy = (data) =>
    this.authFetch({
      url: "Student/getStudentUpClassBy",
      method: "POST",
      body: JSON.stringify(data),
    })
  updateStudentById = (data) =>
    this.authFetch({
      url: "Student/updateStudentById",
      method: "POST",
      body: JSON.stringify(data),
    })
  insertStudent = (data) =>
    this.authFetch({
      url: "Student/insertStudent",
      method: "POST",
      body: JSON.stringify(data),
    })
  deleteStudentById = (data) =>
    this.authFetch({
      url: "Student/deleteStudentById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
