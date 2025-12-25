import React from "react";
import "./ProductCard.scss";
import {
  FaBed,
  FaTableTennis,
  FaSpa,
  FaSwimmingPool,
  FaUser,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../../../toolkit/favoriteSlice";
import { IoIosHeartDislike } from "react-icons/io";
import { FaHeartCirclePlus } from "react-icons/fa6";
const ProductCard = ({ el }) => {
  const dispatch = useDispatch();
  const { favorite } = useSelector((s) => s.favoriteReducer);

  const isFavorite = favorite.find((item) => item._id === el._id);
  const hadleFavotite = () => {
    dispatch(toggleFavorite(el));
  };
  return (
    <div className="card">
      <div className="card__image">
        <img src={el.image} alt="Домик" />
        <div className="card__capacity">
          <FaUser /> до {el.people}
        </div>
        <button
          className={`card__like ${isFavorite ? "active" : ""}`}
          onClick={hadleFavotite}
        >
          <span>
            {isFavorite ? <IoIosHeartDislike /> : <FaHeartCirclePlus />}
          </span>
        </button>
      </div>

      <div className="card__content">
        <h2 className="card__title">{el.title}</h2>

        <ul className="card__features">
          <li>
            <FaBed /> 5 спальных мест
          </li>
          <li>
            <FaTableTennis /> Настольный теннис
          </li>
          <li>
            <FaSpa /> Баня
          </li>
          <li>
            <FaSwimmingPool /> Бассейн
          </li>
        </ul>

        <div className="card__footer">
          <span className="card__price">
            от <strong>{el.price}₽</strong> / сутки
          </span>
          <a href="#" className="card__link">
            Подробнее
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
