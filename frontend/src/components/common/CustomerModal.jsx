import CloseIcon from "@mui/icons-material/Close";
const CustomerModal = ({ closeModal, selectedCustomer }) => {
  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0,0.4)] flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-lg">
        <button
          onClick={closeModal}
          className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl font-bold"
        >
          <CloseIcon className="cursor-pointer" />
        </button>
        <h2 className="text-xl font-semibold mb-4">Customer Details</h2>
        <div className="space-y-2 text-sm md:text-base">
          <p>
            <strong>Full Name:</strong> {selectedCustomer.name}
          </p>
          <p>
            <strong>Email:</strong> {selectedCustomer.email}
          </p>
          <p>
            <strong>GSTIN:</strong> {selectedCustomer.gstin}
          </p>
          <p>
            <strong>Type:</strong> {selectedCustomer.type}
          </p>
          <p>
            <strong>Created At:</strong>{" "}
            {new Date(selectedCustomer.created_at).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomerModal;
