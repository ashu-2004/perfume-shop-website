import React from "react";
import CardDetailItem from "../components/CardDetailItem";
import style from "../components/CardDetail.module.css";

function CardDetail() {
  return (
    <center>
      <main className="container">
        <div className={style['items-container item-recommend-container']}>
          <div>
            <label className={style["sort-label"]}>Your Selected Item</label>
          </div>
          <div className={style["slected-item"]}>
            <CardDetailItem />
          </div>

          <div className={style["more-like"]}>
            <label className={style["sort-label"]}>More like this</label>
            <div className={style["custom-select-container"]}>
              <label className={style["sort-label"]}>Sort By </label>&nbsp;
              <select
                className={style["custom-select"]}
                name="sortOptions"
                id="sortOptions"
              >
                <option value="recommended">Recommended</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="customer-rating">Customer Rating</option>
              </select>
            </div>
          </div>

          <div className={style["more-content"]}>
            <CardDetailItem />
          </div>
        </div>
      </main>
    </center>
  );
}

export default CardDetail;
