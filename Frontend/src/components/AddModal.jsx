import {
  GalleryHorizontal,
  GalleryThumbnails,
  Image,
  LucideGalleryThumbnails,
  Mountain,
  XCircle,
} from "lucide-react";
Input

import Input from './Input';

const AddModal = ({ isOpen, close }) => {
  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 w-full  py-8 bg-black/20 flex flex-col  items-center  ">
          <div className="w-9/10 sm:max-w-160 bg-white  flex flex-col space-y-4 rounded-md ">
            <div className="flex justify-between items-center border-b p-5 border-blue-100  ">
              <p className="text-lg font-semibold">Add Expense</p>

              <XCircle
                className="text-gray-500 cursor-pointer rounded-full p-2 hover:bg-gray-100 transition"
                onClick={close}
                size={40}
              />
            </div>
            <div className="flex flex-col p-4  space-y-4">
              <div className="picker flex gap-x-4 items-center">
                <span className="size-12 flex justify-center items-center rounded-md bg-purple-100">
                  <Image className="text-purple-700" />
                </span>
                <button className="border px-2 py-1 border-blue-100 rounded-md text-purple-700 hover:bg-purple-100 cursor-pointer transition">
                  Select Icon
                </button>
              </div>
              <div className="income source flex flex-col gap-y-4">
                <p className="text-sm">Income Source</p>
                <Input type="text" placeholder="Income Source (e.g. Salary)" />
              </div>
              <div className="income source flex flex-col gap-y-4">
                <p className="text-sm">Amount</p>
                <Input type="number" placeholder="Amount (e.g. 5000)" />
              </div>
              <div className="income source flex flex-col gap-y-4">
                <p className="text-sm">Income Source</p>
                <Input type="date" placeholder="" />
              </div>
              <button className="px-4 py-2 rounded-md bg-purple-600 text-white self-end text-xs font-semibold">
                Add Expense
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddModal;
