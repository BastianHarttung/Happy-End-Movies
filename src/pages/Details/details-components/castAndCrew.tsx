import classes from "./castAndCrew.module.scss";
import React, { useEffect, useMemo, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaSearch } from "react-icons/fa";
import PersonBox from "./personBox";
import {
  ICastMovie,
  ICrewMovie,
} from "../../../models/interfaces/movie-interfaces";
import { ICastTv, ICrewTv } from "../../../models/interfaces/tv-interfaces";

interface ICastAndCrewProps {
  castAndCrew: (ICrewMovie | ICastMovie)[] | (ICrewTv | ICastTv)[];
  classNameContent?: string;
}

const CastAndCrew = ({ castAndCrew, classNameContent }: ICastAndCrewProps) => {
  const [scrollActors, setScrollActors] = useState<number>(0);
  const [scrollWidth, setScrollWidth] = useState<number>(100);

  const [searchActor, setSearchActor] = useState<string>("");

  const filteredActors = useMemo(
    () => filterActors(castAndCrew ?? [], searchActor),
    [castAndCrew, searchActor]
  );

  // Reset scroll position and recalculate scroll width whenever the shown list changes
  useEffect(() => {
    const actorContainer = document.getElementById("actorContainer");
    if (actorContainer) actorContainer.scroll(0, 0);
    setScrollActors(0);
    setScrollWidth(getScrollWidth());
  }, [filteredActors]);

  return (
    <div className={`${classes.actorSearchContainer} ${classNameContent}`}>
      {scrollActors > 0 ? (
        <FaChevronLeft
          onClick={() => scrollLeft()}
          className={classes.arrowBtnLeft}
        ></FaChevronLeft>
      ) : (
        ""
      )}

      {scrollActors < scrollWidth ? (
        <FaChevronRight
          onClick={() => scrollRight()}
          className={classes.arrowBtnRight}
        ></FaChevronRight>
      ) : (
        ""
      )}

      <div className={classes.searchContainer}>
        <FaSearch className={classes.searchBtn} />
        <input
          type="text"
          placeholder="Suche Schauspieler oder Rolle"
          className={classes.searchInput}
          value={searchActor}
          onChange={(e) => setSearchActor(e.target.value)}
        />
        <div className={classes.lengthActors}>
          {searchActor.trim()
            ? `(${filteredActors.length} von ${castAndCrew?.length ?? 0} Schauspielern)`
            : `(Gesamt: ${castAndCrew?.length ?? 0} Schauspieler)`}
        </div>
      </div>

      <div id="actorContainer" className={classes.actorContainer}>
        {filteredActors.map((actor, index) => (
          <PersonBox
            key={"credit_id" in actor ? actor.credit_id : `${actor.id}-${index}`}
            person={actor}
          />
        ))}
      </div>
    </div>
  );

  //Filter actors by name, character (movie cast / tv roles) or job (crew)
  function filterActors(
    actors: (ICrewMovie | ICastMovie)[] | (ICrewTv | ICastTv)[],
    search: string
  ): (ICrewMovie | ICastMovie | ICrewTv | ICastTv)[] {
    const searchLow = search.trim().toLowerCase();
    if (!searchLow) return actors;

    const matches = (value?: string | null) =>
      !!value && value.toLowerCase().includes(searchLow);

    return (actors as (ICrewMovie | ICastMovie | ICrewTv | ICastTv)[]).filter(
      (actor) =>
        matches(actor.name) ||
        matches(actor.original_name) ||
        ("character" in actor && matches(actor.character)) ||
        ("job" in actor && matches(actor.job)) ||
        ("roles" in actor &&
          (actor.roles ?? []).some((role) => matches(role.character))) ||
        ("jobs" in actor && (actor.jobs ?? []).some((job) => matches(job.job)))
    );
  }

  //Set Scroll Width
  function getScrollWidth(): number {
    const actorContainer = document.getElementById("actorContainer");
    if (!!actorContainer)
      return actorContainer.scrollWidth - actorContainer.offsetWidth;
    else return 0;
  }

  //Scroll Actors Right
  function scrollRight(): void {
    const actorContainer = document.getElementById("actorContainer");
    if (!!actorContainer) {
      const scrollWidth = scrollActors + actorContainer.offsetWidth - 100;
      if (scrollActors < actorContainer.scrollWidth) {
        actorContainer.scroll(scrollWidth, 0);
        setScrollActors(scrollWidth);
      }
    }
  }

  //Scroll Actors Left
  function scrollLeft(): void {
    const actorContainer = document.getElementById("actorContainer");
    if (!!actorContainer) {
      const scrollWidth = scrollActors - actorContainer.offsetWidth + 100;
      if (scrollActors > 0) {
        actorContainer.scroll(scrollWidth, 0);
        setScrollActors(scrollWidth);
      }
    }
  }
};

export default CastAndCrew;
