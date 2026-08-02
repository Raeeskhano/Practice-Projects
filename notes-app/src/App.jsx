import React from "react";
import CreateNote from "./components/CreateNote";

const App = () => {
  return (
    <div>
      <h1 className="text-xl tracking-tighter text-center p-4 text-amber-500 font-bold">
        Notes App <span className="animate-bounce">📝</span>
      </h1>
      <CreateNote />
    </div>
  );
};

export default App;
