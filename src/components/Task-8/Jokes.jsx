const Jokes = ({ joke }) => {
  return (
    <div className="w-full mb-10 sm:mb-0 sm:w-1/2 ">
      <div className="relative h-full ml-0 mr-0 sm:mr-10">
        {/* accent shadow */}
        <span className="absolute top-0 left-0 w-full h-full mt-1 ml-1 bg-red-600 rounded-lg" />
        <div className="relative h-full p-5 bg-black text-red-500 border-2 border-red-600 rounded-lg">
          <div className="flex items-center -mt-1">
            <h3 className="my-2 ml-3 text-lg font-bold">Joke by idk</h3>
          </div>
          <p className="mt-3 mb-1 text-xs font-medium uppercase">
            ------------
          </p>
          <p className="mb-2 text-neutral-200">{joke}</p>
        </div>
      </div>
    </div>
  );
};

export default Jokes;
