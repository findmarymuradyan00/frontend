import { createSelector, PayloadAction } from "@reduxjs/toolkit"
import { createAppSlice } from "../../app/createAppSlice"
import { filters, State, User } from "./types"

const initialState: State = {
  users: [],
  currentFilter: "all",
}
export const userSlice = createAppSlice({
  name: "users",
  initialState,

  reducers: create => ({
    deleteUser: create.asyncThunk<number, number>(
      async (id: number) => {
        await fetch(`http://localhost:4002/users/${id}`, {
          method: "DELETE",
        })

        return id
      },
      {
        fulfilled: (state, action) => {
          state.users = state.users.filter(user => user.id !== action.payload)
        },
      },
    ),
    setCurrentFilter: create.reducer<filters>((state: State, action) => {
      state.currentFilter = action.payload
    }),
    getUsers: create.asyncThunk<User[]>(
      async () => {
        const response = await fetch("http://localhost:4002/users")
        return (await response.json()) as User[]
      },
      {
        fulfilled: (state: State, action: PayloadAction<User[]>) => {
          state.users = action.payload
        },
      },
    ),
  }),
  selectors: {
    selectUsers: state => state.users,
    selectFilter: state => state.currentFilter,
    selectFilteredUsers: state => {
      if (state.currentFilter == "all") {
        return state.users
      }
      return state.users.filter(user => user.gender == state.currentFilter)
    },
  },
})

export const selectAndCacheFilteredUsers = createSelector(
  [userSlice.selectors.selectFilter, userSlice.selectors.selectUsers],
  (currentFilter, users) => {
    if (currentFilter !== "all") {
      return users.filter(user => user.gender == currentFilter)
    }
    return users
  },
)
export const { selectUsers, selectFilter, selectFilteredUsers } =
  userSlice.selectors
export const { deleteUser, getUsers, setCurrentFilter } = userSlice.actions
