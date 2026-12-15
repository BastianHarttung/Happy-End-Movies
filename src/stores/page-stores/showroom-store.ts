import { makeAutoObservable, runInAction } from "mobx";
import databaseStore from "../database-store";
import { PaginationStore } from "../pagination-store";
import { IPaginationStoreInterface } from "../../models/interfaces/stores-interfaces/pagination-store-interface";
import filterFormStore from "../filter-form-store";
import {
  TCategoryFilter,
  TCategoryMedia,
  TCategorySearch,
  THappyEndFilter,
} from "../../models/types";
import { EHappyEndFilter, EHasHappyEnd } from "../../models/enums";
import { IMovieAllInfos } from "../../models/interfaces/movie-interfaces";
import { ITvAllInfos } from "../../models/interfaces/tv-interfaces";

class ShowroomStore {
  sidebarOpen: boolean = false;

  filteredMedias: (IMovieAllInfos | ITvAllInfos)[] = [];

  filteredDbLength: number = 0;

  filterActive: boolean = false;

  databaseStore = databaseStore;

  // Own instance, so the showroom doesn't share its page state with the Filmsuche
  paginationStore: IPaginationStoreInterface = new PaginationStore();

  filterFormStore = filterFormStore; // TODO

  isLoading = true;

  constructor() {
    makeAutoObservable(this);
    this.initialLoadMovies();
  }

  initialLoadMovies = () => {
    this.isLoading = true;
    this.databaseStore.loadMoviesFromDbAndSetStates().then(() => {
      runInAction(() => {
        this.setFilteredMedias(this.databaseStore.dbMedias);
        this.isLoading = false;
      });
    });
  };

  /**
   * Set the filtered medias and update the pagination accordingly
   * (recalculate pages and jump back to the first page)
   */
  private setFilteredMedias = (medias: (IMovieAllInfos | ITvAllInfos)[]) => {
    this.filteredMedias = medias;
    this.filteredDbLength = medias.length;
    this.paginationStore.setPagesArray(
      Math.max(1, Math.ceil(medias.length / this.paginationStore.pageLength))
    );
    this.paginationStore.setActivePage(1);
  };

  searchMovieDb = (
    movieName: string,
    searchCategory: TCategorySearch | undefined
  ) => {
    if (movieName.length === 0) {
      this.setFilteredMedias(this.databaseStore.dbMedias);
      window.location.hash = "";
    } else {
      window.location.hash = movieName;
      this.filterMoviesByName(movieName, searchCategory as TCategoryMedia);
    }
  };

  /**
   * Filter Movies with search
   * @param {string} movieName
   * @param {string} searchCategory eg 'movie' || 'tv'
   */
  private filterMoviesByName(
    movieName: string,
    searchCategory: TCategoryMedia
  ): void {
    const movieFilter = this.databaseStore.dbMedias.filter((movie) => {
      return "title" in movie
        ? movie.title.toLowerCase().includes(movieName.toLowerCase())
        : movie.original_name.toLowerCase().includes(movieName.toLowerCase());
    });
    this.setFilteredMedias(movieFilter);
  }

  /**
   * Filter Database by Arguments
   * @param {array } movies
   * @param {string} category
   * @param {string} happyEnd
   * @param {number} fskPosAge fsk Age
   */
  filterDatabase = (
    movies: any[],
    category: TCategoryFilter,
    happyEnd: THappyEndFilter,
    fskPosAge: number
  ) => {
    console.log("filterDatabase", movies, category, happyEnd, fskPosAge);
    if (
      category !== "allCategories" ||
      happyEnd !== EHappyEndFilter.ALL_ENDS ||
      fskPosAge < 18
    ) {
      const filteredByCategory = this.filterMoviesByCategory(movies, category);
      //console.log(filteredByCategory)
      const filteredByCategoryAndHappyEnd = this.filterMoviesByHappyEnd(
        filteredByCategory,
        happyEnd
      );
      //console.log(filteredByCategoryAndHappyEnd)
      const filtered = this.filterMoviesByFsk(
        filteredByCategoryAndHappyEnd,
        fskPosAge
      );
      console.log(filtered);
      this.setFilteredMedias(filtered);
      this.filterActive = true;
    } else {
      console.log("ungefiltert");
      this.setFilteredMedias(movies);
      this.filterActive = false;
    }
  };

  /**
   * Filter Movies by Category
   * @param {array} movies movies
   * @param { string } category 'movie' || 'tv'
   * @return {array} filtered movies
   */
  private filterMoviesByCategory(movies: any[], category: TCategoryFilter) {
    if (category !== "allCategories") {
      console.log("filterCategory", category);
      return movies.filter((movie) => movie.category === category);
    } else return movies;
  }

  // Filter Movies with or without HappyEnd
  private filterMoviesByHappyEnd(movies: any[], hasHappyEnd: THappyEndFilter) {
    if (
      hasHappyEnd === EHasHappyEnd.TRUE ||
      hasHappyEnd === EHasHappyEnd.FALSE
    ) {
      console.log("filterHappyEnd", hasHappyEnd);
      return movies.filter((movie) => movie.has_happy_end === hasHappyEnd);
    } else return movies;
  }

  // Filter Movies by Fsk rating
  private filterMoviesByFsk(movies: any[], fskPosAge: number) {
    if (fskPosAge < 18) {
      console.log("filterFsk", fskPosAge);
      return movies.filter((movie) => movie.fsk <= fskPosAge);
    } else return movies;
  }
}

const showroomStore = new ShowroomStore();
export default showroomStore;
