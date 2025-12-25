import React, { useEffect } from "react";
import "./Header.scss";
import logo from "../../../assets/images/logo.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { CiHeart, CiUser } from "react-icons/ci";
import { GoSearch } from "react-icons/go";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../../fireBase";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../../../toolkit/personDataSlice";

const Header = () => {
  const nav = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.userReducer);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (data) => {
      dispatch(getUser(data));
    });
    return () => unsubscribe();
  }, [dispatch]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(getUser(null));
      nav("/auth");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <div className="header--logo">
            <img src={logo} alt="logo" onClick={() => nav("/")} />
            <button>Каталог</button>
          </div>
          <div className="header--nav">
            <NavLink to={"/"}>Частые вопросы</NavLink>
            <NavLink to={"/"}>Сотрудничество</NavLink>
          </div>
          <div className="header--contact">
            <button onClick={() => nav("/auth")}>
              <CiUser />
            </button>
            <button onClick={() => nav("/admin")}>
              <MdOutlineAdminPanelSettings />
            </button>
            <button onClick={() => nav("/favorite")}>
              <CiHeart />
            </button>
            <button>
              <GoSearch />
              Поиск по названию
            </button>
          </div>
        </div>

        {user?.providerData?.length > 0 && (
          <div className="person">
            <img src={user.providerData[0].photoURL} alt="user" />
            <h3>{user.providerData[0].displayName}</h3>
            <h6 onClick={handleLogout}>Выйти</h6>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
