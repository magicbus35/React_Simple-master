import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "../state/AppContext";

export default function NavBar() {
  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/login");
  };

  const linkStyle =
    "px-3 py-2 rounded-md font-medium transition-colors duration-200";
  const activeStyle = "bg-blue-600 text-white";
  const inactiveStyle = "text-gray-700 hover:text-blue-600";

  return (
    <nav className="bg-gray-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-14">
          {/* 왼쪽: 로고 + 메뉴 그룹 */}
          <div className="flex items-center space-x-8">
            <NavLink to="/" className="text-xl font-bold text-blue-600">
              CareerBook
            </NavLink>

            <div className="flex items-center space-x-4">
              {state.user && (
                <>
                  <NavLink
                    to="/home"
                    className={({ isActive }) =>
                      `${linkStyle} ${isActive ? activeStyle : inactiveStyle}`
                    }
                  >
                    Home
                  </NavLink>
                  <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                      `${linkStyle} ${isActive ? activeStyle : inactiveStyle}`
                    }
                  >
                    Profile
                  </NavLink>
                </>
              )}
            </div>
          </div>

          {/* 오른쪽: 유저 이름 + 인증 관련 버튼 */}
          <div className="flex items-center space-x-4">
            {state.user && (
              <span className="text-gray-700 font-medium">
                👋 {state.user.username}
              </span>
            )}
            {state.user ? (
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `${linkStyle} ${isActive ? activeStyle : inactiveStyle} bg-blue-600 text-white`
                  }
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `${linkStyle} ${isActive ? activeStyle : inactiveStyle}`
                  }
                >
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
