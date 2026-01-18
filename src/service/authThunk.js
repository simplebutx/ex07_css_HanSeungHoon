import { createAsyncThunk } from "@reduxjs/toolkit";

let data_set = [
{username:"aaa",password :"aaa", role : "USER"},
{username:"bbb",password :"bbb", role : "USER"},
{username:"ccc",password :"ccc", role : "USER"},
]
export const loginThunk = createAsyncThunk(
"loginThunk",
async ( user ) => {
const data = data_set.filter(data => data.username === user.username )[0]
let result = 1;
if( data?.password === user.password )
result = 0;
return {result, username:user.username};
}
)

export const registerThunk = createAsyncThunk(
  "registerThunk",
  async (user) => {
    console.log("register:", user);

    data_set.push({
      username: user.username,
      password: user.password,
      role: user.role || "USER",
    });

    return { result: 0, username: user.username };
  }
);


export const memberListThunk = createAsyncThunk(
  "memberListThunk",
  async () => {
    return data_set;
  }
);

export const deleteThunk = createAsyncThunk(
  "deleteThunk",
  async (username) => {
    console.log("delete:", username);

    data_set = data_set.filter((d) => d.username !== username);

    return { result: 0 };
  }
);

export const updateThunk = createAsyncThunk(
  "updateThunk",
  async (user) => {
    console.log("update:", user);

    const idx = data_set.findIndex(
      (d) => d.username === user.username
    );

    if (idx !== -1) {
      data_set[idx] = user;
    }

    return { result: 0, username: user.username };
  }
);