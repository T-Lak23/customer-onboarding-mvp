import { useEffect, useState } from "react";
import { API } from "../config/api";

const AdminPanel = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [expandedUserId, setExpandedUserId] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await API.get("/admin/all-users");
        setAllUsers(res.data?.users || []);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, []);

  const toggleCustomers = (id) => {
    setExpandedUserId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="p-4 bg-main">
      <div className="bg-white shadow rounded mb-4 p-4">
        <h3 className="text-lg font-semibold">
          Total Users: {allUsers.length}
        </h3>
      </div>

      {allUsers.map((user) => (
        <div key={user.broker_id} className="bg-white shadow rounded mb-4 p-4">
          <h4 className="text-md font-bold">{user.broker_name}</h4>
          <p className="text-sm text-muted-foreground">{user.broker_email}</p>

          {user.customers?.length > 0 && (
            <button
              onClick={() => toggleCustomers(user.broker_id)}
              className="mt-2 px-3 py-1 border rounded text-sm bg-primary text-white font-medium cursor-pointer"
            >
              {expandedUserId === user.broker_id
                ? "Hide Customers"
                : "Show Customers"}
            </button>
          )}

          {expandedUserId === user.broker_id && (
            <div className="mt-3 space-y-2">
              {user.customers.map((c, idx) => (
                <div key={idx} className="bg-gray-50 rounded p-3">
                  <p className="text-sm">Name: {c.name}</p>
                  <p className="text-sm">Email: {c.email}</p>
                  <p className="text-sm">GSTIN: {c.gstin}</p>
                  <p className="text-sm">Type: {c.type}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminPanel;
