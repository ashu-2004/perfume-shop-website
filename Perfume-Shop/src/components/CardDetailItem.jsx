import React from "react";
import { MdAddCircleOutline, MdDelete } from "react-icons/md";
import style from "./CardDetailItem.module.css";

const CardDetailItem = () => {
  return (
    <>
      <div>
        <div className={style["bag-item-container"]}>
          <div className={style["item-left-part"]}>
            <img className={style["bag-item-img"]} src="img/1.jpeg" />
          </div>

          <div className={style["item-right-part"]}>
            <div className={style["company-name"]}>Company Name</div>
            <div className={style["item-name"]}>Item Name</div>
            <div>
              <span className={style["current-price"]}>Rs Current Price</span>
              <span className={style["original-price"]}>Rs Origional Price</span>
              <span className={style["discount"]}>(Discount Percentage % OFF)</span>
            </div>
            <div className={style["return-period"]}>
              <span className={style["return-period-days"]}>Return Period days</span>{" "}
              return available
            </div>
            <div className={style["delivery-details"]}>
              Delivery by{" "}
              <span className={style["delivery-details-days"]}>delivery date</span>
            </div>
          </div>
        </div>
        <button className={style["btn-remove-bag"]}>
          <MdDelete /> Remove from Bag
        </button>

        <button className={style["btn-add-bag"]}>
          <MdAddCircleOutline /> Add to Bag
        </button>
      </div>
    </>
  );
};

export default CardDetailItem;
