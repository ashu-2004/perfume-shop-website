import React from "react";
import Card from "../components/Card";
import style from "../components/Home.module.css";
import { useSelector } from "react-redux";

function Home() {
  const items = useSelector((store) => store.items);
  return (
    <div className={style["content"]}>
      {items.map((item) => (
        <Card item={item}  key={item.id}/>
      ))}
    </div>
  );
}

export default Home;
