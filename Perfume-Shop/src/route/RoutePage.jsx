import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FetchItems from "../components/FetchItems";
import { useSelector } from "react-redux";
import Spinner from "../components/Spinner";

function RoutePage() {
  const fetchStatus = useSelector((store) => store.fetchStatus);

  return (
    <>
      <Navbar />
      <FetchItems />
      {fetchStatus.currentlyFetching ? <Spinner /> : <Outlet />}
      <Footer />
    </>
  );
}

export default RoutePage;
