import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type Props = {
  children?: React.ReactNode;
  title?: string;
};

const Layout = ({ title = "Portfolio", children }: Props) => {
  return (
    <>
      <Navbar />
      <main>
        <div className="children">{children}</div>
      </main>
      <Footer />
    </>
  );
};
export default Layout;
