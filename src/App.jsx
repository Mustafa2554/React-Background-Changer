import { useEffect, useState } from "react";

function App() {
  const [color, setColor] = useState(localStorage.getItem("color") || "red");

  useEffect(() => localStorage.setItem("color", color), [color]);

  return (
    <div className="w-full h-dvh " style={{ backgroundColor: color }}>
      <div className="gap-5 fixed px-2 w-full flex flex-wrap justify-center bottom-12 inset-x-0">
        <div
          onClick={() => setColor("red")}
          className="flex flex-wrap justify-center shadow-lg rounded-2xl cursor-pointer "
          style={{ padding: "5px 20px", background: "red" }}
        >
          <button className="cursor-pointer text-white">Red</button>
        </div>

        <div
          onClick={() => setColor("yellow")}
          className="flex flex-wrap justify-center shadow-lg rounded-2xl cursor-pointer "
          style={{ padding: "5px 20px", background: "yellow" }}
        >
          <button className="cursor-pointer text-blue-950 text-lg">
            Yellow
          </button>
        </div>

        <div
          onClick={() => setColor("blue")}
          className="flex flex-wrap justify-center shadow-lg rounded-2xl cursor-pointer "
          style={{ padding: "5px 20px", background: "blue" }}
        >
          <button className="cursor-pointer text-white text-lg">Blue</button>
        </div>

        <div
          onClick={() => setColor("green")}
          className="flex flex-wrap justify-center shadow-lg rounded-2xl cursor-pointer "
          style={{ padding: "5px 20px", background: "green" }}
        >
          <button className="cursor-pointer text-white text-lg">Green</button>
        </div>

        <div
          onClick={() => setColor("goldenrod")}
          className="flex flex-wrap justify-center shadow-lg rounded-2xl cursor-pointer "
          style={{ padding: "5px 20px", background: "goldenrod" }}
        >
          <button className="cursor-pointer text-blue-950 text-lg">
            Goldenrod
          </button>
        </div>

        <div
          onClick={() => setColor("chocolate")}
          className="flex flex-wrap justify-center shadow-lg rounded-2xl cursor-pointer "
          style={{ padding: "5px 20px", background: "chocolate" }}
        >
          <button className="cursor-pointer text-blue-950 text-lg">
            Chocolate
          </button>
        </div>
        <div
          onClick={() => setColor("cyan")}
          className="flex flex-wrap justify-center shadow-lg rounded-2xl cursor-pointer "
          style={{ padding: "5px 20px", background: "cyan" }}
        >
          <button className="cursor-pointer text-blue-950 text-lg">Cyan</button>
        </div>

        <div
          onClick={() => setColor("burlywood")}
          className="flex flex-wrap justify-center shadow-lg rounded-2xl cursor-pointer "
          style={{ padding: "5px 20px", background: "burlywood" }}
        >
          <button className="cursor-pointer text-blue-950 text-lg">
            Burlywood
          </button>
        </div>

        <div
          onClick={() => setColor("darkslategrey")}
          className="flex flex-wrap justify-center shadow-lg rounded-2xl cursor-pointer "
          style={{ padding: "5px 20px", background: "darkslategrey" }}
        >
          <button className="cursor-pointer text-white text-lg">
            Darkslategrey
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
