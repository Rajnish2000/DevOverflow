import { auth, signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import ROUTES from "@/constants/routes";

const Home = async () => {
  const session = await auth();
  console.log("session : ", session);
  return (
    <div className="flex items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: ROUTES.SIGN_IN });
        }}
      >
        <Button type="submit" className="ml-4">
          Sign Out
        </Button>
      </form> */}
    </div>
  );
};

export default Home;
