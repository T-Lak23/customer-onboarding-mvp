const CustomerPagination = ({ page, setPage, totalPage }) => {
  return (
    <div className="flex justify-center items-center gap-4 mt-6 text-white">
      <button
        onClick={() => page > 1 && setPage(page - 1)}
        disabled={page === 1}
        className={`px-4 py-2 rounded bg-primary hover:bg-opacity-80 cursor-pointer ${
          page === 1 ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        Previous
      </button>

      <span className="text-sm md:text-base font-medium text-black">
        Page {page} of {totalPage}
      </span>

      <button
        onClick={() => page < totalPage && setPage(page + 1)}
        disabled={page === totalPage}
        className={`px-4 py-2 rounded bg-primary hover:bg-opacity-80 cursor-pointer ${
          page === totalPage ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        Next
      </button>
    </div>
  );
};

export default CustomerPagination;
