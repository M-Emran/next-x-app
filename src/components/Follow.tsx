import Image from "./Image";


const Follow = () => {
  const users = [
    { name: "John Doe", handle: "@johndoe" },
    { name: "Jane Smith", handle: "@janesmith" },
    { name: "Code Master", handle: "@codemaster" },
  ];

  return (
    <div className="rounded-2xl bg-inputGray p-4">
      <h2 className="text-xl font-bold">Who to follow</h2>

      {users.map((user) => (
        <div key={user.handle} className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10">
              <Image
                path="x/images/avatar.png"
                alt={user.name}
                w={40}
                h={40}
                tr={true}
                className="rounded-full"
              />
            </div>
            <div>
              <p className="font-bold hover:underline cursor-pointer">{user.name}</p>
              <p className="text-textGray">{user.handle}</p>
            </div>
          </div>
          <button className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-black transition-opacity hover:opacity-80">
            Follow
          </button>
        </div>
      ))}

      <button className="mt-4 text-iconBlue p-2 -mx-2 hover:bg-iconBlue/10 rounded-md">Show More</button>
    </div>
  );
};

export default Follow