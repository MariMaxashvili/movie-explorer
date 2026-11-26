import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getPopularMovies, getTopRatedMovies } from "../../api/tmdb";
import type { Movie } from "../../types/movie";

type Status = "idle" | "loading" | "succeeded" | "failed";
interface MovieState {
  popular: Movie[];
  topRated: Movie[];
  status: Status;
  error: string | null;
}

const initialState: MovieState = {
  popular: [],
  topRated: [],
  status: "idle",
  error: null,
};

export const fetchPopularMovies = createAsyncThunk(
  "movies/fetchPopular",
  async function () {
    const data = await getPopularMovies();
    return data.results;
  },
);

export const fetchTopRatedMovies = createAsyncThunk(
  "movies/fetchTopRated",
  async function () {
    const data = await getTopRatedMovies();
    return data.results;
  },
);

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(fetchPopularMovies.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPopularMovies.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(fetchPopularMovies.rejected, (state) => {
        state.status = "failed";
        state.error = "Something went wrong.";
      }),
});
export default moviesSlice.reducer;
