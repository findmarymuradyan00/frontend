import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export type User = {
  id: string
  name: string
  surname: string
  email: string
  salary: string
}

export type PaginatedResult<T> = {
  data: T[]
  total: number
}

export type GetUsersParams = {
  page: number
  limit: number
}

export const usersApiSlice = createApi({
  reducerPath: "usersApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:4002" }),
  tagTypes: ["User"],
  endpoints: build => ({
    getUsers: build.query<PaginatedResult<User>, GetUsersParams>({
      query: ({ page, limit }) => `/users?_page=${page}&_per_page=${limit}`,
      transformResponse: (raw: { data: User[]; items: number }) => ({
        data: raw.data,
        total: raw.items,
      }),
      providesTags: ["User"],
    }),
    getUser: build.query<User, string>({
      query: id => `/users/${id}`,
      providesTags: ["User"],
    }),
    addUser: build.mutation<User, Omit<User, "id">>({
      query: body => ({ url: "/users", method: "POST", body }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        await queryFulfilled
        dispatch(usersApiSlice.util.invalidateTags(["User"]))
      },
    }),
    updateUser: build.mutation<User, User>({
      query: ({ id, ...body }) => ({ url: `/users/${id}`, method: "PUT", body }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        await queryFulfilled
        dispatch(usersApiSlice.util.invalidateTags(["User"]))
      },
    }),
    deleteUser: build.mutation<User, string>({
      query: id => ({ url: `/users/${id}`, method: "DELETE" }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        await queryFulfilled
        dispatch(usersApiSlice.util.invalidateTags(["User"]))
      },
    }),
  }),
})

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useAddUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  usePrefetch,
} = usersApiSlice