import { Component } from "react";
import { connect } from "react-redux";
import type { RootState } from "../../store/store";
import {
  fetchUsers,
  follow,
  unfollow,
  type UsersPageState
} from "../../store/usersReducer";
import {
  getCurrentPage,
  getFollowingInProgress,
  getIsFetching,
  getPageSize,
  getTotalUsersCount,
  getUsers
} from "../../store/usersSelectors";
import Preloader from "../../components/UI/Preloader/Preloader";
import { UsersList } from "./UsersList";

type MapStateToProps = UsersPageState;

type MapDispatchToProps = {
  fetchUsers: (currentPage: number, pageSize: number) => void,
  follow: (id: string) => void,
  unfollow: (id: string) => void,
};

type UsersContainerProps = MapStateToProps & MapDispatchToProps;

const mapStateToProps = (state: RootState): MapStateToProps => {
  return {
    users: getUsers(state),
    totalUsersCount: getTotalUsersCount(state),
    pageSize: getPageSize(state),
    currentPage: getCurrentPage(state),
    isFetching: getIsFetching(state),
    followingInProgress: getFollowingInProgress(state),
  };
};

class UsersContainer extends Component<UsersContainerProps> {
  componentDidMount() {
    if (this.props.users.length === 0) {
      this.props.fetchUsers(this.props.currentPage, this.props.pageSize);
    }
  }

  setCurrentPage = (pageNumber: number) => {
    this.props.fetchUsers(pageNumber, this.props.pageSize);
  }

  followUser(userId: string) {
    this.props.follow(userId);
  }

  unfollowUser(userId: string) {
    this.props.unfollow(userId);
  }

  render() {
    return (
      this.props.isFetching ?
        <Preloader />
        :
        <UsersList
          users={this.props.users}
          totalUsersCount={this.props.totalUsersCount}
          pageSize={this.props.pageSize}
          currentPage={this.props.currentPage}
          followingInProgress={this.props.followingInProgress}
          setCurrentPage={this.setCurrentPage.bind(this)}
          followUser={this.followUser.bind(this)}
          unfollowUser={this.unfollowUser.bind(this)}
        />
    );
  }
};

export default connect(mapStateToProps, {
  fetchUsers,
  follow,
  unfollow,
})(UsersContainer);
