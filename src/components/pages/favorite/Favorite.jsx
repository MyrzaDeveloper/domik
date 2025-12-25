import React from "react";
import "./Favorite.scss";
import { useDispatch, useSelector } from "react-redux";
import found from "../../../assets/images/404.jpeg";
import { FaBed } from "react-icons/fa";
import { IoIosFootball } from "react-icons/io";
import { MdOutlinePool } from "react-icons/md";
import { TiDelete } from "react-icons/ti";
import { deleteFavorite } from "../../../toolkit/favoriteSlice";

const Favorite = () => {
  const dispatch = useDispatch();
  const { favorite } = useSelector((s) => s.favoriteReducer);

  return (
    <div id="favorite">
      <div className="container">
        <h1>Избранное</h1>
        <div className="favorite">
          {favorite.length === 0 ? (
            <div
              className="favorite--img"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "200px",
              }}
            >
              <img src={found} alt="" />
            </div>
          ) : (
            favorite.map((el) => (
              <div className="favorite--item" key={el._id}>
                <img src={el.image} alt="" />
                <h1>{el.title}</h1>
                <div className="favorite--item__block">
                  <ul>
                    <li>
                      <FaBed />
                      {el.people} Спальных мест
                    </li>
                    <li>
                      <IoIosFootball />
                      Футбольный поля
                    </li>
                    <li>
                      <MdOutlinePool />
                      бассейн
                    </li>
                  </ul>
                  <h3>{el.price}$</h3>
                  <a onClick={() => dispatch(deleteFavorite(el._id))}>
                    <TiDelete />
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Favorite;
