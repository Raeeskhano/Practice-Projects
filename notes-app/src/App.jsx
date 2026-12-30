import React from "react";
import CreateNote from "./components/CreateNote";
import NotesCard from "./components/NotesCard";

const App = () => {
  return (
    <section>
      <h1 className="text-xl tracking-tighter text-center p-4 text-amber-500 font-bold">
        Notes App <span className="animate-bounce">📝</span>
      </h1>
      <p className="text-center">
        Create your Notes so, you can quickly access what you need latter on.
      </p>
      <CreateNote />
      <section className="text-center">
        <h1 className="text-xl tracking-tighter p-4 text-amber-500 font-bold">
          Your Notes
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          <NotesCard />
          <NotesCard />
          <NotesCard />
        </div>
      </section>
    </section>
  );
};

export default App;
