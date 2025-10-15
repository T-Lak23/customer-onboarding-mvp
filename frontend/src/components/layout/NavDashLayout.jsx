import {
  Command,
  LayoutDashboard,
  LogOut,
  PlusCircleIcon,
  User,
} from "lucide-react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useBrokerStore } from "../../store/useBrokerStore";
const NavDashLayout = () => {
  const { logout, isLoggingOut } = useBrokerStore();
  const navigate = useNavigate();
  const NavbarLinks = [
    {
      Text: "Dashboard",
      URL: "/dashboard",
      icon: <LayoutDashboard className="size-5" />,
    },
    {
      Text: "Add",
      URL: "/create-customer",
      icon: <PlusCircleIcon className="size-5" />,
    },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex min-h-screen w-full">
      <nav className="bg-secondary md:min-w-[180px] min-w-[70px] flex flex-col items-center gap-8  py-8  ">
        <div>
          <Link className="text-start  font-bold" to={"/"}>
            <p className="flex flex-col justify-center md:hidden">
              <Command className="size-6 md:hidden text-xl" /> ON
            </p>
            <p className="hidden md:block text-2xl">OnBoardly</p>
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          {NavbarLinks.map((nav, i) => (
            <NavLink
              to={nav.URL}
              key={i}
              className={({ isActive }) =>
                `flex items-center gap-2 md:py-3 md:px-4 py-2 px-3 rounded-xl text-white font-medium text-start ${
                  isActive ? "bg-primary" : "bg-muted-foreground"
                }`
              }
            >
              {nav.icon}
              <p className="md:block hidden">{nav.Text}</p>
            </NavLink>
          ))}
          <button
            className="flex items-center gap-2 md:py-3 md:px-4 py-2 px-3 rounded-xl bg-primary
                        text-white font-medium border border-border cursor-pointer disabled:bg-muted-foreground"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            <LogOut className="size-5" />
            <p className="md:block hidden">Logout</p>
          </button>
        </div>
      </nav>

      <section className="bg-white py-8 flex-1 px-2 md:px-4">
        <Outlet />
      </section>
    </div>
  );
};

export default NavDashLayout;
