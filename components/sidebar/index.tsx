"use client";

import Link from "next/link";

import "./sidebar.css";

interface PathsNames {
  name: string;
  path: string;
}

const Sidebar = () => {
  const pathsNames: PathsNames[] = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Favorites",
      path: "/favorites",
    },
  ];

  return (
    <div className="sidebar-perent">
      {pathsNames.map((path) => (
        <Link key={path.name} href={path.path}>
          <p>{path.name}</p>
        </Link>
      ))}
    </div>
  );
};

export default Sidebar;
