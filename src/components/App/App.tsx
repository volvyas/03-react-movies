import fetchMovies from "../../services/movieService";
import type { Movie } from "../../types/movie";
import css from "./App.module.css";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import Loader from "../Loader/Loader";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import SearchBar from "../SearchBar/SearchBar";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import ReactPaginateModule, { type ReactPaginateProps } from "react-paginate";
import { useEffect, useState, type ComponentType } from "react";
import toast, { Toaster } from "react-hot-toast";

type ModuleWithDefault<T> = { default: T };

// У змінну отримуємо значення з властивості default.
// За допомогою as додаємо всю оригінальну типізацію ReactPaginateProps.
const ReactPaginate = (
  ReactPaginateModule as unknown as ModuleWithDefault<
    ComponentType<ReactPaginateProps>
  >
).default;

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["movies", query, currentPage],
    queryFn: () => fetchMovies(query, currentPage),
    enabled: query !== "",
    placeholderData: keepPreviousData,
  });

  const movies = data?.results ?? [];
  const totalPages = data?.total_pages ?? 0;

  useEffect(() => {
    if (isSuccess && data.results.length === 0) {
      toast.error("No movies found for your request.");
    }
  }, [isSuccess, data]);

  const onSubmit = (newQuery: string) => {
    if (!newQuery) {
      toast.error("Please enter your search query.");
      return;
    }
    setQuery(newQuery);
    setCurrentPage(1);
  };

  const onModalOpen = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const onModalClose = () => {
    setSelectedMovie(null);
    setIsModalOpen(false);
  };

  return (
    <div className={css.container}>
      <Toaster />
      <SearchBar onSubmit={onSubmit} />
      {totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setCurrentPage(selected + 1)}
          forcePage={currentPage - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      {movies.length > 0 && (
        <MovieGrid movies={movies} onModalOpen={onModalOpen} />
      )}
      {isModalOpen && (
        <MovieModal movie={selectedMovie} onClose={onModalClose} />
      )}
      {isError && <ErrorMessage />}
      {isLoading && !isError && <Loader />}
    </div>
  );
}
