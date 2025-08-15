import React from "react";

const Pagination = ({ page_data, handle_page }) => {
  let handleChange = (store) => {
    handle_page(page_data + store);
  };
  return (
    <div>
      <h1>Pagination page</h1>
      <button disabled={page_data == 1} onClick={() => handleChange(-1)}>
        Previous
      </button>
      <button>{page_data}</button>
      <button onClick={() => handleChange(1)}>Next</button>
    </div>
  );
};

export default Pagination;
