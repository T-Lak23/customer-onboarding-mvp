import { useEffect } from "react";
import { useCustomerStore } from "../store/useCustomerStore";
import Loader from "../components/common/Loader";
import { List, ListItem, ListItemText } from "@mui/material";
import { useState } from "react";
import CustomerModal from "../components/common/CustomerModal";
import CustomerPagination from "../components/common/CustomerPagination";

const Dashboard = () => {
  const {
    customers,
    getAllCustomers,
    isLoadingCustomer,
    getOneCustomer,
    selectedCustomer,
    setPage,
    page,
    totalPage,
    totalCount,
    limit,
  } = useCustomerStore();

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getAllCustomers();
  }, [page]);

  const handleItemClick = async (id) => {
    await getOneCustomer(id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  if (isLoadingCustomer) return <Loader />;

  return (
    <>
      {customers?.length > 0 ? (
        <>
          <List>
            {customers.map((customer) => (
              <div
                key={customer.id}
                onClick={() => handleItemClick(customer.id)}
                className="cursor-pointer"
              >
                <ListItem divider>
                  <ListItemText
                    primary={customer.name}
                    secondary={`${customer.email} • ${customer.gstin} • ${customer.type}`}
                  />
                  <p className="text-[14px] md:text-base">
                    {new Date(customer?.created_at).toLocaleDateString()}
                  </p>
                </ListItem>
              </div>
            ))}
          </List>
          {customers.length > 0 && totalPage > 1 && totalCount > limit && (
            <CustomerPagination
              page={page}
              setPage={setPage}
              totalPage={totalPage}
            />
          )}
        </>
      ) : (
        "No Customers Found"
      )}

      {showModal && selectedCustomer && (
        <CustomerModal
          closeModal={closeModal}
          selectedCustomer={selectedCustomer}
        />
      )}
    </>
  );
};

export default Dashboard;
