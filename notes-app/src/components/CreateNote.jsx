import React from "react";
import { useState } from "react";

const CreateNote = () => {
  const [createBtn, setCreateBtn] = useState(false);

  return (
    <section className="mt-6 max-w-sm mx-auto">
      {createBtn ? (
        <form className="flex flex-col space-y-2 ">
          <input
            type="text"
            placeholder="Title"
            className="p-2 bg-gray-100 shadow rounded outline-none text-sm text-green-800 font-bold border-b-2 border-amber-500"
          />
          <textarea
            placeholder="Notes Goes Here..."
            rows="5"
            className="p-2 bg-gray-100 shadow rounded outline-none text-sm border-b-2 border-amber-500"
          ></textarea>
          <input
            type="submit"
            value="Create Note"
            className="bg-gray-100 shadow rounded text-amber-500 p-2 hover:text-amber-600 text-sm font-bold cursor-pointer mx-auto"
          />
        </form>
      ) : (
        <button
          onClick={() => setCreateBtn(true)}
          className="bg-amber-500 text-white p-6 h-10 w-10 rounded-full hover:bg-amber-600 flex items-center justify-center absolute right-10 bottom-10"
        >
          +
        </button>
      )}
    </section>
  );
};

export default CreateNote;
