import {ImStatsBars} from "react-icons/im"

export default function Home() {
  return (
    <header className="flex items-center justify-between">
      {/* User Information */}
      <div className="flex items-center gap-2">
        {/* img */}
        <div className="h-[40px] w-[40px] rounded-full overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src="https://thispersondoesnotexist.com/random-person.jpeg"
            alt="Profile image"
          />
        </div>
        {/* name */}
        <small>Hi, Leon</small>
      </div>
{/* Right side of our navigation */}
      <nav className="flex items-center gap-2">
    <div>
      <ImStatsBars className="text-2xl"/>
      </div>
    <div><button className="px-4 py-2 text-sm capitalize rounded-xl bg-red-600 border-red-600 rounded-xl">Sign Out</button></div>
      </nav>
    </header>
  );
}
