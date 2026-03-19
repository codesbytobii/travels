import AdminAdvert from "@/pages/admin/AdminAdvert";
import UserReview from "@/pages/admin/UserReview";
import AdminCategory from "@/pages/admin/CategoryAdvert";
import FlightData from "@/pages/admin/FlightData";
import Markup from "@/pages/admin/Markup";
import PssLanding from "@/pages/PssLanding";
import BookFlightPage from "@/pages/search/bookflight";
import BookFlightPage2 from "@/pages/search/bookflight2";
import StaffDashboard from "@/pages/staff/dashboard/Dashboard";
import { lazy } from "react";

const LandingPage = lazy(() => import("@/pages/Landing"));
const AdvertPage = lazy(() => import("@/pages/Advert"));
const WalletPage = lazy(() => import("@/pages/admin/Wallet"));
const SearchPage = lazy(() => import("@/pages/search/Search"));
// const CorporateSearchPage = lazy(() => import("@/pages/search/corporateSearch"));
const RoundTripSearchPage = lazy(() => import("@/pages/search/RoundTripSearch"));
const MultiCitySearchPage = lazy(() => import("@/pages/search/MultiCitySearch"));
const AuthenticationPage = lazy(
  () => import("@/pages/auth/AuthenticationPage")
);
const DashBoardPage = lazy(() => import("@/pages/admin/dashboard/Dashboard"));
const OrganizationDashboard = lazy(() => import("@/pages/organization/dashboard/Dashboard"));
const ManageUserPage = lazy(
  () => import("@/pages/admin/manageUser/ManageUsers")
);
const ManageOrganizationUserPage = lazy(
  () => import("@/pages/admin/manageUser/ManageOrganizationUsers")
);
const ManagePermissionsPage = lazy(
  () => import("@/pages/admin/ManagePermissions")
);
const ProfilePage = lazy(() => import("@/pages/admin/AdminProfile"));
// import OrganizationDashboard from '../pages/admin/dashboard/OrganizationDashboard';
import AdvertMain from '../pages/AdvertMain';
import AdminBlog from "@/pages/admin/AdminBlog";
import BlogCategory from "@/pages/admin/BlogCategory";
import BlogPage from "@/pages/BlogPage";
import AdvertLeads from "@/pages/admin/AdvertLeads";

const routes = {
  landing: {
    link: "/",
    element: <LandingPage />,
    pageName: "Landing Page",
  },
  advertpage: {
    link: "/promo/:category_id",
    element: <AdvertPage />,
    pageName: "Advert Page",
  },
  advertDetailpage: {
    link: "/promo/:category_id/:id",
    element: <AdvertMain />,
    pageName: "Advert Page",
  },
  blogPage: {
    link: "/blog/:id",
    element: <BlogPage />,
    pageName: "Blog Page",
  },
  search: {
    link: "/search",
    element: <SearchPage />,
    pageName: "Search",
  },
  // corporatesearch: {
  //   link: "/corporatesearch",
  //   element: <CorporateSearchPage />,
  //   pageName: "Search",
  // },
  roundtripsearch: {
    link: "/roundtripsearch",
    element: <RoundTripSearchPage />,
    pageName: "Roundtripsearch",
  },
  multicitysearch: {
    link: "/multicitysearch",
    element: <MultiCitySearchPage />,
    pageName: "MultiCitysearch",
  },
  authentication: {
    link: "/authentication",
    element: <AuthenticationPage />,
    pageName: "Authentication",
  },
  dashboard: {
    link: "/admin/dashboard",
    element: <DashBoardPage />,
    pageName: "Dashboard",
  },
  organizationDashboard: {
    link: "/admin/organizationdashboard",
    element: <OrganizationDashboard />,
    pageName: "Organization Dashboard",
  },
  staffDashboard: {
    link: "/admin/staffdashboard",
    element: <StaffDashboard />,
    pageName: "Staff Dashboard",
  },
  manageUser: {
    link: "/admin/manageuser",
    element: <ManageUserPage />,
    pageName: "Manage User",
  },
  manageorganizationUser: {
    link: "/admin/manageorganizationuser",
    element: <ManageOrganizationUserPage />,
    pageName: "Manage Organization User",
  },
  managePermissions: {
    link: "/admin/managepermissions",
    element: <ManagePermissionsPage />,
    pageName: "Manage Permissions",
  },
  wallet: {
    link: "/admin/wallet",
    element: <WalletPage />,
    pageName: "Wallet",
  },
  flightData: {
    link: "/admin/FlightData",
    element: <FlightData />,
    pageName: "Flight Data",
  },
  markUp: {
    link: "/admin/Markup",
    element: <Markup />,
    pageName: "Markup",
  },
  userReview: {
    link: "/admin/UserReview",
    element: <UserReview />,
    pageName: "User Review",
  },
  categories: {
    link: "/admin/AdvertCategories",
    element: <AdminCategory />,
    pageName: "Advert Categories",
  },
  advert: {
    link: "/admin/Advert",
    element: <AdminAdvert />,
    pageName: "Advert",
  },
  advertLeads: {
    link: "/admin/Advert/leads",
    element: <AdvertLeads />,
    pageName: "Advert Leads",
  },
  blog: {
    link: "/admin/Blog",
    element: <AdminBlog />,
    pageName: "Blog",
  },
  blogCategory: {
    link: "/admin/BlogCategory",
    element: <BlogCategory />,
    pageName: "Blog Category",
  },
  profile: {
    link: "/admin/profile",
    element: <ProfilePage />,
    pageName: "Profile",
  },
  BookFlightPage: {
    link: "/book-flight",
    element: <BookFlightPage />,
    pageName: "Book Flight",
  },
  BookFlightPage2: {
    link: "/book-flight2",
    element: <BookFlightPage2 />,
    pageName: "Book Flight2",
  },
  PssLandingPage: {
    link:"/advert",
    element: <PssLanding />,
    pageName: "PssLanding"
  }
};

export const PUBLIC_ROUTES = [
  routes.landing,
  routes.search,
  // routes.corporatesearch,
  routes.roundtripsearch,
  routes.multicitysearch,
  routes.authentication,
  routes.BookFlightPage,
  routes.BookFlightPage2,
  routes.PssLandingPage,
  routes.advertpage,
  routes.advertDetailpage,
  routes.blogPage
];

export const PRIVATE_ROUTES = [
  routes.wallet,
  routes.flightData,
  routes.markUp,
  routes.userReview,
  routes.categories,
  routes.advert,
  routes.profile,
  routes.dashboard,
  routes.manageUser,
  routes.managePermissions,
  routes.organizationDashboard,
  routes.staffDashboard,
  routes.manageorganizationUser,
  routes.blog,
  routes.blogCategory,
  routes.advertLeads
];