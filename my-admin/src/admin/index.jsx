
import { Resource, ListGuesser, EditGuesser, ShowGuesser } from "react-admin";
import { createTrailbaseProvider } from "/workspaces/Trailbase-A2/my-admin/src/assets/ra-trailbase.js";
import { Admin, CustomRoutes } from "react-admin";
import { Route } from "react-router-dom";
import { CreateUser, LoginPage } from "/workspaces/Trailbase-A2/my-admin/src/admin/create_user.jsx";
// Books

import { BookList } from "../Components/Books/BooksList";
import { BookShow } from "../Components/Books/BooksShow";
import { BookEdit } from "../Components/Books/BooksEdit";
import { BookCreate } from "../Components/Books/BooksCreate";

//Bookshelf
import { Book_shelfList } from "../Components/Bookshelf/BookshelfList";
import { Book_shelfShow } from "../Components/Bookshelf/BookshelfShow";
import { Book_shelfEdit } from "../Components/Bookshelf/BookshelfEdit";
import { Book_shelfCreate } from "../Components/Bookshelf/BookshelfCreate";

//Author
import { AuthorList } from "../Components/Authors/AuthorList";
import { AuthorShow } from "../Components/Authors/AuthorShow";
import { AuthorEdit } from "../Components/Authors/AuthorEdit";
import { AuthorCreate } from "../Components/Authors/AuthorCreate";

//Review
import { ReviewList } from "../Components/Review/ReviewList";
import { ReviewShow } from "../Components/Review/ReviewShow";
import { ReviewEdit } from "../Components/Review/ReviewEdit";
import { ReviewCreate } from "../Components/Review/ReviewCreate";

//Profiles
import { ProfileList } from "../Components/Profiles/ProfileList";
import { ProfileEdit } from "../Components/Profiles/ProfileEdit";
import { ProfileShow } from "../Components/Profiles/ProfileShow";
import { ProfileCreate } from "../Components/Profiles/ProfileCreate";



const TRAILBASE_URL = "https://miniature-barnacle-jj4pwqgv9g65h57r5-4000.app.github.dev";
const { dataProvider, authProvider } = await createTrailbaseProvider(
  TRAILBASE_URL,
);

function App() {
  return (
    <Admin
      loginPage={LoginPage}
      dataProvider={dataProvider}
      authProvider={authProvider}
    >
      <CustomRoutes noLayout>
        <Route path="/create-user" element={<CreateUser />} />
      </CustomRoutes>

     <Resource name = "Books" list={BookList} show={BookShow} edit={BookEdit} create={BookCreate}  options={{ label: "Explore" }}> </Resource> 
     <Resource name="book_shelf" list={Book_shelfList} show={Book_shelfShow} edit={Book_shelfEdit} create={Book_shelfCreate}></Resource>
     <Resource name="Author" list={AuthorList} show={AuthorShow} edit={AuthorEdit} create={AuthorCreate}></Resource>
     <Resource name="Review" list={ReviewList} show={ReviewShow} edit={ReviewEdit} create={ReviewCreate}></Resource>
     <Resource name="profile" list={ProfileList} show={ProfileShow} edit={ProfileEdit} create={ProfileCreate}></Resource>
     <Resource name="Followers" list={ListGuesser} show={ShowGuesser} edit={EditGuesser}></Resource>





      
    </Admin>
  );
}

export default App;