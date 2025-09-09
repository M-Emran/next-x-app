
import Leftbar from "@/components/Leftbar";
import Rightbar from "@/components/Rightbar";




export default function BoardLayout({
  children,
  modal
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode; 

}>) {
  return (
        <div className="max-w-screen-md lg:max-w-screen-lg xl:max-w-screen-xl xxl:max-w-screen-xxl mx-auto flex justify-between">
          {/* Left Sidebar: Sticky */}
          <header className="sticky top-0 md:px-4 h-screen border-r border-borderGray">
            <Leftbar />
          </header>

          {/* Main Content: Grows up to md, then fixed width */}
          <main className="flex-1 lg:min-w-[600px] border-r border-borderGray">
            {children}
          </main>

          {/* Right Sidebar: Visible only on lg screens and up */}
          <aside className="hidden lg:flex flex-1">
            <Rightbar />
          </aside>
          {modal}
        </div>
  );
}
