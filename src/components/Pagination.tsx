import classes from "./Pagination.module.scss";
//Icons
import ArrowRightIcon from "../assets/icons/chevron-right.svg";
import ArrowLeftIcon from "../assets/icons/chevron-left.svg";

interface IPaginationProps {
  totalPages: number[];
  activePage: number;
  changePage: (page: number) => void;
  totalResults: number;
}

interface IDots {
  before: boolean;
  after: boolean;
}

// Number of pages shown before/after the active page
const PAGE_RANGE = 2;

const Pagination = ({
  totalPages,
  activePage,
  changePage,
  totalResults,
}: IPaginationProps) => {
  const lastPage: number =
    totalPages.length > 0 ? totalPages[totalPages.length - 1] : 1;

  // Pages shown between first and last page (activePage +/- 2)
  const middlePages: number[] = totalPages.filter(
    (page) =>
      page > 1 &&
      page < lastPage &&
      page >= activePage - PAGE_RANGE &&
      page <= activePage + PAGE_RANGE
  );

  const dots: IDots = {
    before: middlePages.length > 0 && middlePages[0] > 2,
    after:
      middlePages.length > 0 &&
      middlePages[middlePages.length - 1] < lastPage - 1,
  };

  return (
    <section className={classes.paginationSection}>
      <div className={classes.pageContainer}>
        <img
          src={ArrowLeftIcon}
          alt="Previous"
          title="Vorherige Seite"
          className={classes.pageArrow}
          onClick={() => changePage(Math.max(1, activePage - 1))}
        />
        Seite:
        <span
          className={activePage !== 1 ? classes.pageBtn : classes.activePageBtn}
          onClick={() => changePage(1)}
        >
          1
        </span>
        {dots.before && <span className={classes.dots}>...</span>}
        {middlePages.map((page) => (
            <span
              key={page}
              onClick={() => changePage(page)}
              className={
                activePage === page ? classes.activePageBtn : classes.pageBtn
              }
            >
              {page}
            </span>
          ))}
        {dots.after && <span className={classes.dots}>...</span>}
        {lastPage > 1 && (
          <span
            className={
              activePage !== lastPage ? classes.pageBtn : classes.activePageBtn
            }
            onClick={() => changePage(lastPage)}
          >
            {lastPage}
          </span>
        )}
        <img
          src={ArrowRightIcon}
          alt="Next"
          title="Nächste Seite"
          className={classes.pageArrow}
          onClick={() => changePage(Math.min(activePage + 1, lastPage))}
        />
      </div>

      <div className={classes.totalResults}>
        Anzahl Ergebnisse: {totalResults}
      </div>
    </section>
  );
};

export default Pagination;
