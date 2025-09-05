import { MdDelete } from "react-icons/md";
import style from "./Card.module.css";
import {Link} from "react-router"

const Card = ({item}) => {
  return (
    <div className={style["content"]}>
      <div className={style["bag-item-container"]}>
        <Link to="/CardDetail" className={style["item-left-part"]}>
          <img className={style["bag-item-img"]} src={item.image} />
        </Link>
        <div className={style["item-right-part"]}>
          <div className={style["company-name"]}>{item.company}</div>
          <div className={style["item-name"]}>{item.item_name}</div>
          <div>
            <span className={style["current-price"]}>Rs {item.current_price}</span>
            <span className={style["original-price"]}>Rs {item.original_price}</span>
            <span className={style["discount-percentage"]}>
             ({item.discount_percentage}% OFF)
            </span>
          </div>
          <div className={style["return-period"]}>
            <span className={style["return-period-days"]}>
            {item.return_period}
            </span>{" "}
            return available
          </div>
          <div className={style["delivery-details"]}>
            Delivery by{" "}
            <span className={style["delivery-details-days"]}>
            {item.delivery_date}
            </span>
          </div>
        </div>

        <div className={style["remove-from-cart"]}>
          <MdDelete />
        </div>
      </div>
    </div>
  );
};

export default Card;
