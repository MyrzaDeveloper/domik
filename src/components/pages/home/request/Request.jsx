import React, { useState } from "react";
import "./Request.scss";
import requestImg from "../../../../assets/images/request.png";
import axios from "axios";

const Request = () => {
  const [window, setWindow] = useState(false);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [their, setTheir] = useState("");
  function getInsta() {
    if (!name.trim() || !number.trim() || !their.trim()) {
      alert("Заполните пустые поля");
    } else {
      const my_id = `@domik_kut`;
      const token = `8442620088:AAHtLvpJbSSBnw_KHtSar5eBO1gU_lNf3fc`;
      const api_key = `https://api.telegram.org/bot${token}/sendMessage`;

      const newUser = {
        chat_id: my_id,
        parse_mode: "html",
        text: `Новая заявка:
        Имя: ${name}
        Номер: ${number}
        their: ${their}`,
      };

      axios.post(api_key, newUser);
      alert("Заявка успешно отправлена!");
      setName("");
      setNumber("");
      setTheir("");
      setWindow(false);
    }
  }

  return (
    <div
      id="request"
      style={{
        background: `url("${requestImg}") no-repeat top/cover`,
      }}
    >
      <div className="container">
        <div className="request">
          <h1>Хотите сдать дом?</h1>
          <p>
            Оставьте заявку и мы свяжемся <br /> с вами для уточнения деталей
          </p>
          <button onClick={() => setWindow(!false)}>Оставить заявку</button>
          {window ? (
            <div className="window">
              <input
                type="text"
                placeholder="name"
                onChange={(e) => setName(e.target.value)}
                value={name}
              />
              <input
                type="text"
                placeholder="number"
                onChange={(e) => setNumber(e.target.value)}
                value={number}
              />
              <input
                type="text"
                placeholder="Напишите свои мнения"
                onChange={(e) => setTheir(e.target.value)}
                value={their}
              />
              <button onClick={() => getInsta()}>Create</button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Request;
2;
