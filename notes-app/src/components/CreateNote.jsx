import React from "react";
import { useState } from "react";

const CreateNote = () => {
  const [createBtn, setCreateBtn] = useState(false);

  return (
    <section className="mt-10 max-w-md mx-auto">
      {createBtn ? (
        <form className="flex flex-col space-y-2 ">
          <input
            type="text"
            placeholder="Title"
            className="p-2 border border-amber-500 rounded outline-none text-md text-green-800"
          />
          <textarea
            placeholder="Content"
            className="p-2 border border-amber-500 rounded outline-none"
          ></textarea>
          <input
            type="submit"
            value="Create Note"
            className="bg-amber-500 text-white p-2 rounded hover:bg-amber-600"
          />
        </form>
      ) : (
        <button
          onClick={() => setCreateBtn(true)}
          className="bg-amber-500 text-white p-4 h-10 w-10 rounded-full hover:bg-amber-600 flex items-center justify-center absolute right-10 bottom-10"
        >
          +
        </button>
      )}
    </section>
  );
};

export default CreateNote;
