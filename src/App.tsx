import { Component, lazy, type ComponentType } from "react";
import { compose } from "redux";
import { connect, Provider } from "react-redux";
import { BrowserRouter, Route, Switch, withRouter } from "react-router-dom";
import { initializeApp, setAppError } from "./store/appReducer";
import { store, type RootState } from "./store/store";
import Preloader from "./components/UI/Preloader/Preloader";
import HeaderContainer from "./components/Header/HeaderContainer";
import Sidebar from "./components/Sidebar/Sidebar";
import SignInContainer from "./pages/SignIn/SignIn";
import UsersContainer from "./pages/Users/UsersContainer";
import "./App.css";
import { withSuspense } from "./components/hoc/withSuspense";
import { SnackBar } from "./components/common/SnackBar/SnackBar";

type MapStateToProps = {
  isInitialized: boolean,
  error: string | null,
};

type MapDispatchToProps = {
  initializeApp: () => void,
  catchAllUnhandledAppErrors: () => void,
  setAppError: (error: string | null) => void,
};

type AppProps = MapStateToProps & MapDispatchToProps;

const ProfileContainer = lazy(() => import("./pages/Profile/ProfileContainer"));
const MessagesContainer = lazy(() => import("./pages/Messages/MessagesContainer"));

const SuspendedProfilePage = withSuspense(ProfileContainer);
const SuspendedMessagesPage = withSuspense(MessagesContainer);

const mapStateToProps = (state: RootState): MapStateToProps => ({
  isInitialized: state.app.isInitialized,
  error: state.app.error,
});

class App extends Component<AppProps> {
  catchAllUnhandledAppErrors = (e: PromiseRejectionEvent) => {
    console.log(e);
    const errorMessage = e.reason.message + ": " + e.reason.response.statusText;
    this.props.setAppError(errorMessage);
  };

  componentDidMount() {
    this.props.initializeApp();
    window.addEventListener("unhandledrejection", this.catchAllUnhandledAppErrors);
  }

  componentWillUnmount() {
    window.removeEventListener("unhandledrejection", this.catchAllUnhandledAppErrors);
  };

  render() {
    if (!this.props.isInitialized) {
      return <Preloader />;
    }

    return (
      <div className="app-container">
        <HeaderContainer />
        <Sidebar />
        <main className="main-content">
          <Switch>
            <Route path="/login" render={() => <SignInContainer />} />
            <Route path="/profile/:userId?" render={() => <SuspendedProfilePage />} />
            <Route path="/messages/:chatId?" render={() => <SuspendedMessagesPage />} />
            <Route path="/users" render={() => <UsersContainer />} />
            <Route path="*" render={() => <div>Error 404: Page not found</div>} />
          </Switch>
        </main>
        {this.props.error && <SnackBar error={this.props.error} />}
      </div>
    );
  }
}

const AppContainer = compose<ComponentType>(
  withRouter,
  connect(mapStateToProps, { initializeApp, setAppError })
)(App);

const SocialNetApp = () => {
  return (
    <BrowserRouter>
      <Provider store={store}>
        <AppContainer />
      </Provider>
    </BrowserRouter>
  );
};

export default SocialNetApp;
