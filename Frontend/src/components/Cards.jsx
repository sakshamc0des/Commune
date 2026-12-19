import React, { useEffect, useState } from "react";

function Cards({ item }) {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    // Apply theme based on localStorage
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <>
      <div className="p-6">
        <div className="card bg-secondary dark:bg-gray-800 w-96 shadow-xl py-6">
          <figure>
            <img
              src={item.image}
              alt={item.id}
              className="dark:brightness-90"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title text-white dark:text-gray-200">
              {item.name}
              <div className="badge badge-primary dark:badge-gray-500">
                {item.category}
              </div>
            </h2>
            <p className="text-white dark:text-gray-400">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam incidunt modi fugiat
              mollitia suscipit ex
            </p>
            <div className="card-actions justify-between">
              <div className="badge badge-outline text-white dark:text-gray-300">
                {item.date}
              </div>
              <div className="badge badge-outline hover:bg-pink-500 hover:text-white dark:hover:bg-pink-400 dark:hover:text-gray-800 duration-200">
                {item.society}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;



