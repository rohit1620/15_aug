import React, { useState, useEffect } from "react";
import Loding from "../components/Loding";
import Pagination from "../components/Pagination";
import Cart from "../components/Cart";

const getData = async (page) => {
  let data = await fetch(`http://localhost:3000/users?page=${page}&limit=10`);
  console.log("sat data", data);

  data = await data.json();
  return data;
};

const Countries = () => {
  const [dataTwo, setDataTwo] = useState([]);
  const [page, setPage] = useState(1);
  const [loding, setLoding] = useState(false);

  let handle = (value) => {
    setPage(value);
  };

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const fetchData = async (page = 1) => {
    setLoding(true);
    let dataOne = await getData(page);
    // console.log(dataOne);
    setDataTwo(dataOne);
    setLoding(false);
  };
  if (loding) {
    return <Loding />;
  }
  return (
    <div>
      <h1>This is countries page</h1>

      <Pagination handle_page={handle} page_data={page} />

      {dataTwo.map((item) => (
        <Cart item={item} key={item.id} />
      ))}
    </div>
  );
};

export default Countries;
