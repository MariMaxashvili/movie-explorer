import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  searchMovies,
} from "../../api/tmdb";
import type { Movie } from "../../types/movie";

type MoviesThunkConfig = { state: { movies: MovieState } };
type Status = "idle" | "loading" | "succeeded" | "failed";
interface MovieState {
  popular: Movie[];
  topRated: Movie[];
  nowPlaying: Movie[];
  popularStatus: Status;
  topRatedStatus: Status;
  nowPlayingStatus: Status;
  popularError: string | null;
  topRatedError: string | null;
  nowPlayingError: string | null;
  searchResults: Movie[];
  searchStatus: Status;
  searchError: string | null;
}

const initialState: MovieState = {
  popular: [],
  topRated: [],
  nowPlaying: [],
  searchResults: [],
  popularStatus: "idle",
  topRatedStatus: "idle",
  nowPlayingStatus: "idle",
  searchStatus: "idle",
  popularError: null,
  topRatedError: null,
  nowPlayingError: null,
  searchError: null,
};

export const fetchPopularMovies = createAsyncThunk<
  Movie[],
  void,
  MoviesThunkConfig
>(
  "movies/fetchPopular",
  async function () {
    const data = await getPopularMovies();
    return data.results;
  },
  {
    condition: (_, { getState }) => {
      const status = getState().movies.popularStatus;
      return status !== "loading" && status !== "succeeded";
    },
  },
);

export const fetchTopRatedMovies = createAsyncThunk<
  Movie[],
  void,
  MoviesThunkConfig
>(
  "movies/fetchTopRated",
  async function () {
    const data = await getTopRatedMovies();
    return data.results;
  },
  {
    condition: (_, { getState }) => {
      const status = getState().movies.topRatedStatus;
      return status !== "loading" && status !== "succeeded";
    },
  },
);

export const fetchNowPlayingMovies = createAsyncThunk<
  Movie[],
  void,
  MoviesThunkConfig
>(
  "movies/now_playing",
  async function () {
    const data = await getNowPlayingMovies();
    return data.results;
  },
  {
    condition: (_, { getState }) => {
      const status = getState().movies.nowPlayingStatus;
      return status !== "loading" && status !== "succeeded";
    },
  },
);

export const fetchSearchMovies = createAsyncThunk<
  Movie[],
  string,
  MoviesThunkConfig
>("movies/searchMovies", async function (query) {
  const data = await searchMovies(query);
  return data.results;
});

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(fetchPopularMovies.pending, (state) => {
        state.popularStatus = "loading";
      })
      .addCase(fetchPopularMovies.fulfilled, (state, action) => {
        state.popularStatus = "succeeded";
        state.popular = action.payload;
      })
      .addCase(fetchPopularMovies.rejected, (state, action) => {
        state.popularStatus = "failed";
        state.popularError = action.error.message ?? "Something went wrong.";
      })
      .addCase(fetchNowPlayingMovies.pending, (state) => {
        state.nowPlayingStatus = "loading";
        state.nowPlayingError = null;
      })
      .addCase(fetchNowPlayingMovies.fulfilled, (state, action) => {
        state.nowPlayingStatus = "succeeded";
        state.nowPlaying = action.payload;
      })
      .addCase(fetchNowPlayingMovies.rejected, (state, action) => {
        state.nowPlayingStatus = "failed";
        state.nowPlayingError = action.error.message ?? "Something went wrong.";
      })
      .addCase(fetchSearchMovies.pending, (state) => {
        state.searchStatus = "loading";
        state.searchError = null;
      })
      .addCase(fetchSearchMovies.fulfilled, (state, action) => {
        state.searchStatus = "succeeded";
        state.searchResults = action.payload;
      })
      .addCase(fetchSearchMovies.rejected, (state, action) => {
        state.searchStatus = "failed";
        state.searchError = action.error.message ?? "Something went wrong.";
      }),
});
export default moviesSlice.reducer;
