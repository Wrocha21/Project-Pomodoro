import logo from "../css/images/Logo.png"
import SettingIcon from "../css/images/Setting-icon.svg"
import "../css/ComponentsCss/navbar.css"
import { useState } from "react"
import { Modal } from "./Modal.jsx"


export function NavBar(){
  const [modal,openModal] = useState(false)
  return (
    <>
      <div className="nav-bar">
        <div className="logo">
          <img src={logo} width={140} alt="Logo PomoFocus" title="Logo" />
        </div>
        <div className="list">
          <ul>
            <li>Home</li>
            <li>Profile</li>
            <li>Settings</li>
          </ul>
        </div>
        <div className="info-icons">
          <img src={SettingIcon} onClick={()=> openModal(true)} width={29} alt="Settings" title="Settings" />
        </div>
      </div>
      {modal && <Modal/>}
    </>
  )
}