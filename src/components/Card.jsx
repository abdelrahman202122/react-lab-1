import { useState } from 'react';

const Card = ({ title, description, image, price }) => {
  const [open, setOpen] = useState(false);

  const handleAddProduct = () => {
    setOpen(true);
  };

  return (
    <>
      <div className="rounded-2xl border-amber-50 border shadow-md overflow-hidden hover:shadow-xl transition duration-300">
        <img src={image} alt={title} className="w-full h-52 object-cover" />

        <div className="p-4 flex flex-col gap-2">
          <h3 className="text-lg text-amber-100 font-semibold">{title}</h3>

          <p className="text-sm text-gray-500 line-clamp-2">{description}</p>

          <div className="flex items-center justify-between mt-3">
            <span className="text-xl font-bold text-amber-100">${price}</span>

            <button
              className="bg-amber-100 text-amber-950 px-4 py-1.5 rounded-lg hover:bg-amber-200 cursor-pointer transition active:scale-95"
              onClick={handleAddProduct}
            >
              Add
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-gray-950 border border-gray-300 rounded-xl p-6 max-w-3xl text-center shadow-lg">
            <h2 className="text-lg font-semibold mb-2">Added to Cart</h2>

            <p className="text-gray-600 mb-4">
              {title} has been added successfully.
            </p>

            <button
              onClick={() => setOpen(false)}
              className="mt-4 bg-amber-100 text-amber-950 px-4 py-2 rounded-lg hover:bg-amber-200 transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Card;
