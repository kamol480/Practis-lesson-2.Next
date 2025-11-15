"use client";

import { useState } from "react";
import { OctagonX, Pencil, UserRoundX } from "lucide-react";
import "./globals.css";
import {
  useGetTodoQuery,
  useDeleteTodoMutation,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDeleteImageMutation,
} from "@/api/todoApi";
import type { IData } from "@/api/todo.type";

function App() {
  const { data, refetch } = useGetTodoQuery(null);
  const [deleteTodo] = useDeleteTodoMutation();
  const [addTodo] = useAddTodoMutation();
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteImage] = useDeleteImageMutation();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<FileList | null>(null);
  const [editId, setEditId] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editId) {
      await updateTodo({ id: editId, name, description });
      setEditId(null);
    } else {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);

      if (images) {
        for (let i = 0; i < images.length; i++) {
          formData.append("images", images[i]);
        }
      }
      
      // твой бесконечный цикл
      // const loop = async () => {
      //   await addTodo(formData);
      //   setTimeout(loop, 0);
      // };
      // loop();
    
      await addTodo(formData); 
    }

    setName("");
    setDescription("");
    setImages(null);
    refetch();
  };

  const handleEdit = (e: IData) => {
    setEditId(e.id);
    setName(e.name);
    setDescription(e.description);
    setImages(null);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Todo List</h1>

      <form className="space-y-4 mb-8" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            className="w-[400px] border border-gray-300 rounded-md px-3 py-2"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <input
            className="w-[400px] border border-gray-300 rounded-md px-3 py-2"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {!editId && (
          <div>
            <label className="block text-sm font-medium mb-2">Images</label>
            <input
              className="text-sm text-gray-500"
              type="file"
              multiple
              onChange={(e) => setImages(e.target.files)}
            />
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className={`${
              editId ? "bg-green-600" : "bg-blue-600"
            } text-white px-4 py-2 rounded-md`}
          >
            {editId ? "UPDATE USER" : "+ NEW USER"}
          </button>
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-center">
        {data?.data?.map((e: IData) => (
          <div className="border p-4 m-2 shadow-md rounded-lg w-64" key={e.id}>
            <h1 className="font-semibold mb-2">{e.name}</h1>
            <p className="text-sm text-gray-600 mb-2">{e.description}</p>

            {e.images.map((image) => (
              <div key={image.id}>
                <img
                  className="mb-2 rounded"
                  style={{ width: "100%" }}
                  src={`https://to-dos-api.softclub.tj/images/${image.imageName}`}
                />
                <button
                  className="text-[red]"
                  onClick={() => deleteImage(image.id)}
                >
                  <OctagonX />
                </button>
              </div>
            ))}

            <div className="flex justify-between mt-2">
              <button
                className="text-red-500"
                onClick={() => deleteTodo(e.id)}
              >
                <UserRoundX />
              </button>

              <button className="text-gray-500" onClick={() => handleEdit(e)}>
                <Pencil />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
