import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { IResponse, IResponseDelete } from "./todo.type";

export const TodoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://to-dos-api.softclub.tj/api" }),
  tagTypes: ["Todo"],
  endpoints: (build) => ({
    getTodo: build.query<IResponse, null>({
      query: () => `/to-dos`,
      providesTags: ["Todo"],
    }),

    deleteTodo: build.mutation<IResponse, number>({
      query: (id) => ({
        url: `/to-dos?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todo"],
    }),

    deleteImage: build.mutation<IResponse, number>({
      query: (id) => ({
        url: `/to-dos/images/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todo"],
    }),

    addTodo: build.mutation<IResponseDelete, FormData>({
      query: (formData) => ({
        url: `/to-dos`,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Todo"],
    }),

    updateTodo: build.mutation<
      IResponseDelete,
      { id: number; name: string; description: string }
    >({
      query: ({ id, name, description }) => ({
        url: `/to-dos`,
        method: "PUT",
        body: { id, name, description },
      }),
      invalidatesTags: ["Todo"],
    }),
  }),
});

export const {
  useGetTodoQuery,
  useDeleteTodoMutation,
  useAddTodoMutation,
  useDeleteImageMutation,
  useUpdateTodoMutation,
} = TodoApi;
