import * as translater from "./translater"

const accessMenu = ({ PERMISSIONS }) => {
  const menuItems = []
  const language = localStorage.getItem("language") || "th"

  // prod = false
  let Devmode = true
  
  const _checkPermission = (data) => {
    if (Array.isArray(PERMISSIONS)) {
      const permission = PERMISSIONS.find((item) => item.menu_name_en === data && item.permission_view === 1)
      return permission !== undefined
    }
    return false
  }

  if (_checkPermission("home") || true) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/home_w.png",
      imgWhite: "/image/home_b.png",
      alt: translater.layout[0].sideBar[language].home,
      altEng: "",
      to: "/",
    })
  }
  if (_checkPermission("member") || Devmode) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/add-friend-b.png",
      imgWhite: "/image/add-friend-w.png",
      altEng: "member",
      alt: translater.layout[0].sideBar[language].member,
      to: "/member",
    })
  }
  if (_checkPermission("student") || Devmode) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/student-b.png",
      imgWhite: "/image/student-w.png",
      altEng: "student",
      alt: translater.layout[0].sideBar[language].student,
      to: "/student",
    })
  }
  if (_checkPermission("borrow") || Devmode) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/return-book-b.png",
      imgWhite: "/image/return-book-w.png",
      altEng: "borrow",
      alt: translater.layout[0].sideBar[language].borrow,
      to: "/borrow",
    })
  }
  if (_checkPermission("borrow-list") || Devmode) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/list-b.png",
      imgWhite: "/image/list-w.png",
      altEng: "borrow-list",
      alt: translater.layout[0].sideBar[language].borrowList,
      to: "/borrow-list",
    })
  }
 
  
  if (_checkPermission("book") || Devmode) {
    menuItems.push({
      tag: "NavItem",
      imgWhite: "/image/book-w.png",
      imgBlack: "/image/book-b.png",
      altEng: "book",
      alt: translater.layout[0].sideBar[language].bookList,
      to: "/book",
    })
  }
  // if (_checkPermission("e-learning") || Devmode) {
  //   menuItems.push({
  //     tag: "NavItem",
  //     imgBlack: "/image/open-book2-b.png",
  //     imgWhite: "/image/open-book2-w.png",
  //     altEng: "e-learning",
  //     alt: translater.layout[0].sideBar[language].eLearning,
  //     to: "/e-learning",
  //   })
  // }
 
  // if (_checkPermission("upload") || Devmode) {
  //   menuItems.push({
  //     tag: "NavItem",
  //     imgWhite: "/image/upload-w.png",
  //     imgBlack: "/image/upload-b.png",
  //     altEng: "upload",
  //     alt: translater.layout[0].sideBar[language].upload,
  //     to: "/upload",
  //   })
  // }

  if (_checkPermission("user") || Devmode) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/user_white.png",
      imgWhite: "/image/user-normal-w.png",
      altEng: "permission",
      alt: translater.layout[0].sideBar[language].userType,
      to: "/permission",
    })
  }
  return menuItems
}

export default accessMenu
 