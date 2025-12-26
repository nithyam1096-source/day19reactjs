// import GetUsers from "./components/GetUsers";
// import AddUser from "./components/AddUser";
// import UpdateUser from "./components/UpdateUser";
// import DeleteUser from "./components/DeleteUser";
// import UserList from "./components/UserList";
// import ProductCRUD from "./components/ProductCRUD";
// import WeatherApp from "./components/WeatherApp";
// import ImageGallery from "./components/ImageGallery";
// const App = () => {
//   return (
//     <div>
//       <h1>day18tasks</h1>
//       <h1>Axios Demo</h1>
//       <AddUser />
//       <UpdateUser />
//       <DeleteUser />
//       <GetUsers />
//       <h1>Mini Projects with Axios</h1>

//       <h2>User List</h2>
//       <UserList />

//       <h2>Product CRUD</h2>
//       <ProductCRUD />

//       <h2>Weather App</h2>
//       <WeatherApp />

//       <h2>Image Gallery</h2>
//       <ImageGallery />
//     </div>
//   );
// };

// export default App;
import SimpleComponent from "./components/SimpleComponent";
import DataComponent from "./components/DataComponent";
import ErrorComponent from "./components/ErrorComponent";

import withMultiple from "./hocs/withMultiple";
import withConditional from "./hocs/withConditional";
import withAuth from "./hocs/withAuth";
import withLoading from "./hocs/withLoading";
import withMouseHover from "./hocs/withMouseHover";
import withDataFetch from "./hocs/withDataFetch";
import withErrorBoundary from "./hocs/withErrorBoundary";
import withTitle from "./hocs/withTitle";
import ProtectedPage from "./components/ProtectedPage";
import ApiData from "./components/ApiData";
import ClickButton from "./components/ClickButton";
import ThemedBox from "./components/ThemedBox";

import withLoaderError from "./hocs/withLoaderError";
import withClickTracker from "./hocs/withClickTracker";
import withTheme from "./hocs/withTheme";

const Enhanced = withMultiple(SimpleComponent);
const Conditional = withConditional(SimpleComponent);
const Auth = withAuth(SimpleComponent);
const Loading = withLoading(SimpleComponent);
const Hover = withMouseHover(SimpleComponent);
const Data = withDataFetch(DataComponent, "https://jsonplaceholder.typicode.com/users");
const SafeError = withErrorBoundary(ErrorComponent);
const Title = withTitle(SimpleComponent, "HOC Example");

const AuthPage = withAuth(ProtectedPage);
const ApiWithLoader = withLoaderError(
  ApiData,
  "https://jsonplaceholder.typicode.com/users"
);
const TrackedButton = withClickTracker(ClickButton);
const DarkThemeBox = withTheme(ThemedBox);

function App() {
  return (
    <div>
      <h1>day19 tasks </h1>
      <Enhanced name="React" />
      <Conditional show={true} name="Conditional" />
      <Auth isAuthenticated={true} name="Auth User" />
      <Loading loading={false} name="Loaded" />
      <Hover name="Hover Me" />
      <Data />
      <SafeError />
      <Title name="Title Updated" />
      <h2>Mini Project 1: Auth Protected</h2>
      <AuthPage isAuthenticated={true} />

      <h2>Mini Project 2: Loader & Error</h2>
      <ApiWithLoader />

      <h2>Mini Project 3: Click Tracker</h2>
      <TrackedButton />

      <h2>Mini Project 4: Theme HOC</h2>
      <DarkThemeBox theme="dark" />
    </div>
  );
}

export default App;