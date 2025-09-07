
import { Button } from "../../components/ui/button";
import { AlignJustify, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminHeader({ setOpen }) {
  const navigate = useNavigate();

  function handleLogout() {
   // dispatch(logoutUser());

   document.activeElement.blur();
   

    navigate('/auth/login');
  }

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-background border-b">
      <Button onClick={() => setOpen(true)} className="lg:hidden sm:block">
        <AlignJustify />
        <span className="sr-only">Toggle Menu</span>
      </Button>
      <div className="flex flex-1  justify-end">
      <Button
  onClick={handleLogout}
  className="inline-flex gap-2 items-center rounded-full bg-black px-4 py-2 text-sm font-medium text-white shadow no-underline hover:no-underline hover:bg-black focus:bg-black active:bg-black"
>
  <LogOut />
  LogOut
</Button>

      </div>
    </header>
  );
}
