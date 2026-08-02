import React from "react";
import CreateNote from "./components/CreateNote";

const App = () => {
  return (
    <div>
      <h1 className="text-xl tracking-tighter text-center p-4">
        Notes App <span className="animate-bounce">📝</span>
        <CreateNote />
      </h1>
    </div>
  );
};

export default App;
