# Happy End Movies

In this App you can choose if a movie has a Happy End. And then you can filter movies by Happy Ending.

It works with an API from The Movie Database and altersfreigaben.de.

This Project was to learn more about API's and storing Data on Firebase.

This project is built with [Vite](https://vite.dev/).

### Filmsuche

Search Movies, TV-Series or Actor in Database TMDB

![filmsuche.png](src/assets/img/readme/filmsuche.png)

### Details

Look for Details like genres, directors,voting on TMDB, description and more. Also get Information about FSK from
altersfreigaben.de. And searching for actors and role names is something special in Movie Database.\
You can rate movie by Happy End and save your whole movie data to Firebase Firestore.

![details_film.png](src/assets/img/readme/details_film.png)

### Details Person

Search in Filmsuche for Actor or click Person on movie Details for getting more Information about Person

![details_person.png](src/assets/img/readme/details_person.png)

### Showroom

Here you can see all Movies in Firebase Database and filter for category, if the Movie has a Happy End, and FSK.  
You can also filter Movies at the search-bar.\
By clicking on a Movie you come to the Details Section.

![showroom.png](src/assets/img/readme/showroom.png)

## For Developer

- Node v24
- pnpm
- Vite
- React v19
- React Router v7
- TypeScript v7
- MobX v7
- Firebase v13

### First start

1. Copy `.env.template` to `.env` and fill in your TMDB API key and Firebase config.
2. Install all dependencies by running `pnpm install`

### Available Scripts

In the project directory, you can run:

`pnpm dev` (or `pnpm start`)

Runs the app in the development mode.\
Open [http://localhost:3000/happy-end-movies/](http://localhost:3000/happy-end-movies/) to view it in the browser.

The page will reload if you make edits.

`pnpm typecheck`

Checks all TypeScript types.

`pnpm build`

Type-checks and builds the app for production to the `build` folder.\
The base path `/happy-end-movies/` is configured in `vite.config.ts` and must match the `RewriteBase` in
`public/.htaccess`.

`pnpm preview`

Serves the production build locally.

`pnpm format`

Formats the source code with Prettier.
