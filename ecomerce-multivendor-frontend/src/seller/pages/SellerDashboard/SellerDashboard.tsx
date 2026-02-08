import React from "react";
import SellerDrawList from "../../components/SellerDrawList/SellerDrawList";
import SellerRoutes from "../../../Routes/SellerRoutes";

const SellerDashboard = () => {
  const toggleDrawer = () => {};
  return (
    <div>
      <div className="lg:flex lg:h-[90vh]">
        <section className="hidden lg:block h-full">
          <SellerDrawList toggleDrawer={toggleDrawer} />
        </section>
        <section className="p-10 w-full lg:w-[80%] overflow-y-auto">
          <SellerRoutes />
        </section>
      </div>
    </div>
  );
};

export default SellerDashboard;
